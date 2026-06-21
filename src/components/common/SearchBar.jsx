function SearchBar({ value, onChange, placeholder = 'Search...' }) {
  return (
    <div className="rounded-3xl border border-slate-700/70 bg-slate-900/80 px-4 py-3 shadow-glass backdrop-blur-xl">
      <input
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
      />
    </div>
  );
}

export default SearchBar;
