<p align="center">
    <img src="src/assets/images/logo-primary-en-zh-lg.svg" alt="PLANTIQUE LIFE logo">
</p>

<p align="center">結合美感與療癒的多肉植物電商平台作品集</p>

<p align="center">
  <img src="public/sns_banner.png" alt="PLANTIQUE LIFE 植感生活" width="100%" />
</p>

## 專案介紹

PLANTIQUE LIFE 是一個以多肉植物為主題的響應式電商網站。前台包含商品瀏覽、購物車、結帳等功能。後台則可管理商品、優惠券及訂單。

這個專案是在兩門課程中逐步完成的：

- 切版專題班（2025/07 - 2025/11）：由五人團隊共同完成響應式頁面切版
- 框架專題班（2025/12 - 2026/04）：由四人團隊接續開發，將原有頁面遷移至 React，並分工完成 API 串接、狀態管理及前後台功能

2026/04 課程結束後，我從 [原 Repo](https://github.com/kira134679/plantique-life) 建立這個副本，後續由我獨立維護，並持續調整結帳與訂單等流程。

## 個人貢獻

### 課程期間

- 頁面切版與 RWD（首頁-主題挑選、商品詳情頁上半部）
- 建立前台與後台各自的 API 請求模組（Axios），讓各功能共用同一套請求設定
- 完成管理員登入，並限制未登入時無法進入後台頁面
- 使用 Redux 管理前台商品、文章、最新消息及管理員登入狀態

### 建立副本後的獨立優化

- 重構原本超過 1000 行的結帳表單，依職責拆分為付款、運送、發票、訂單備註等子元件，讓主元件專注處理表單狀態與提交流程（重構後約 200 行）
  - 使用 Zod 重新設計表單驗證，依發票類型與載具套用對應的必填欄位及格式規則（例如選擇公司發票時，才要求填寫統一編號與公司名稱）
  - 將「表單資料轉成 API 格式」的邏輯抽成獨立函式
- 整理結帳提交流程，分開處理訂單與付款錯誤：訂單建立失敗時中止流程，付款失敗時則保留已成立的訂單
- 重寫訂單確認頁：移除已不適用的轉帳與 email 說明，改為依付款狀態顯示結果，並列出訂購內容、金額明細及聯絡、運送、付款與發票資訊
- 配合重新設計的訂單資料結構，更新確認頁、前台訂單詳情與後台訂單管理的顯示
- 使用 Vitest 補上測試，確認清空購物車時會一併清除已套用的優惠券（[#21](https://github.com/kira134679/plantique-life-mirror/issues/21)）
- 建立 FAQ 頁面

## 使用技術與工具

| 類別      | 技術                                       |
| --------- | ------------------------------------------ |
| 核心      | React 19、Vite 7、React Router 7           |
| 狀態管理  | Redux Toolkit                              |
| API       | Axios                                      |
| 表單驗證  | React Hook Form、Zod、React IMask          |
| UI 與互動 | Bootstrap 5、React Bootstrap、Sass、Swiper |
| 品質工具  | Vitest、ESLint、Prettier、Husky            |

## 使用說明

- 付款流程由 API 模擬，沒有串接實際金流
- 訂單資料會送到課程提供的 Demo API，請勿輸入真實姓名、電話、地址、信用卡或發票資料
- 由於課程 API 限制，因此不支援會員登入相關功能（僅有管理員登入）
- [開發規範](docs/Convention.md)

### 環境需求

- Node.js `24.20+`
- npm

### 環境變數

在本機開發時，請建立 `.env.local` 並設定以下 Vite 環境變數：

```
VITE_API_PATH=自己申請的 API_PATH
```

<details>
  <summary>變數用途說明</summary>

| 變數                     | 用途                                                                   |
| ------------------------ | ---------------------------------------------------------------------- |
| `VITE_BASE_URL`          | API base URL                                                           |
| `VITE_API_PATH`          | 課程 API 專案路徑                                                      |
| `VITE_REPO`              | Vite base path（部署至 GitHub Pages 時使用）                           |
| `VITE_FULL_TITLE`        | 網頁與 Open Graph 標題                                                 |
| `VITE_GH_PAGES_BASE_URL` | GitHub Pages 網址                                                      |
| `VITE_OG_IMAGE`          | 社群分享圖片路徑                                                       |
| `VITE_FAVICON`           | 給搜尋引擎看的網站 logo（用於 JSON-LD 結構化資料，不是瀏覽器分頁圖示） |

</details>

### 安裝擴充功能

- [EditorConfig for VS Code](https://marketplace.visualstudio.com/items?itemName=EditorConfig.EditorConfig)
- [Prettier - Code formatter](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)

### 安裝與啟動開發環境

```sh
git clone https://github.com/kira134679/plantique-life-mirror.git
cd plantique-life-mirror
mise use # 可選
npm ci
npm run dev
```

### 常用指令

| 指令            | 用途             |
| --------------- | ---------------- |
| `npm run dev`   | 啟動開發伺服器   |
| `npm run build` | 建立正式環境版本 |
| `npm run lint`  | 執行 ESLint      |
| `npm test`      | 執行 Vitest 測試 |

## 課程專題成員

- [kira134679](https://github.com/kira134679)（切版專題班、框架專題班、本副本維護者）
- [wc-su](https://github.com/wc-su)（切版專題班、框架專題班）
- [CHEN507](https://github.com/CHEN507)（切版專題班、框架專題班）
- [pichu999](https://github.com/pichu999)（切版專題班、框架專題班）
- [drewchen24](https://github.com/drewchen24)（僅參與切版專題班）

## 備註

設計稿由六角學院設計師團隊共同完成。

## 畫面預覽

<img src="docs/images/demo/home-desktop-mockup.jpeg" alt="首頁桌機版畫面" />

<p align="center">
  <img src="docs/images/demo/product-list-desktop-mockup.jpeg" alt="商品一覽桌機版畫面" width="48%" />
  <img src="docs/images/demo/shopping-mobile-mockup.jpeg" alt="購物結帳手機版畫面" width="48%" />
</p>
