function CatalogControls({
  searchQuery,
  selectedCategory,
  sortType,
  onSearchChange,
  onCategoryChange,
  onSortChange
}) {
  return (
    <section className="catalog-controls" aria-label="Управление каталогом">
      <div>
        <label htmlFor="catalog-search">Поиск товара</label>
        <input
          id="catalog-search"
          type="search"
          placeholder="Введите название"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>
      <div>
        <label htmlFor="category-filter">Категория</label>
        <select
          id="category-filter"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="all">Все категории</option>
          <option value="kitchen">Кухня</option>
          <option value="home">Дом</option>
          <option value="electronics">Электроника</option>
        </select>
      </div>
      <div>
        <label htmlFor="sort-select">Сортировка</label>
        <select
          id="sort-select"
          value={sortType}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <option value="default">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="title-asc">По названию А–Я</option>
        </select>
      </div>
    </section>
  );
}

export default CatalogControls;
