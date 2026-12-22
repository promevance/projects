# REALIS EMO

A concept property intelligence and advisory brand for Madrid, and the market analysis it was built to carry. **Concept project, not client work and not a real firm.**

The analysis came first: 10,000 Idealista sale listings from Madrid in 2018, reduced to five underlying factors, cut into five market segments, and then modelled — for the segment where a price threshold actually means something — to decide from a flat's characteristics alone which price group it belongs in. The brand came out of the need to address that report to someone.

## What is here

| Folder | What it is |
|---|---|
| [`market-intelligence/`](market-intelligence/) | The analysis: three notebooks, the data, the figures and the 42-page report. |
| [`brand-and-business/`](brand-and-business/) | The identity the report is set in: guidelines and the logo pack. |

## The analysis

Three notebooks, run in order. Each writes the file the next one reads, so the chain is reproducible from the raw listings.

| Notebook | What it does |
|---|---|
| `Idealista_Factor_Analysis.ipynb` | Audit, cleaning, feature engineering, and factor analysis reducing 38 characteristics to five factors. |
| `Idealista_Segmentation.ipynb` | Redundancy checks, choosing the number of segments, and profiling the five that result. |
| `Idealista_Logit.ipynb` | Validation design, Lasso logistic regression, cutoff choice, and the pricing signals. |

### What it found

- **Five segments.** Low-cost flats in outer areas (34%, median €149k), small flats in the centre (21%, €250k), large homes in the centre (18%, €723k), flats in tall buildings (14%, €271k), modern complexes with pool and garden (13%, €376k). Latitude and longitude were not used to build them, yet they land as recognisable areas of the city.
- **A model that generalises.** Lasso logistic regression on small flats in the centre, kept 22 of 38 inputs. On 206 flats held back until the very end: 88% correct, 71 of the 73 flats asking €300k or more found, AUC 0.95.
- **What drives the price group.** Floor area dominates — one standard deviation, about 20 m², multiplies the odds by roughly 14. Then location, floor level, bathrooms, a lift and a terrace. Studios and flats needing renovation are less likely to reach €300k.
- **Pricing signals.** 32 listings ask under €300k while the model is at least 80% sure they have a €300k+ profile; 27 ask €300k or more with the profile of a cheaper flat.

### The limitation that matters

These are **asking prices set by sellers, not completed sale prices.** A model trained on asking prices learns how sellers price, not what buyers pay. Section 11 of the report sets out what that does and does not allow you to conclude.

## Reproducing it

```bash
pip install pandas numpy scikit-learn factor_analyzer matplotlib seaborn openpyxl
```

Open the notebooks in order from `market-intelligence/notebooks/`, with `market-intelligence/data/Idealista18_Madrid_10000.xlsx` as the starting point.

## Elsewhere

- Case studies: [the analysis](https://promevance.github.io/projects/madrid-housing-market-intelligence/) and [the brand](https://promevance.github.io/projects/realis-emo-brand-identity/)
- The brand on its own: [brand-and-business-lab/realis-emo](https://github.com/promevance/brand-and-business-lab/tree/main/realis-emo)

Evan Promise · [evanpromise.com](https://evanpromise.com)
