import { useEffect, useMemo, useState, type FormEvent } from 'react';

type FilterType = 'all' | 'active' | 'done';

interface TodoItem {
  id: string;
  text: string;
  done: boolean;
}

const STORAGE_KEY = 'react-app.todos';
const appTitle = import.meta.env.VITE_APP_TITLE || '待辦清單';

const defaultTodos: TodoItem[] = [
  { id: 'starter-1', text: '到 GitHub Settings → Pages 將來源設為 GitHub Actions', done: false },
  { id: 'starter-2', text: '重跑 Deploy React App to GitHub Pages 確認上線', done: false },
];

function createTodoId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function isTodoItem(value: unknown): value is TodoItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.text === 'string' &&
    typeof candidate.done === 'boolean'
  );
}

function loadInitialTodos(): TodoItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return defaultTodos;
    }
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.every(isTodoItem)) {
      return parsed;
    }
  } catch {
    // 忽略 localStorage 讀取或解析錯誤，改用預設資料
  }
  return defaultTodos;
}

const filterOptions: { value: FilterType; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'active', label: '未完成' },
  { value: 'done', label: '已完成' },
];

export default function App() {
  const [todos, setTodos] = useState<TodoItem[]>(loadInitialTodos);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // 忽略瀏覽器儲存空間限制錯誤
    }
  }, [todos]);

  const activeCount = useMemo(
    () => todos.filter((todo) => !todo.done).length,
    [todos],
  );
  const completedCount = todos.length - activeCount;

  const filteredTodos = useMemo(() => {
    if (filter === 'active') {
      return todos.filter((todo) => !todo.done);
    }
    if (filter === 'done') {
      return todos.filter((todo) => todo.done);
    }
    return todos;
  }, [todos, filter]);

  function handleAddTodo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) {
      return;
    }
    const nextTodo: TodoItem = {
      id: createTodoId(),
      text: trimmed,
      done: false,
    };
    setTodos((prev) => [nextTodo, ...prev]);
    setInputValue('');
  }

  function handleToggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  }

  function handleDeleteTodo(id: string) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function handleClearCompleted() {
    setTodos((prev) => prev.filter((todo) => !todo.done));
  }

  const emptyMessage =
    filter === 'active'
      ? '目前沒有未完成的項目。'
      : filter === 'done'
        ? '目前沒有已完成的項目。'
        : '尚無待辦事項，從上方輸入框新增第一項吧。';

  return (
    <main className="page">
      <section className="card" aria-labelledby="todo-title">
        <span className="badge">React + TypeScript + Vite</span>
        <h1 id="todo-title">{appTitle}</h1>
        <p className="subtitle">
          紀錄每日任務，資料會自動儲存在目前瀏覽器的本機空間中。
        </p>

        <form
          onSubmit={handleAddTodo}
          style={{
            display: 'flex',
            gap: '0.6rem',
            marginBottom: '1.25rem',
          }}
        >
          <input
            type="text"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder="輸入待辦事項後按 Enter..."
            aria-label="新增待辦事項"
            style={{
              flex: 1,
              minWidth: 0,
              padding: '0.65rem 0.9rem',
              borderRadius: '10px',
              border: '1px solid var(--border)',
              backgroundColor: 'var(--bg)',
              color: 'var(--text)',
              fontSize: '0.95rem',
            }}
          />
          <button
            type="submit"
            className="primary-button"
            disabled={!inputValue.trim()}
            style={{
              whiteSpace: 'nowrap',
              opacity: inputValue.trim() ? 1 : 0.55,
              cursor: inputValue.trim() ? 'pointer' : 'not-allowed',
            }}
          >
            新增
          </button>
        </form>

        <div
          className="counter-box"
          style={{
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.1rem',
          }}
        >
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {filterOptions.map((option) => {
              const isSelected = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  className={isSelected ? 'primary-button' : 'secondary-button'}
                  onClick={() => setFilter(option.value)}
                  aria-pressed={isSelected}
                  style={{ padding: '0.4rem 0.85rem', fontSize: '0.875rem' }}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className="secondary-button"
            onClick={handleClearCompleted}
            disabled={completedCount === 0}
            style={{ padding: '0.4rem 0.85rem', fontSize: '0.875rem' }}
          >
            清除已完成 ({completedCount})
          </button>
        </div>

        {filteredTodos.length === 0 ? (
          <p
            style={{
              margin: 0,
              padding: '1.5rem 1rem',
              textAlign: 'center',
              color: 'var(--muted)',
              border: '1px dashed var(--border)',
              borderRadius: '10px',
              fontSize: '0.95rem',
            }}
          >
            {emptyMessage}
          </p>
        ) : (
          <ul className="checklist">
            {filteredTodos.map((todo) => (
              <li
                key={todo.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    flex: 1,
                    minWidth: 0,
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => handleToggleTodo(todo.id)}
                    style={{
                      width: '1.05rem',
                      height: '1.05rem',
                      accentColor: 'var(--accent)',
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontSize: '0.95rem',
                      color: todo.done ? 'var(--muted)' : 'var(--text)',
                      textDecoration: todo.done ? 'line-through' : 'none',
                      wordBreak: 'break-word',
                    }}
                  >
                    {todo.text}
                  </span>
                </label>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => handleDeleteTodo(todo.id)}
                  aria-label={`刪除「${todo.text}」`}
                  style={{
                    padding: '0.3rem 0.65rem',
                    fontSize: '0.8125rem',
                    flexShrink: 0,
                  }}
                >
                  刪除
                </button>
              </li>
            ))}
          </ul>
        )}

        <p
          style={{
            margin: '1.1rem 0 0',
            fontSize: '0.875rem',
            color: 'var(--muted)',
            textAlign: 'right',
          }}
        >
          共 {todos.length} 項，剩餘 {activeCount} 項未完成
        </p>
      </section>
    </main>
  );
}
