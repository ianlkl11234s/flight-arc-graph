# Flight Arc

**把世界各地機場的真實航班，畫成 3D 地圖上的光。**

選一座機場，看它一整天的起降。你也可以組合多座機場、比較不同日期，或把畫面錄成影片。
用瀏覽器就能看，免費，不必註冊。

### [▶ 打開地圖](https://flight-arc.itsmigu.com/)

建議用電腦開啟。

[English](README.md) · **繁體中文** · [更新紀錄](docs/changelog.md) · [回報問題](https://github.com/ianlkl11234s/flight-arc-graph/issues)

[![台灣周邊的航班路徑，畫成發光的線](screenshots/capture-all-taiwan.png)](https://flight-arc.itsmigu.com/)

## 地圖上有多少資料

| 項目 | 數量 |
|---|---|
| 航班紀錄 | 約 12.6 萬筆 |
| 有航班路徑的機場 | 約 3,800 座 |
| 有資料的日期 | 57 天，介於 2026 年 2 月 17 日到 10 月 25 日 |

以上統計到 2026 年 11 月 20 日。**多數機場只有一天的資料**，也就是 2026 年 2 月 18 日。台灣、日本、香港和韓國的主要機場有較多天。詳見[完整資料量](docs/TECHNICAL.md#軌跡資料量track-coverage)。

## 從這裡開始

| 你想要 | 前往 |
|---|---|
| 看台灣最忙的機場一天有多少起降 | [打開地圖](https://flight-arc.itsmigu.com/)，一開始就在桃園機場 |
| 查一座機場的航班、航空公司和機型 | [機場頁](https://flight-arc.itsmigu.com/airports/) |
| 看資料說了什麼，例如颱風期間的航班 | [文章](https://flight-arc.itsmigu.com/notes/) |

## 你可以做什麼

- **探索**：在地球上找機場。顏色代表資料完不完整，大小代表航班多寡。
- **組合機場**：用名稱、城市、國家或代碼搜尋，一次看多座機場。
- **重播一天**：看航班移動，也可以點一班飛機追蹤。
- **比較日期**：把不同天放在同一張地圖上，例如颱風前和颱風期間。
- **篩選和統計**：依航空公司、機型、用途或飛行時間。
- **看空域**：用 3D 顯示限制和管制空域。
- **換地圖畫法**：以一座機場為中心，讓它到各地的距離和方向都正確。
- **錄影**：設定鏡頭移動，匯出最高 4K 的影片。
- **分享**：複製網址，別人打開就是同一個畫面。

![航班路徑穿過台灣周邊的限制空域](screenshots/capture-airspace.png)

## 使用資料前請先知道

- **這不是即時資料。** 地圖顯示的是特定日期的航班紀錄。
- **空白不代表沒有航班。** 那表示我們沒有收集那座機場或那一天。
- **機場的總數可能誤導。** 有些機場只收錄了與其他機場往來的航班，請先看地圖上的顏色。
- **手機功能較少。** 分析和錄影請用電腦。

請不要用這張地圖導航或規劃飛行。

## 資料從哪裡來

| 資料 | 來源 |
|---|---|
| 航班路徑 | Flightradar24 API |
| 空域快照 | OpenSky Network |
| 限制和管制空域 | OpenAIP（CC BY-NC-SA 4.0，限非商業使用） |
| 底圖 | Mapbox、OpenStreetMap |

## 怎麼做到的

- **一座機場、一天、一個檔案。** 航跡依機場和日期分開存放，所以選了繁忙的機場，也不會把所有日期都下載下來。見 [`flightLoader.ts`](src/data/flightLoader.ts)。
- **大範圍用較輕的版本。** 看區域或全球時，讀的是簡化過的檔案，而不是每一條完整航跡。
- **記憶體有上限。** 網站計算的是航跡點數，不是檔案數，因為繁忙的一天可能比平常大很多。超過上限時，會先丟掉最久沒用到的資料。
- **太晚回來的資料會丟掉。** 快速切換機場時，網站會取消舊的請求，避免它蓋掉你的新選擇。

## 在自己的電腦執行

你需要 [Node.js](https://nodejs.org) 22 以上版本，以及 [Mapbox 金鑰](https://account.mapbox.com/access-tokens/)。

1. 下載程式碼並安裝套件。

   ```bash
   git clone --depth 1 https://github.com/ianlkl11234s/flight-arc-graph.git
   cd flight-arc-graph
   npm ci
   cp .env.example .env
   ```

2. 打開 `.env`，把 Mapbox 金鑰填進 `VITE_MAPBOX_TOKEN`，其他欄位留空。
3. 啟動網站，再打開畫面上顯示的網址，通常是 <http://localhost:5173>。

   ```bash
   npm run dev
   ```

航班路徑不在這個 repo 裡，網站會從我們的儲存空間讀取。

使用 React、TypeScript、Vite、Mapbox GL JS 和 Three.js 製作。資料載入、效能和部署方式，請看[技術文件](docs/TECHNICAL.md)。

## 授權

程式碼採用 [MIT 授權](LICENSE)，你可以自由使用和修改。

**MIT 授權不包含資料。** 各資料來源有自己的規定，有些不允許商業使用或轉載。

---

Migu 的個人專案。歡迎到 [Threads](https://www.threads.com/@ianlkl1314) 打招呼。想在自己的地球上畫大量路徑，請看 [Globe Custom Layers](https://github.com/ianlkl11234s/globe-custom-layers)。
