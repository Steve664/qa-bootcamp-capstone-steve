
## Defect 1: Category filter causes product list to disappear

- **Where:** Toolshop homepage – category filter.
- **Environment:** Firefox; 10 December 2026; https://practicesoftwaretesting.com/
- **Steps to repeat:**
  1. Open the Toolshop homepage.
  2. Navigate to the category filters.
  3. Select a category.
  4. Observe the product list.
- **Expected:** Only products belonging to the selected category should appear (source: project brief).
- **Actual:** The product list disappears and no matching products are returned.
- **Evidence:** ![alt text](image-2.png)
- **Severity:** Medium – users cannot browse products by category, affecting a core product discovery feature.

---

## Defect 2: Selecting a category removes the active search

- **Where:** Toolshop homepage – combined search and category filtering.
- **Environment:** Firefox; 10 December 2026; https://practicesoftwaretesting.com/
- **Steps to repeat:**
  1. Open the Toolshop homepage.
  2. Search for a product, such as `pliers`.
  3. Select the Pliers category.
  4. Observe the search and product results.
- **Expected:** The category filter should work together with the active search. Only products satisfying both conditions should appear (source: product owner's answers).
- **Actual:** Selecting the category removes the active search, and the product list disappears.
- **Evidence:**  ![alt text](image-1.png)
- **Severity:** Medium – users cannot reliably combine search and category filters to narrow product results.

---

## Defect 3: Sorting does not reapply after a new search

- **Where:** Toolshop homepage – product sorting.
- **Environment:** Firefox; 10 December 2026; https://practicesoftwaretesting.com/
- **Steps to repeat:**
  1. Open the Toolshop homepage.
  2. Select a sorting option, such as Price (Low–High) or Name (A–Z).
  3. Confirm that the products are sorted correctly.
  4. Perform a new product search.
  5. Observe the product order and sorting dropdown.
  6. Try selecting the same sorting option again.
- **Expected:** Search results should retain the selected sorting order, or the sorting control should reset to indicate that sorting is no longer active. Selecting a sorting option should apply it consistently (source: product owner's answers).
- **Actual:** After a new search, sorting is not reapplied, but the dropdown still displays the previous selection. Selecting the same option again does not trigger sorting. Switching to another option and then back applies it.
- **Evidence:**  ![alt text](image.png)
- **Severity:** Medium – users may believe products are sorted when they are not, potentially misleading product comparisons.
