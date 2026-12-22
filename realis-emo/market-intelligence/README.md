# Madrid Housing Market Intelligence

Segmentation and price-group classification on 10,000 Idealista sale listings from Madrid, 2018, written up as a client report for [REALIS EMO](../brand-and-business/).

## Order of work

1. **`notebooks/Idealista_Factor_Analysis.ipynb`** — audits the data, cleans it, engineers features, and extracts five factors from 38 characteristics (48% of total variance; floor area explained at 91%, distance to centre 71%, building height 70%).
2. **`notebooks/Idealista_Segmentation.ipynb`** — K-means on the factor scores, choosing k from the elbow and silhouette, then profiling the five segments.
3. **`notebooks/Idealista_Logit.ipynb`** — picks the focus segment, splits into training, test and reserved samples, fits a Lasso logistic regression, chooses the cutoff on a cost logic, and compares the model's judgement with asking prices.

## Choices worth knowing about

- **Why small flats in the centre.** A price threshold only means something where prices straddle it. That segment has 2,052 listings and a middle half from €178k to €344k, so €300k splits it into two sizeable groups. Three quarters of large homes in the centre ask more than €510k, where the same threshold would be trivial.
- **Why Lasso.** With 38 inputs only some matter; the penalty sets the rest to exactly zero. The penalty strength was chosen as the smallest within one standard error of the best cross-validated AUC — the simpler of two near-equal models. C = 0.1, AUC 0.933 against a best of 0.938.
- **Why a 0.32 cutoff.** Under-pricing costs more than over-pricing. At the usual 0.5 the model misses 74 of 329 expensive test flats; at 0.32, 31.
- **Asking prices, not sale prices.** Stated throughout, and the first limitation in the report.

## Files

| | |
|---|---|
| `Madrid_Housing_Market_Intelligence.pdf` | The 42-page report |
| `notebooks/` | The three notebooks, in order |
| `data/` | The raw listings |
| `figures/` | Figures exported from the notebooks |
