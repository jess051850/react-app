# React App

以 **React 19 + TypeScript + Vite** 建置的前端專案，已預先配置程式碼檢查（ESLint Flat Config）、嚴格型別檢查、`.gitignore` 忽略規則，以及 **GitHub Actions → GitHub Pages** 自動部署流程。

## 目錄

- [環境需求](#環境需求)
- [技術棧與已安裝套件](#技術棧與已安裝套件)
- [快速開始](#快速開始)
- [常用指令（package.json scripts）](#常用指令packagejson-scripts)
- [專案結構](#專案結構)
- [環境變數設定](#環境變數設定)
- [GitHub Actions 自動部署](#github-actions-自動部署)
- [.gitignore 規則說明](#gitignore-規則說明)
- [本次設定與驗證紀錄](#本次設定與驗證紀錄)
- [常見問題](#常見問題)

---

## 環境需求

- **Node.js**：`>= 20.19.0`（本機驗證環境：`v26.15.1`）
- **npm**：`>= 10.0.0`（本機驗證環境：`11.21.3`）
- **Git**：推送至 GitHub 與觸發 CI/CD 前需安裝（macOS 可執行 `xcode-select --install`）

---

## 技術棧與已安裝套件

| 類別 | 套件 | 宣告範圍 | 實際安裝版本 |
| --- | --- | --- | --- |
| 核心框架 | `react` / `react-dom` | `^19.0.0` | `19.3.1` |
| 建置工具 | `vite` | `^6.0.0` | `6.4.6` |
| React 外掛 | `@vitejs/plugin-react` | `^4.3.4` | `4.7.0` |
| 型別系統 | `typescript` | `~5.7.2` | `5.7.3` |
| Node / React 型別 | `@types/node` / `@types/react` / `@types/react-dom` | `^22.10.0` / `^19.0.0` / `^19.0.0` | `22.20.8` / `19.3.4` / `19.3.0` |
| 程式碼檢查 | `eslint` / `@eslint/js` | `^9.17.0` | `9.39.5` |
| TS ESLint | `typescript-eslint` | `^8.18.0` | `8.77.0` |
| React ESLint 外掛 | `eslint-plugin-react-hooks` / `eslint-plugin-react-refresh` | `^5.1.0` / `^0.4.16` | `5.2.0` / `0.4.26` |
| 全域變數定義 | `globals` | `^15.14.0` | `15.15.0` |

> 實際相依版本已鎖定於 `package-lock.json`；建議將 `package-lock.json` 一併提交至 Git，以確保團隊與 GitHub Actions 的 `npm ci` 結果一致。

---

## 快速開始

```bash
# 1. 複製環境變數範例檔（若需自訂標題或 API 網址）
cp .env.example .env.local

# 2. 安裝相依套件（已有 package-lock.json 時建議使用 npm ci）
npm install

# 3. 啟動開發伺服器（預設 http://localhost:5173）
npm run dev
```

---

## 常用指令（`package.json` scripts）

| 指令 | 實際執行內容 | 說明 |
| --- | --- | --- |
| `npm run dev` | `vite` | 啟動本地開發伺服器（預設埠號 `5173`） |
| `npm run build` | `tsc -b && vite build` | 先做完整 TypeScript 專案參考建置檢查，再輸出正式靜態檔至 `dist/` |
| `npm run typecheck` | `tsc -b --noEmit` | 僅執行型別檢查（同時涵蓋 `tsconfig.app.json` 與 `tsconfig.node.json`） |
| `npm run lint` | `eslint .` | 執行 ESLint Flat Config 程式碼與 React Hooks 規則檢查 |
| `npm run preview` | `vite preview` | 在本地預覽 `dist/` 建置結果（預設埠號 `4173`） |

---

## 專案結構

```text
react-app/
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions 自動檢查、建置與部署 GitHub Pages
├── src/
│   ├── App.tsx               # 主畫面元件
│   ├── index.css             # 全域樣式（支援深淺色模式）
│   ├── main.tsx              # React 入口檔
│   └── vite-env.d.ts         # Vite 與環境變數型別定義
├── .env.example              # 環境變數範例檔（可安全提交）
├── .gitignore                # Git 忽略規則
├── eslint.config.js          # ESLint 9 Flat Config 設定
├── index.html                # HTML 入口
├── package.json              # 專案資訊、腳本與套件相依
├── package-lock.json         # 鎖定套件版本樹
├── tsconfig.json             # TypeScript 專案參考設定
├── tsconfig.app.json         # 應用程式原始碼 TS 設定
├── tsconfig.node.json        # Node / Vite 設定檔 TS 設定
├── vite.config.ts            # Vite 設定（含動態 VITE_BASE_PATH 正規化）
└── README.md                 # 專案文件與操作紀錄
```

---

## 環境變數設定

可參考 [.env.example](.env.example) 建立 `.env.local`（已被 `.gitignore` 排除，不會提交到 Git）：

| 變數名稱 | 預設值 | 說明 |
| --- | --- | --- |
| `VITE_APP_TITLE` | `React App` | 頁面顯示標題 |
| `VITE_BASE_PATH` | `/` | 部署基礎路徑；GitHub Actions 會依 Pages 設定自動注入並正規化為 `/<repo>/` 或 `/` |
| `VITE_API_BASE_URL` | （選填） | 後端 API 基底網址 |

> **安全提醒**：任何以 `VITE_` 開頭的環境變數都會在建置時打包進瀏覽器端 JavaScript 中（公開可見），請勿存放密碼、私鑰、API Secret 或資料庫連線字串。

---

## GitHub Actions 自動部署

部署設定檔位於 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)，採用 GitHub 官方 Pages 部署流程。

### 觸發條件與安全設定

- **觸發時機**：推送程式碼至 `main` 分支，或於 GitHub Actions 頁面手動點擊 **Run workflow**（`workflow_dispatch`）。
- **最小權限**：僅開啟 `contents: read`、`pages: write`、`id-token: write`。
- **並行控制**：`concurrency.group: pages` 並設定 `cancel-in-progress: false`，避免新觸發的部署中斷正在進行的線上部署。

### Pipeline 流程

1. **`build`（Build & Verify）**
   - 檢出程式碼（`actions/checkout@v4`）
   - 設定 Node.js `22` 並啟用 npm 快取（`actions/setup-node@v4`）
   - 取得 GitHub Pages 部署設定與 `base_path`（`actions/configure-pages@v5`）
   - 安裝鎖定版本套件（`npm ci`）
   - 執行 `npm run lint` → `npm run typecheck` → `npm run build`（自動注入 `VITE_BASE_PATH=${{ steps.pages.outputs.base_path }}`）
   - 上傳 `dist/` 作為 Pages Artifact（`actions/upload-pages-artifact@v3`）
2. **`deploy`（Deploy to GitHub Pages）**
   - 等待 `build` 通過後，部署至 `github-pages` 環境（`actions/deploy-pages@v4`）並輸出公開網址。

### 首次上線設定步驟

1. 在 GitHub 建立新的 Repository（例如 `react-app`）。
2. 前往 Repository 的 **Settings → Pages → Build and deployment → Source**，選擇 **GitHub Actions**。
3. 在本機初始化 Git 並推送至 `main` 分支：

   ```bash
   git init -b main
   git add .
   git commit -m "chore: initialize React app and GitHub Pages deployment"
   git remote add origin https://github.com/<你的帳號>/<repo名稱>.git
   git push -u origin main
   ```

4. 前往 Repository 的 **Actions** 分頁，確認 `Deploy React App to GitHub Pages` 綠燈完成，即可透過輸出的 GitHub Pages 網址瀏覽網站。

> 若未來加入 `react-router-dom` 使用 `BrowserRouter`，建議改用 `HashRouter` 或在 build 後補上 SPA fallback（例如 `cp dist/index.html dist/404.html`），避免重新整理子路徑時出現 404。

---

## `.gitignore` 規則說明

[.gitignore](.gitignore) 已涵蓋以下分類，避免將不必要或敏感的檔案上傳至遠端倉庫：

| 分類 | 忽略項目 |
| --- | --- |
| 套件依賴 | `node_modules/`、`.pnp`、`.pnp.js`、`.yarn/install-state.gz` |
| 建置產物 | `dist/`、`dist-ssr/`、`build/`、`out/`、`*.local` |
| 記錄檔 | `logs/`、`*.log`、`npm-debug.log*`、`yarn-*.log*`、`pnpm-debug.log*` |
| 隱私與金鑰 | `.env`、`.env.*`（例外保留 `!.env.example`）、`*.pem`、`*.key`、`*.crt`、`*.cert`、`*.p12`、`*.pfx`、`*.jks`、`*.keystore`、`secrets.*`、`*.secret`、`.npmrc`、`.netrc` |
| 測試報告 | `coverage/`、`.nyc_output/`、`playwright-report/`、`test-results/` |
| 快取與暫存 | `.cache/`、`.vite/`、`.eslintcache`、`.stylelintcache`、`*.tsbuildinfo`、`*.tmp`、`*.temp`、`*.bak`、`*.swp`、`*.swo`、`*~` |
| 編輯器設定 | `.vscode/*`（例外保留 `!.vscode/extensions.json`）、`.idea/`、`*.suo`、`*.ntvs*`、`*.njsproj`、`*.sln`、`*.sw?` |
| 作業系統檔 | `.DS_Store`、`._*`、`.Spotlight-V100`、`.Trashes`、`ehthumbs.db`、`Thumbs.db`、`Desktop.ini` |

---

## 本次設定與驗證紀錄

以下為本次初始化與驗證的實際執行結果（時間：`2026-12-24`）：

1. **設定 `package.json` 與專案檔案**
   - 完成 `package.json`（含 `dev`、`build`、`lint`、`typecheck`、`preview` 腳本與 `engines` 限制）。
   - 補齊 `tsconfig.json`、`tsconfig.app.json`、`tsconfig.node.json`、`vite.config.ts`、`eslint.config.js`、`index.html`、`src/vite-env.d.ts`、`src/main.tsx`、`src/App.tsx`、`src/index.css`。
   - `vite.config.ts` 內建 `normalizeBasePath()`，可正確處理 `""`、`"/"`、`"/repo"`、`"/repo/"` 等各種 `VITE_BASE_PATH` 值。
2. **安裝套件**
   - 執行 `npm install`：新增 175 個套件（總計 audited 176 個），**0 vulnerabilities**，產生 `package-lock.json`。
   - 備註：安裝時出現兩則非阻斷提醒——`eslint@9.39.5` 已進入 EOL 提醒，以及 npm 11 對 `esbuild@0.25.12` postinstall script 的 `allowScripts` 提醒；後續建置與開發伺服器啟動皆正常運作。
3. **靜態檢查與建置驗證**
   - `npm run lint`：通過（無錯誤、無警告）。
   - `npm run typecheck`：通過（`tsc -b --noEmit` 無錯誤）。
   - `npm run build`（預設 `/`）：通過，`dist/index.html`（0.49 kB）、`dist/assets/index-*.css`（1.95 kB）、`dist/assets/index-*.js`（225.20 kB，gzip 70.37 kB），耗時約 `481–504ms`。
   - `VITE_BASE_PATH=/react-app npm run build`：通過，確認 `dist/index.html` 正確輸出 `/react-app/assets/...` 子路徑。
4. **開發伺服器啟動驗證**
   - 啟動 Vite 開發伺服器（`http://127.0.0.1:5173/`）：`VITE v6.4.6 ready in 90 ms`。
   - 驗證 `GET /` 回傳 `HTTP 200` 且包含 `#root` 節點；`GET /src/main.tsx` 回傳 `HTTP 200` 且已完成 TSX 模組轉換（包含 `createRoot`）。
5. **設定 `.gitignore`、`.env.example` 與 `.github/workflows/deploy.yml`**
   - 確認機密檔案與建置暫存皆已排除，並保留 `.env.example` 範例檔。
   - 建立完整 CI/CD 部署流程，待本機安裝 Git 並設定 GitHub Pages 來源後即可自動上線。

---

## 常見問題

### GitHub Actions 部署出現 404 或 `configure-pages` 失敗？
請確認 Repository 的 **Settings → Pages → Source** 已切換為 **GitHub Actions**，且預設分支名稱與 `deploy.yml` 內的 `main` 一致。

### 部署上線後頁面空白或 CSS/JS 載入 404？
請確認 `vite.config.ts` 有讀取 `process.env.VITE_BASE_PATH`，且 `deploy.yml` 的建置步驟有正確帶入 `VITE_BASE_PATH: ${{ steps.pages.outputs.base_path }}`。若使用自訂網域，`configure-pages` 會回傳 `/` 或空字串，本專案會自動正規化為 `/`。

### 本機執行 `git` 出現 `No developer tools were found`？
macOS 尚未安裝 Command Line Tools，請於終端機執行：

```bash
xcode-select --install
```
