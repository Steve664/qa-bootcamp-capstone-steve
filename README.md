
# QA Bootcamp Capstone – Toolshop Testing

## Project overview

This project tests the Toolshop application using Playwright, TypeScript and API requests.

## How to run the tests

Run these commands from the project root:

```bash
npm install
npx playwright install chromium
npx playwright test
```

To run an individual test:

```bash
npx playwright test tests/ui/
```

## Test coverage

### Automated scenarios

- **TS-01:** Search for a valid product name.
- **TS-09:** Apply a minimum and maximum price range.
- **TS-13:** Sort products by price.

### Manual scenarios

The following scenarios were executed manually:

TS-02, TS-03, TS-04, TS-05, TS-06, TS-07, TS-08, TS-10, TS-11, TS-12, TS-14, TS-15, TS-16, TS-17 and TS-18.

Manual results and observations are recorded in `docs/test-plan.md`.

## Known defects

1. **Category filtering:** Selecting a category causes the product list to disappear.
2. **Combined search and category filtering:** Selecting a category removes the active search.
3. **Sorting after a new search:** The selected sorting option remains visible, but sorting is not reapplied. Selecting another option and switching back applies it.

These are known application defects identified during testing. They should not be confused with test automation failures.

## Test limitations

- Only three scenarios were automated in this cycle.
- The remaining scenarios were tested manually.
- TS-18 accessibility expectations were not assessed because requirements were undecided.
- TS-13 automation checks the first page only; full cross-page sorting has not been established by that test.
