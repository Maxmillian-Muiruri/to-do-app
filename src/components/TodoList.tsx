import { TodoItem } from './TodoItem';
import { FilterButtons } from './FilterButtons';
import { Todo, FilterType } from '../types';

interface TodoListProps {
  todos: Todo[];
  filter: FilterType;
  activeTodosCount: number;
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
  onFilterChange: (filter: FilterType) => void;
  onClearCompleted: () => void;
}

export const TodoList = ({
  todos,
  filter,
  activeTodosCount,
  onToggleTodo,
  onDeleteTodo,
  onFilterChange,
  onClearCompleted,
}: TodoListProps) => {
  return (
    <div className="bg-white dark:bg-dark-very-dark-desaturated-blue rounded-md shadow-lg overflow-hidden">
      <div className="max-h-[400px] overflow-y-auto">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggleTodo}
            onDelete={onDeleteTodo}
          />
        ))}
      </div>

      <div className="flex items-center justify-between px-5 py-4 text-xs md:text-sm text-light-dark-grayish-blue dark:text-dark-dark-grayish-blue">
        <span>{activeTodosCount} items left</span>

        <div className="hidden md:block">
          <FilterButtons filter={filter} onFilterChange={onFilterChange} />
        </div>

        <button
          onClick={onClearCompleted}
          className="hover:text-light-very-dark-grayish-blue dark:hover:text-dark-light-grayish-blue transition-colors duration-200"
        >
          Clear Completed
        </button>
      </div>

      <div className="md:hidden mt-4 bg-white dark:bg-dark-very-dark-desaturated-blue rounded-md shadow-lg py-4">
        <FilterButtons filter={filter} onFilterChange={onFilterChange} />
      </div>
    </div>
  );
};
