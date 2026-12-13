# Original workbook construction

This document describes structures inspected in the supplied Excel workbook. It is not a claim that the private workbook has been refreshed or independently validated end to end.

## Seven worksheets

| Worksheet | Observed role |
|---|---|
| Panipro_Exports | Consolidated query output: 23 columns |
| Total_Par_Jour | Quantity sold grouped by date, shop, year and weekday |
| Sheet | Product reference and weight lookup: four columns |
| Feuil2 | Auxiliary detail/drill-through output |
| Feuil3 | Auxiliary detail/drill-through output |
| Contrôle | Comparison formulas and pivot reporting |
| Feuil1 | Auxiliary formula-based sheet; not reproduced in the demo |

The package contains three pivot-table definitions and 911 formula cells, including shared-formula cells. These are structural observations, not performance metrics or counts of distinct formulas.

## Daily input layout

The inspected exports use one worksheet, Feuil1. The first two columns carry shop grouping labels and product labels. The six reporting columns are delivered quantity, returned quantity, return percentage, revenue, missing revenue and missing-revenue percentage. Shop subtotal rows and product rows coexist.

The query propagates the shop label to following products and retains rows with a non-null product label. This avoids counting shop subtotal rows as products. The date is parsed from a filename shaped like `TOUT DD.MM.YYYY.xlsx`.

## Consolidated output

The original column order is:

```text
Name, Date, Shop, NomProduit, Livres, Retours,
TauxRetour_Recalc, PrixUnitaire, CA_Recalc, CA,
Manque_Recalc, Manque, CA_Net, CA_Net_Recalc,
Année, Mois, Numéro de mois, Jour, Nom du jour,
Poids_gr, Poids_Dechets_gr, Cout_Dechets_CHF, QteVendue
```

The weight lookup has `N° Référence`, `Nom produit sur étiquette`, `Désignation` and `Poids net de vente`. The query uses a left join from NomProduit to Désignation. In the inspected query, normalisation of the main product name occurs after this join; matching therefore depends on the incoming labels. The demo uses matching fictional labels and retains a missing weight as missing rather than substituting zero.

## Calculation rules

| Indicator | Rule |
|---|---|
| Quantity sold | Delivered − returned |
| Unit price | Revenue / delivered; null if delivered is missing or zero |
| Recalculated missing revenue | Returned × unit price |
| Net revenue | Revenue − missing revenue |
| Recalculated revenue | Delivered × unit price |
| Recalculated net revenue | Recalculated revenue − recalculated missing revenue |
| Return rate | Returned / delivered |
| Returned weight | Returned × product weight |
| Waste cost estimate | Returned weight × coefficient |

The demo uses an explicitly fictional coefficient of 0.0002 CHF/g. It does not disclose the operating coefficient.

## Control worksheet

The original comparison places one year's product pivot on the left and the other year's on the right. Product rows show delivered quantities, returns, revenue, missing revenue and net revenue. Adjacent formulas calculate return rates. GETPIVOTDATA formulas retrieve totals for the upper summary.

The upper summary compares 2025 and 2026, adds quantity sold, shows absolute changes and computes relative changes against the earlier year. The change in return rate is a percentage-point difference. The demo uses ratios of totals, not an average of product return percentages.

The original comparison has separate shop, day, month, year and weekday selections. For compact demonstration, the browser uses one synchronised shop/day/weekday selection and a fixed August date range. It does not reproduce Excel slicer connections.

## Daily and weekday aggregation

Total_Par_Jour groups by Date, Shop, Année and Nom du jour, summing QteVendue into TotalJour. It adds month/day fields and OrdreJour (Monday = 1 through Sunday = 7). The weekday reporting pivot takes the average of these daily totals. Averaging individual product rows would produce a different result.

## Boundaries of this reconstruction

The browser calculates synthetic data in JavaScript. It does not import workbooks, execute the recovered M queries, refresh pivot tables, evaluate GETPIVOTDATA, or run the original Excel Data Model. Auxiliary sheets are documented rather than rebuilt. Original import history, redundant transformation steps and engine-specific behaviour are not reproduced. A native Excel reconstruction would require separate refresh and compatibility checks.
