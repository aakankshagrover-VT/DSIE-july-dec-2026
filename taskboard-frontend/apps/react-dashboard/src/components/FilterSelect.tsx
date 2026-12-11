interface FilterSelectProps<T extends string> {
  label: string;
  value: T | "";
  options: readonly T[];
  onChange: (value: T | "") => void;
}

export function FilterSelect<T extends string>({
  label,
  value,
  options,
  onChange,
}: FilterSelectProps<T>) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium">{label}</span>

      <select
        value={value}
        onChange={(event) => onChange(event.target.value as T | "")}
        className="ui-input"
      >
        <option value="">All</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
