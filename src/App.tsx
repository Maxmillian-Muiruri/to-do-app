import { ThemeToggle } from './components/ThemeToggle';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { useTheme } from './hooks/useTheme';
import { useTodos } from './hooks/useTodos';

function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    activeTodosCount,
  } = useTodos();

  return (
    <div className="min-h-screen bg-light-very-light-gray dark:bg-dark-very-dark-blue transition-colors duration-300">
      <div className="relative">
        <div className="absolute inset-x-0 top-0 h-[200px] md:h-[300px] bg-mobile-light dark:bg-mobile-dark md:bg-desktop-light md:dark:bg-desktop-dark bg-cover bg-center"></div>

        <div className="relative z-10 max-w-[540px] mx-auto px-6 pt-12 md:pt-20 pb-12">
          <div className="flex items-center justify-between mb-8 md:mb-10">
            <h1 className="text-white text-2xl md:text-4xl font-bold tracking-[0.4em] md:tracking-[0.5em]">
              TODO
            </h1>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>

          <TodoInput onAddTodo={addTodo} />

          {todos.length > 0 && (
            <TodoList
              todos={todos}
              filter={filter}
              activeTodosCount={activeTodosCount}
              onToggleTodo={toggleTodo}
              onDeleteTodo={deleteTodo}
              onFilterChange={setFilter}
              onClearCompleted={clearCompleted}
            />
          )}

          <p className="text-center text-light-dark-grayish-blue dark:text-dark-dark-grayish-blue text-sm mt-10 md:mt-12">
            Drag and drop to reorder list
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
