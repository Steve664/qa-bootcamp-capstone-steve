# 1. Toolshop Product Discovery – Test Plan
1. Scope
- Search products by full and partial name.
- Filter products by category and price range.
- Sort products by name and price.
- Combine search, filters and sorting.
- Verify UI and API results are consistent.
- Check basic response times and result messages.
## 2. Exclusion
Login, registration, checkout, payments, extensive security testing and load testing.

## 4. Risks

| Risk | Likelihood | Impact | Priority |
|---|---|---|---|
| Incorrect search results | Medium | High | High |
| Incorrect price filtering | Medium | High | High |
| Incorrect sorting | Medium | High | High |
| Incorrect category filtering | Medium | High | High |
| Combined filters return incorrect results | Medium | High | High |
| UI and API results disagree | Medium | High | High |
| Short searches are rejected | High | Medium | High |
| Slow search and filtering | Medium | Medium | Medium |
| Filters reset unexpectedly | Medium | Medium | Medium |
| Unclear empty-results message | Low | Medium | Low |

## 5. Scenarios

| ID | Scenario and steps | Expected result | Expected result source | Type | Automate |
|---|---|---|---|---|---|
| TS-01 | Search for a valid product name, such as `pliers`. | Products whose names contain the term appear; unrelated products do not. | Product owner's answers | UI + API | Yes |
| TS-02 | Search using part of a product name that occurs in the middle of the name. | Products containing the term anywhere in the name appear. | Product owner's answers | UI + API | Yes |
| TS-03 | Search using uppercase and lowercase versions of the same term. | Both searches return equivalent matching products. | Product owner's answers | UI | Yes |
| TS-04 | Submit an empty search. | The full catalogue is shown. | Product owner's answers | UI | Yes |
| TS-05 | Search with spaces before and after a valid term. | Leading and trailing spaces are ignored and matching products appear. | Product owner's answers | UI | Yes |
| TS-06 | Search using special characters as plain text. | Characters are treated as text and the page does not break. | Product owner's answers | UI | Yes |
| TS-07 | Search for a term that matches no products. | A clear no-results message appears; the page is not blank. | Product owner's answers | UI | Yes |
| TS-08 | Select a category. | Only products in the selected category appear. | Brief | UI + API | Yes |
| TS-09 | Apply a minimum and maximum price range. | Only products within the selected range appear. | Brief | UI + API | Yes |
| TS-10 | Check products priced exactly at the minimum and maximum boundaries. | Products at both boundaries are included. | Product owner's answers | API | Yes |
| TS-11 | Combine a search term, category and price range. | Every result satisfies all three conditions. | Product owner's answers | UI + API | Yes |
| TS-12 | Sort products by name in ascending and descending directions. | All results are sorted in the selected name order. | Brief; all-results sorting: product owner's answers | UI + API | Yes |
| TS-13 | Sort products by price in ascending and descending directions. | All results are sorted in the selected price order, across all pages. | Brief; all-results sorting: product owner's answers | UI + API | Yes |
| TS-14 | Compare product names and prices returned by the API with those displayed by the UI for the same search. | The UI and API show consistent product information. | API documentation and product owner's answers | UI + API | Yes |
| TS-15 | Measure search and filter response time under normal conditions. | Results appear within about 2 seconds. | Product owner's answers | UI + API | Yes |
| TS-16 | Search with a reasonably long term. | The page remains usable and does not break. No maximum length is asserted because none is defined. | Assumption | UI | Manual |
| TS-17 | Observe the order of products with equal prices. | Overall price order remains correct; no specific order within equal-price groups is required. | Assumption | UI + API | Manual |
| TS-18 | Check the product discovery experience on mobile and with accessibility needs. | Not assessed in this cycle because release expectations are undecided. | Product owner: not decided | UI | No | 
### Test Status
| Test ID | Execution method | Status |
|---------|-----------------|--------|
| TS-01   | Automated        | Pass |
| TS-02   | Manual           | Pass |
| TS-03   | Manual           | Pass |
| TS-04   | Manual           | Pass |
| TS-05   | Manual           | Pass |
| TS-06   | Manual           | Pass |
| TS-07   | Manual           | Pass |
| TS-08   | Manual           | Fail |
| TS-09   | Automated        | Pass |
| TS-10   | Manual           | Pass |
| TS-11   | Manual           | Fail |
| TS-12   | Manual           | Pass with defect |
| TS-13   | Automated        | Pass, first-page scope |
| TS-14   | Manual           | Pass |
| TS-15   | Manual           | Pass – 173 ms recorded |
| TS-16   | Manual           | Pass |
| TS-17   | Manual           | Pass |
| TS-18   | Manual           | Partially assessed |
## 6. Test data and environment

### Test data

- Existing product names, including pliers and hammer.
- Full and partial search terms, with upper- and lowercase variations.
- Empty search, leading/trailing spaces and special-character search terms.
- A term that returns no products.
- Existing categories.
- Minimum and maximum price values, including products at the boundaries where available.
- A reasonably long search term.
- Current catalogue data retrieved during the test run.

### Environment

- Live Toolshop website: <https://practicesoftwaretesting.com>
- Toolshop API: <https://api.practicesoftwaretesting.com>
- Playwright with TypeScript for UI automation.
- TypeScript API tests.
- Browser developer tools for investigating failures.

## 7. Release criteria

| Recommendation | Criteria |
|---|---|
| **Ship** | All critical search, filtering and sorting tests pass. UI and API results agree. |
| **Ship with known risks** | Core functionality works, but minor or medium-impact defects remain, with the product owner's acceptance. |
| **Hold** | Critical functionality fails, incorrect products or prices are displayed, combined filters produce incorrect results, or serious defects remain unresolved. |

