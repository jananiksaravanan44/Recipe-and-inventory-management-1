import * as React from "react";

interface RadioGroupProps {
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}

export function RadioGroup({ value, onValueChange, children, className = '' }: RadioGroupProps) {
  const contextValue = React.useMemo(() => ({ value, onValueChange }), [value, onValueChange]);
  
  return (
    <RadioGroupContext.Provider value={contextValue}>
      <div className={`flex flex-wrap gap-4 ${className}`}>
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

const RadioGroupContext = React.createContext<{ value?: string; onValueChange?: (value: string) => void }>({});

interface RadioGroupItemProps {
  value: string;
  id?: string;
  className?: string;
}

export function RadioGroupItem({ value, id, className = '' }: RadioGroupItemProps) {
  const { value: selectedValue, onValueChange } = React.useContext(RadioGroupContext);
  const isChecked = selectedValue === value;
  
  return (
    <button
      type="button"
      role="radio"
      aria-checked={isChecked}
      id={id}
      onClick={() => onValueChange?.(value)}
      className={`w-4 h-4 rounded-full border-2 transition-all ${isChecked ? 'border-indigo-500 bg-indigo-500' : 'border-slate-300 bg-white'} ${className}`}
    >
      {isChecked && <span className="block w-1.5 h-1.5 bg-white rounded-full mx-auto mt-0.5" />}
    </button>
  );
}