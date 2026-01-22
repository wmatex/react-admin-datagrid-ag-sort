# Minimal reproduction: AG Grid sort reset ignores first click

This is a tiny React Admin app using `@react-admin/ra-datagrid-ag` that reproduces:
after a 3-click reset on one column, the first click on another column is ignored.

## Setup

1. Install deps

```
pnpm install
```

2. Run the app

```
pnpm dev
```

3. Open the app

```
http://localhost:5173
```

## Repro steps

1. Click the `Name` column header:
   - 1st click => ASC
   - 2nd click => DESC
   - 3rd click => reset (no sort applied)
2. Click the `Created At` column header once.
   - Expected: sort by `Created At` ASC
   - Actual: sort locally, but the dataProvider is not called and the url does not change
