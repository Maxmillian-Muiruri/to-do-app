import { FilterType } from '../types';

interface FilterButtonsProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export const FilterButtons = ({ filter, onFilterChange }: FilterButtonsProps) => {
  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ];

  return (
    <div className="flex items-center justify-center gap-4 md:gap-5">
      {filters.map(({ label, value }) => (
        <button
          key={value}
          onClick={() => onFilterChange(value)}
          className={`font-bold text-sm md:text-base transition-colors duration-200 ${
            filter === value
              ? 'text-bright-blue'
              : 'text-light-dark-grayish-blue dark:text-dark-dark-grayish-blue hover:text-light-very-dark-grayish-blue dark:hover:text-dark-light-grayish-blue'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};
