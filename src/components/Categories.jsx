import { categories } from "../data/products";

function Categories({ selectedCategory, onSelectCategory }) {
  return (
    <div className="categories">
      <h2>Shop by Category</h2>
      <div className="category-buttons">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${
              selectedCategory === cat ? "active" : ""
            }`}
            onClick={() => onSelectCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Categories;
