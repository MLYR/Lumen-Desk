// 控制台脚本。书签、热点、服务器状态全部在运行时从 API 取，构建产物里不含任何这类数据。
import { startFlowField } from "../flowfield";
import { getProfile } from "./topbar";
import { esc, initialOf, safeAvatar, safeUrl } from "./common";
import { bookmarkCmds, loadBookmarks } from "./bookmarks";
import { startServerCard } from "./server";
import { startResumeCard } from "./resume-card";
import { startBlogCard } from "./blog-card";
import { openDailyDialog, startDailyCard } from "./daily";
import { startWeatherCard } from "./weather";
import { parseLabs } from "../../lib/lab";

type Hot = { rank: number; title: string; sourceCount: number; url: string };
type Cmd = { name: string; group: string; keys?: string; run: () => void };

const ENGINES: [string, string][] = [["Bing", "https://www.bing.com/search?q="], ["Google", "https://www.google.com/search?q="], ["百度", "https://www.baidu.com/s?wd="], ["GitHub", "https://github.com/search?q="], ["MDN", "https://developer.mozilla.org/zh-CN/search?q="]];

const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as T;
const goLogin = () => { location.href = "/login"; };
const getJSON = (url: string) => fetch(url, { credentials: "same-origin" });

/* 时钟 */
const WEEK = "日一二三四五六";
function tick() {
  const d = new Date(), h = d.getHours(), p = (n: number) => String(n).padStart(2, "0");
  $("#clock").innerHTML = `${p(h)}:${p(d.getMinutes())}<span class="sec">${p(d.getSeconds())}</span>`;
  $("#date").textContent = `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日 · 星期${WEEK[d.getDay()]}`;
  $("#greet").textContent = h < 6 ? "夜深了，zreo" : h < 12 ? "早上好，zreo" : h < 18 ? "下午好，zreo" : "晚上好，zreo";
}
tick(); setInterval(tick, 1000);

/* 搜索（默认 Bing；引擎标签由 WatermelonEngineTabs React 岛驱动） */
let engine = localStorage.getItem("engineName") || "Bing";
if (!ENGINES.some(([n]) => n === engine)) engine = "Bing";
window.addEventListener("lumen:engine-change", (e) => {
  const next = (e as CustomEvent<{ engine?: string }>).detail?.engine;
  if (next && ENGINES.some(([n]) => n === next)) engine = next;
});
$("#searchForm").addEventListener("submit", (e) => { e.preventDefault(); const q = $<HTMLInputElement>("#q").value.trim(); if (!q) return; window.open(ENGINES.find(([n]) => n === engine)![1] + encodeURIComponent(q), "_blank", "noopener"); });

/* AI 热点滚动 */
const safeHot = (u: string) => (/^https?:\/\//i.test(u) ? u : "https://aihot.news/hot");
const hotItems = (list: Hot[], dup: boolean) => list.map((x) =>
  `<li class="${x.rank <= 3 ? "top3" : ""} ${dup ? "dup" : ""}" ${dup ? 'aria-hidden="true"' : ""}><a href="${esc(safeHot(x.url))}" target="_blank" rel="noopener" ${dup ? 'tabindex="-1"' : ""}>` +
  `<span class="rank">${String(x.rank).padStart(2, "0")}</span><span class="t">${esc(x.title)}</span><span class="src">${esc(x.sourceCount)} 源</span></a></li>`).join("");
function hotFail() {
  $("#ticker").innerHTML = `<div class="ticker-msg">暂时无法获取 AIHOT 热点。<a href="https://aihot.news/hot" target="_blank" rel="noopener">去 AIHOT 查看 →</a></div>`;
}
async function loadHot() {
  $("#tickerTrack").innerHTML = `<li class="ticker-msg">加载中…</li>`;
  try {
    const res = await fetch("/api/hot");
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    const list: Hot[] = (data.items || []).slice(0, 10);
    if (!list.length) throw new Error("empty");
    $("#tickerTrack").innerHTML = hotItems(list, false) + hotItems(list, true);
  } catch { hotFail(); }
}
loadHot();

/* 收藏夹（逻辑在 bookmarks.ts；增删改之后会回调这里刷新命令面板的数据） */
loadBookmarks(() => buildCmds());

/* 服务器状态（逻辑在 server.ts） */
startServerCard();
startWeatherCard();
startDailyCard();
void startResumeCard();
void startBlogCard();

/* 简介卡：名字、头像、bio 从个人资料读（退出登录在顶栏头像菜单里，见 topbar.ts） */
getProfile().then((p) => {
  if (!p) return;
  $("#pf-name").textContent = p.name;
  if (p.bio) $("#pf-bio").textContent = p.bio;
  const src = safeAvatar(p.avatar);
  if (src) { const img = $<HTMLImageElement>("#pf-avatar"); img.src = src; img.hidden = false; $("#pf-initial").hidden = true; }
  else $("#pf-initial").textContent = initialOf(p.name);
});

/* 命令面板（由 WatermelonCommandPalette React 岛渲染，这里同步命令列表并响应 / 聚焦） */
const MODE_NAMES: Record<string, string> = { auto: "自动", light: "浅色", dark: "深色" };
const setMode = (k: string) => (window as any).setThemeMode(k);
let CMDS: Cmd[] = [];
function buildCmds() {
  CMDS = [
    ...bookmarkCmds().filter((b) => safeUrl(b.url) !== "#").map((b) => ({ name: b.name, group: b.group, keys: b.url, run: () => window.open(safeUrl(b.url), "_blank", "noopener") })),
    ...Object.entries(MODE_NAMES).map(([k, v]) => ({ name: `主题：${v}`, group: "命令", keys: "theme zhuti " + k, run: () => setMode(k) })),
    { name: "AIHOT 今日日报", group: "阅读", keys: "aihot daily ribao", run: () => openDailyDialog() },
    { name: "天气位置设置", group: "设置", keys: "weather tianqi weizhi", run: () => { location.href = "/console/settings#weather"; } },
    { name: "公开主页", group: "页面", run: () => { location.href = "/"; } },
    { name: "管理试验场", group: "页面", run: () => { location.href = "/console/lab"; } },
  ];
  (window as any).__lumenGetCmds = () => CMDS;
  window.dispatchEvent(new CustomEvent("lumen:cmds-updated"));
}
buildCmds();
$("#openPalette").addEventListener("click", () => {
  window.dispatchEvent(new CustomEvent("lumen:open-palette"));
});
document.addEventListener("keydown", (e) => {
  if ((window as any).__lumenPaletteOpen) return;
  if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName || "")) { e.preventDefault(); $("#q").focus(); }
});

/* 试验场：流场粒子 */
startFlowField($<HTMLCanvasElement>("#lab-canvas"), 240);

/* 试验场：从 /api/lab 加载实验快捷入口 */
async function loadLabChips() {
  const box = document.getElementById("labChips");
  if (!box) return;
  try {
    const res = await fetch("/api/lab", { credentials: "same-origin", cache: "no-store" });
    if (!res.ok) return;
    const items = parseLabs(await res.json());
    if (!items.length) return;
    box.innerHTML =
      items
        .map(
          (item) =>
            `<a class="chip" href="/console/lab?slug=${encodeURIComponent(item.slug)}">${esc(item.title)}${item.draft ? " · 草稿" : ""}</a>`,
        )
        .join("") + `<a class="chip" href="/console/lab">+ 新建</a>`;
  } catch {}
}
void loadLabChips();
