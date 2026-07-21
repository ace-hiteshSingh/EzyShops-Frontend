import "./SearchBar.css";

import { FaSearch } from "react-icons/fa";

function SearchBar({
  search,
  setSearch,
  sortBy,
  setSortBy,
}) {
  return (
    <section className="search-section">

      <div className="search-container">

        <div className="search-box">

          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search for products..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

        </div>

        <select
          value={sortBy}
          onChange={(event) =>
            setSortBy(event.target.value)
          }
        >

          <option value="">
            Sort By
          </option>

          <option value="priceLow">
            Price : Low to High
          </option>

          <option value="priceHigh">
            Price : High to Low
          </option>

          <option value="rating">
            Highest Rated
          </option>

          <option value="latest">
            Latest
          </option>

        </select>

      </div>

    </section>
  );
}

export default SearchBar;