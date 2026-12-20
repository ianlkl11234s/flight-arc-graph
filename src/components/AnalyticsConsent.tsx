import { useEffect, useState } from "react";
import { initGoogleAnalytics, isAnalyticsPage, stopGoogleAnalytics } from "../lib/googleAnalytics";
import { readAnalyticsChoice, writeAnalyticsChoice, type AnalyticsChoice } from "../privacy/analyticsChoice";
import { useTheme } from "../styles/ThemeContext";
import { FONT, SIZE } from "../styles/tokens";
import { Button, Modal } from "../ui";

/** Small, revocable analytics choice; no advertising or personalised ads are enabled. */
export function AnalyticsConsent({ open: forceOpen, onClose }: { open: boolean; onClose: () => void }) {
  const { tokens } = useTheme();
  const [choice, setChoice] = useState<AnalyticsChoice>(() => isAnalyticsPage() ? readAnalyticsChoice() : "denied");
  const [failed, setFailed] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (choice === "granted") initGoogleAnalytics();
    else stopGoogleAnalytics();
  }, [choice]);
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === null || event.key === "flight-arc-analytics-choice") setChoice(readAnalyticsChoice());
    };
    const refresh = () => setChoice(readAnalyticsChoice());
    window.addEventListener("storage", sync);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);
  if (!isAnalyticsPage()) return null;
  const open = forceOpen || (choice === null && !dismissed);
  const choose = (next: Exclude<AnalyticsChoice, null>) => {
    writeAnalyticsChoice(next);
    if (readAnalyticsChoice() !== next) {
      stopGoogleAnalytics();
      setFailed(true);
      return;
    }
    setFailed(false);
    setChoice(next);
    setDismissed(true);
    onClose();
  };
  return (
    <Modal open={open} onClose={() => { setDismissed(true); onClose(); }} eyebrow="PRIVACY · 隱私" title="Google Analytics 分析 Cookie" width="min(440px, calc(100vw - 32px))">
      <div style={{ color: tokens.fg2, fontFamily: FONT.ui, fontSize: SIZE.body, lineHeight: 1.6 }}>
        允許 Google Analytics 使用分析 Cookie 統計瀏覽和操作嗎？我們只記錄機場代碼、航線與地圖模式等資訊，不傳航班 ID 或座標，也不用於廣告。拒絕不影響使用，之後可在「說明」改選。
      </div>
      {failed && <p role="status">瀏覽器無法儲存選擇，本頁已停止分析。你可以關閉視窗繼續使用。</p>}
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 16 }}>
        <Button variant="ghost" onClick={() => choose("denied")}>不允許</Button>
        <Button variant="primary" onClick={() => choose("granted")}>允許分析</Button>
      </div>
    </Modal>
  );
}
