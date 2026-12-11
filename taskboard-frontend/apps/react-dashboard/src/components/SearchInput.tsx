interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder = "Search tasks...",
}: SearchInputProps) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium">Search</span>

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="ui-input"
      />
    </label>
  );
}
