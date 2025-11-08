import { useState, FormEvent } from 'react';

interface TodoInputProps {
  onAddTodo: (text: string) => void;
}

export const TodoInput = ({ onAddTodo }: TodoInputProps) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onAddTodo(input.trim());
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative mb-4 md:mb-6">
      <div className="flex items-center bg-white dark:bg-dark-very-dark-desaturated-blue rounded-md shadow-lg overflow-hidden">
        <div className="flex items-center justify-center w-14 h-14 md:h-16 flex-shrink-0">
          <div className="w-5 h-5 md:w-6 md:h-6 rounded-full border-2 border-light-light-grayish-blue dark:border-dark-very-dark-grayish-blue"></div>
        </div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Create a new todo..."
          className="flex-1 bg-transparent text-light-very-dark-grayish-blue dark:text-dark-light-grayish-blue placeholder-light-dark-grayish-blue dark:placeholder-dark-dark-grayish-blue outline-none text-sm md:text-lg pr-4 py-4 md:py-5"
        />
      </div>
    </form>
  );
};
