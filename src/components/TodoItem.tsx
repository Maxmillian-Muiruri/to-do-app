import { X, Check } from 'lucide-react';
import { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoItem = ({ todo, onToggle, onDelete }: TodoItemProps) => {
  return (
    <div className="flex items-center bg-white dark:bg-dark-very-dark-desaturated-blue border-b border-light-very-light-grayish-blue dark:border-dark-very-dark-grayish-blue group">
      <button
        onClick={() => onToggle(todo.id)}
        className="flex items-center justify-center w-14 h-14 md:h-16 flex-shrink-0"
        aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        <div
          className={`w-5 h-5 md:w-6 md:h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
            todo.completed
              ? 'bg-gradient-to-br from-check-gradient-from to-check-gradient-to border-transparent'
              : 'border-light-light-grayish-blue dark:border-dark-very-dark-grayish-blue hover:border-check-gradient-from'
          }`}
        >
          {todo.completed && <Check size={16} className="text-white" />}
        </div>
      </button>

      <span
        className={`flex-1 text-sm md:text-lg py-4 md:py-5 transition-all duration-200 ${
          todo.completed
            ? 'line-through text-light-light-grayish-blue dark:text-dark-very-dark-grayish-blue'
            : 'text-light-very-dark-grayish-blue dark:text-dark-light-grayish-blue'
        }`}
      >
        {todo.text}
      </span>

      <button
        onClick={() => onDelete(todo.id)}
        className="w-12 md:w-14 h-14 md:h-16 flex items-center justify-center text-light-dark-grayish-blue dark:text-dark-very-dark-grayish-blue opacity-100 md:opacity-0 group-hover:opacity-100 hover:text-light-very-dark-grayish-blue dark:hover:text-dark-light-grayish-blue transition-all duration-200"
        aria-label="Delete todo"
      >
        <X size={18} />
      </button>
    </div>
  );
};
