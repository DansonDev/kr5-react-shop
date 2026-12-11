import { Box, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material';

function CatalogControls({
  searchQuery,
  selectedCategory,
  sortType,
  onSearchChange,
  onCategoryChange,
  onSortChange
}) {
  return (
    <Box
      component="section"
      aria-label="Управление каталогом"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
        gap: 2,
        p: 2,
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        borderRadius: 1
      }}
    >
      <TextField
        id="catalog-search"
        label="Поиск товара"
        type="search"
        placeholder="Введите название"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
        fullWidth
      />
      <FormControl fullWidth>
        <InputLabel id="category-filter-label">Категория</InputLabel>
        <Select
          id="category-filter"
          label="Категория"
          labelId="category-filter-label"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <MenuItem value="all">Все категории</MenuItem>
          <MenuItem value="kitchen">Кухня</MenuItem>
          <MenuItem value="home">Дом</MenuItem>
          <MenuItem value="electronics">Электроника</MenuItem>
        </Select>
      </FormControl>
      <FormControl fullWidth>
        <InputLabel id="sort-select-label">Сортировка</InputLabel>
        <Select
          id="sort-select"
          label="Сортировка"
          labelId="sort-select-label"
          value={sortType}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <MenuItem value="default">По умолчанию</MenuItem>
          <MenuItem value="price-asc">Сначала дешевле</MenuItem>
          <MenuItem value="price-desc">Сначала дороже</MenuItem>
          <MenuItem value="title-asc">По названию А–Я</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}

export default CatalogControls;
