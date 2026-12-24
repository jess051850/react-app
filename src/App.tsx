import { useState } from 'react';

const appTitle = import.meta.env.VITE_APP_TITLE || 'React App';

const readyItems = [
  { label: 'React 19 + TypeScript', detail: '嚴格型別檢查與現代化 Hooks 開發環境' },
  { label: 'Vite 開發與建置', detail: '支援動態 base path，相容本地開發與 GitHub Pages' },
  { label: 'ESLint Flat Config', detail: '整合 TypeScript 與 React Hooks / Refresh 規則' },
  { label: 'GitHub Actions CI/CD', detail: '推送至 main 自動執行檢查、建置並部署上線' },
];

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="page">
      <section className="card">
        <span className="badge">React + TypeScript + Vite</span>
        <h1>{appTitle}</h1>
        <p className="subtitle">
          專案已完成套件設定、型別與程式碼檢查、GitHub Pages 自動部署與忽略規則配置。
        </p>

        <div className="counter-box">
          <button
            type="button"
            className="primary-button"
            onClick={() => setCount((prev) => prev + 1)}
          >
            點擊測試：{count}
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={() => setCount(0)}
            disabled={count === 0}
          >
            重設
          </button>
        </div>

        <ul className="checklist">
          {readyItems.map((item) => (
            <li key={item.label}>
              <strong>{item.label}</strong>
              <span>{item.detail}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
