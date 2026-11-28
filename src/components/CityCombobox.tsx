import { useId, useMemo, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { City } from "@/data/cities";

interface CityComboboxProps {
  cities: City[];
  value: string;
  onSelect: (cityId: string) => void;
  placeholder?: string;
  label?: string;
}

/** Dependency-free searchable city picker (ARIA combobox pattern). */
const CityCombobox = ({ cities, value, onSelect, placeholder = "Select city", label }: CityComboboxProps) => {
  const id = useId();
  const listId = `${id}-list`;
  const selected = cities.find((c) => c.id === value);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? cities.filter((c) => `${c.name} ${c.state}`.toLowerCase().includes(q)) : cities;
  }, [cities, query]);

  const choose = (c: City) => {
    onSelect(c.id);
    setQuery("");
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => {
        const n = Math.max(0, Math.min(results.length - 1, a + (e.key === "ArrowDown" ? 1 : -1)));
        listRef.current?.children[n]?.scrollIntoView({ block: "nearest" });
        return n;
      });
    } else if (e.key === "Enter" && open && results[active]) {
      e.preventDefault();
      choose(results[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className="relative">
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
          {label}
        </label>
      )}
      <div className="relative">
        <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <input
          id={id}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && results[active] ? `${id}-${results[active].id}` : undefined}
          autoComplete="off"
          className="h-11 w-full rounded-md border border-input bg-white pl-10 pr-3 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          placeholder={selected ? `${selected.name}, ${selected.state}` : placeholder}
          value={open ? query : selected ? selected.name : ""}
          onFocus={() => {
            setOpen(true);
            setActive(0);
          }}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onKeyDown={onKeyDown}
        />
      </div>
      {open && (
        <ul
          id={listId}
          ref={listRef}
          role="listbox"
          className="absolute z-30 mt-1 max-h-64 w-full min-w-[240px] overflow-y-auto rounded-md border border-border bg-white py-1 shadow-xl"
        >
          {results.length === 0 && <li className="px-3 py-2 text-sm text-muted-foreground">No matching city. Try a nearby town.</li>}
          {results.map((c, i) => (
            <li
              key={c.id}
              id={`${id}-${c.id}`}
              role="option"
              aria-selected={c.id === value}
              onMouseDown={(e) => {
                e.preventDefault();
                choose(c);
              }}
              onMouseEnter={() => setActive(i)}
              className={`cursor-pointer px-3 py-2 ${i === active ? "bg-sky" : ""}`}
            >
              <span className="block font-medium">{c.name}</span>
              <span className="block text-xs text-muted-foreground">{c.state}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CityCombobox;
