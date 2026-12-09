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
| TS-01 | Search for a valid product name. | Only matching products appear. | Brief | UI + API | Yes |
| TS-02 | Search using part of a product name. | Relevant partial matches appear. | Assumption | UI + API | Yes |
| TS-03 | Search using uppercase and lowercase letters. | Results are case-insensitive. | Assumption | UI | Yes |
| TS-04 | Search for a product that does not exist. | A clear no-results message appears. | Assumption | UI | Yes |
| TS-05 | Search using one-, two- and three-character terms. | Search accepts valid short terms. | Product owner / Assumption | UI | Yes |
| TS-06 | Select a category filter. | Only products in that category appear. | Brief | UI + API | Yes |
| TS-07 | Apply minimum and maximum price filters. | Only products within the price range appear. | Brief / Assumption | UI + API | Yes |
| TS-08 | Test products exactly at the minimum and maximum price boundaries. | Products at both boundaries are included. | Assumption | API | Yes |
| TS-09 | Sort products by name in both directions. | Products appear alphabetically in the selected direction. | Brief / Assumption | UI + API | Yes |
| TS-10 | Sort products by price in both directions. | Products appear in the correct price order. | Brief | UI + API | Yes |
| TS-11 | Combine search, category and price filters. | All displayed products satisfy every selected condition. | Assumption | UI + API | Yes |
| TS-12 | Compare product names and prices between UI and API. | Both return consistent product information. | API documentation / Assumption | UI + API | Yes |
| TS-13 | Apply filters and then change the sorting option. | Filters remain applied and results are correctly sorted. | Assumption | UI | Yes |
| TS-14 | Measure search and filter response times. | Results load within the agreed performance target. | Product owner | UI + API | Yes |


## 6. Test data and environment

### Test data

- Product names such as pliers and hammer.
- Partial and case-varied search terms.
- Invalid search terms.
- Existing product categories.
- Minimum and maximum price values.
- Products at different prices.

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

