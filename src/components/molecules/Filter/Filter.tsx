import Input from "../../atoms/Input";

interface ProjectFilterProps {
  query: string;
  onQueryChange: (query: string) => void;
  placeholder: string;
}

const Filter = ({ query, onQueryChange, placeholder }: ProjectFilterProps) => (
  <Input
    type="search"
    aria-label={placeholder}
    placeholder={placeholder}
    value={query}
    onChange={(e) => onQueryChange(e.target.value)}
    className="h-11 w-full text-base"
  />
);

export default Filter;
