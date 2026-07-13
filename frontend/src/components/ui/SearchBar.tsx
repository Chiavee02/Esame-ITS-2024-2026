type SearchBarProps = {
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
};

export const SearchBar = ({
  onChange,
  placeholder = "Cerca",
  value
}: SearchBarProps) => (
  <label className="search" htmlFor="search">
    <span className="sr-only">Cerca</span>
    <input
      id="search"
      className="search__input"
      type="search"
      value={value}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value)}
    />
  </label>
);
