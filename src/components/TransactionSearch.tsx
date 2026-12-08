import { SearchIcon } from "./icons";

export function TransactionSearch({
  query,
  onQuery,
  onClear,
}: {
  query: string;
  onQuery: (value: string) => void;
  onClear: () => void;
}) {
  return (
    <div className="flex h-14 items-center gap-2 bg-white px-4" role="search">
      <label className="sr-only" htmlFor="transaction-search">
        Search transactions
      </label>
      <input
        id="transaction-search"
        value={query}
        onChange={(event) => onQuery(event.target.value)}
        placeholder="Search transactions"
        className="min-w-0 flex-1 border-0 bg-transparent text-[17px] text-ink shadow-none outline-none placeholder:text-[#3a3a3c] focus:outline-none"
      />
      {query.length > 0 && (
        <button type="button" aria-label="Clear search" className="shrink-0 text-[13px] font-medium text-brand" onClick={onClear}>
          Clear
        </button>
      )}
      <SearchIcon />
    </div>
  );
}
