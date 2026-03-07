import { useEffect, useState } from 'react';

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchBar = ({ value, onChange, placeholder = 'Busca por programa, institución o tecnología' }: Props) => {
  const [input, setInput] = useState(value);

  useEffect(() => setInput(value), [value]);

  useEffect(() => {
    const timeout = setTimeout(() => onChange(input), 350);
    return () => clearTimeout(timeout);
  }, [input, onChange]);

  return (
    <div className="rounded-2xl border border-studia-gray bg-white p-2 shadow-card">
      <input
        value={input}
        onChange={(event) => setInput(event.target.value)}
        className="w-full rounded-xl px-4 py-3 text-sm outline-none placeholder:text-slate-400"
        placeholder={placeholder}
      />
    </div>
  );
};
