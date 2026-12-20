// 機場頁與長文不載入 React 或地圖，與主站共用同一個選擇。
import { initGoogleAnalytics, isAnalyticsPage, stopGoogleAnalytics } from "../lib/googleAnalytics";
import { readAnalyticsChoice, writeAnalyticsChoice } from "./analyticsChoice";

function mountChoice(footer: HTMLElement) {
  const container = document.createElement("div");
  footer.append(container);

  function action(label: string, run: () => void) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", run);
    container.append(button);
  }

  function render(edit = false) {
    const current = readAnalyticsChoice();
    if (current === "granted") initGoogleAnalytics();
    else stopGoogleAnalytics();
    container.replaceChildren();
    if (current && !edit) {
      action("Cookie 設定", () => render(true));
      return;
    }
    container.append("允許 Google Analytics 使用分析 Cookie，統計瀏覽與操作嗎？拒絕不影響閱讀。 ");
    function choose(value: "denied" | "granted") {
      writeAnalyticsChoice(value);
      if (readAnalyticsChoice() !== value) {
        stopGoogleAnalytics();
        container.textContent = "瀏覽器無法儲存設定，已停止本頁分析。";
        action("Cookie 設定", () => render(true));
        return;
      }
      render();
    }
    action("拒絕", () => choose("denied"));
    action("允許分析", () => choose("granted"));
  }

  render();
  window.addEventListener("pageshow", () => render());
  window.addEventListener("storage", (e) => {
    if (!e.key || e.key === "flight-arc-analytics-choice") render();
  });
}

const footer = document.querySelector<HTMLElement>(".notes-footer__inner") ?? document.querySelector("footer");
if (footer && isAnalyticsPage()) mountChoice(footer);
