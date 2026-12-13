# Excel Returns Control

## Operational purpose and my role

**Making returns review and planning easier within the team’s existing tools.**

I built a workflow that consolidates daily exports and makes returns, sales and shop comparisons easier to review. Keeping Excel was an adoption decision: the improvement had to fit the people using it. The reported time saving covers the wider returns-management and automated order-planning workflow, not just the browser preview.

![Fictional Excel workflow demonstration](screenshots/english-overview.png)

## Live demonstration

[Open the interactive demo](https://seleneza.github.io/excel-returns-control/demo.html) · [All case studies](https://github.com/seleneza)

Runs with fictional data; no live accounts or operational systems are connected.

**Turning daily retail exports into a consistent returns review — within a tool the team already used.**

An operations case study built from a real Excel workbook. The original solution combines Power Query, a product-weight lookup, the Excel Data Model, pivot tables and comparison formulas. Excel was retained to fit the team's existing working habits and avoid a disruptive tool change.

[Explore the demo](demo.html) · [Workbook architecture](docs/WORKBOOK.md) · [Evidence and boundaries](docs/EVIDENCE.md)

> All demo records, shop labels, product labels, prices, weights and monetary values are fictional. The browser demo illustrates the inspected workbook's logic; it does not run Excel or Power Query. Use the live demo above, or download this repository and open `demo.html` locally.

## The operational problem

Daily exports contain shop-level grouping rows and product-level quantities and amounts. Comparing returns across shops, dates and years requires a consistent dataset, dependable calculations and a review interface colleagues can use.

## My contribution

I built the Excel workflow to consolidate daily exports, organise the product and shop data, calculate return and sales indicators, and support comparative review. I chose to retain Excel to accommodate the team's existing practices. This portfolio reconstruction uses the structure and calculations inspected in that workbook, with synthetic examples in place of business records.

## How the original workbook works

```mermaid
flowchart LR
    A[Daily Excel exports] --> B[Power Query folder import]
    B --> C[Dates, shops and product rows]
    C --> D[Panipro_Exports: 23 columns]
    W[Product-weight lookup] --> D
    D --> E[Excel Data Model]
    D --> F[Total_Par_Jour]
    E --> G[Two product pivot tables]
    F --> H[Average sales by weekday]
    G --> I[Control: yearly comparison]
    H --> I
```

1. Read daily workbooks and extract the date from each filename.
2. Carry the shop grouping label down to product rows; keep rows with a product value.
3. Separate product codes and names, clean CHF amounts and assign numeric types.
4. Calculate quantities sold, return rates, unit prices and net amounts.
5. Join product names to the weight lookup and calculate returned weight.
6. Aggregate quantities sold by date and shop; compare years using pivots and formulas.

## Interactive demonstration

- **Contrôle:** side-by-side 2025/2026 comparison, return ratios and changes.
- **Panipro_Exports:** the original 23-column structure populated with 504 synthetic records.
- **Total_Par_Jour:** 84 date/shop groups and weekday averages.
- **Sheet · Poids:** the four-column product lookup, including an intentionally missing weight.
- **Construction:** an explanation of the source logic and the reconstruction's limits.

The shop, day and weekday filters recalculate the comparison locally. No account, API, network request or paid AI service is required by the demo.

## Business value and limits

The workbook brings recurring information into a consistent review format while keeping the team's familiar interface. This case demonstrates workflow design, data preparation, spreadsheet reporting and adoption-aware implementation. **Reported business outcomes (from my CV):** product returns decreased from **28% to 21% across 10 boutiques**, while revenue grew **15%**, following the development of Excel/Power tracking and analysis tools. The return-rate change is **7 percentage points**, equivalent to a **25% relative reduction**. These are outcomes reported for the broader operational work; the fictional demo does not independently validate them or establish the standalone causal impact of this workbook. **Reported task-time improvement:** Reduced the time required for returns management and automated order planning to one quarter of the previous duration — a 75% reduction. Reported from my own operational use; not independently benchmarked by this fictional demo. This result covers the combined returns-management and order-planning workflow; the demo illustrates only the inspected workbook components. No monetary cost savings are quantified.

## Repository contents

| File | Purpose |
|---|---|
| `demo.html` | Self-contained browser demonstration with fictional data |
| `docs/WORKBOOK.md` | Source workbook architecture and calculation rules |
| `docs/EVIDENCE.md` | What was inspected, what is simulated and what is excluded |
| `tests/check-demo.cjs` | Offline calculation and filter checks |

Run checks with `node tests/check-demo.cjs` (Node.js built-in modules only).

Original workbooks, Power Query connection paths, Excel Data Model binaries, pivot caches and real exports are deliberately excluded.
