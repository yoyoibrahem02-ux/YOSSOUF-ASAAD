function FilterForm({ titleFilter, onTitleFilterChange }) {
  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="titleFilter">Filter by title: </label>
      <input
        id="titleFilter"
        type="text"
        value={titleFilter}
        onChange={(e) => onTitleFilterChange(e.target.value)}
        placeholder="Type title..."
      />
    </form>
  );
}

export default FilterForm;