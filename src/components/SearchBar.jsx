function SearchBar() {
  return (
    <div className="flex flex-1 max-w-5xl">

      <select className="bg-gray-200 text-black px-3 rounded-l-md">
        <option>All</option>
      </select>

      <input
        type="text"
        placeholder="Search Amazon.in"
        className="flex-1 px-4 py-2 outline-none text-black"
      />

      <button className="bg-[#febd69] px-5 rounded-r-md hover:bg-[#f3a847]">
        🔍
      </button>

    </div>
  );
}

export default SearchBar;