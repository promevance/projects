# apromée: restaurant data model (MySQL)

The operational database for the apromée fast-food chain, with branches in Spain, Portugal and the United Kingdom. It records every sale at the till, plus the menu, prices, staff, loyalty members and locations needed to run the business. The repository holds the ERD, the DDL, sample data, and the SQL that answers the business questions.

![Entity-relationship diagram](apromee_erd.png)

## Where this came from

This was the group assignment for the course *SQL Based Data Architectures II* in a master's programme in business analytics and data science. The brief: model a fast-food restaurant chain, load sample data and answer business questions with SQL. Group 4 had six members.

**My part:** the data model. That is the ERD in MySQL Workbench, the normalisation, the synchronisation with the database, the DDL script and the one-page model explanation. The sample data and the business-question queries were written by other members of the group, and the work is shared with them in that way.

I later built the brand and business case around the same chain: see [`../brand-and-business/`](../brand-and-business/).

## Files

| File | What it is |
|---|---|
| `apromee.mwb` | MySQL Workbench model (the ERD) |
| `apromee_erd.png`, `apromee_erd.pdf` | The entity-relationship diagram as a picture |
| `apromee_ddl.sql` | Table creation script (DDL) |
| `apromee_inserts.sql` | Sample data, January 2025 to 11 December 2026 |
| `apromee_sample_data.xlsx` | The sample data as a workbook, one sheet per table |
| `sample_business_questions.sql` | The business questions as runnable SQL |
| `Business_Questions_and_Results.pdf` | Each question with its SQL, the result and a short answer |
| `Data_Model_Explanation.pdf` | One-page explanation of the model and its business rules |

## The model

19 tables in seven areas, built around the ticket (one receipt):

| Area | Tables |
|---|---|
| Tickets | ticket, ticket_item, order_type |
| Menu | category, dish, dish_price |
| Payment | payment, payment_type |
| Location | restaurant, address, address_type, zipcode, country |
| Currency | currency, exchange_rate |
| Staff | staff, role |
| Customer (loyalty) | customer, gender |

Main design decisions:

- **Multi-country and multi-currency.** Prices and costs are set per country in its own currency. Group reporting converts to EUR with a monthly exchange rate.
- **Values frozen at the moment of sale.** Each line keeps the price and cost actually charged, and each ticket keeps its totals, VAT and loyalty discount as printed, so later price changes never rewrite history.
- **Loyalty programme.** Customers are anonymous unless they show a loyalty card, which gives 5% off before VAT. Members give a postcode, not a full address; birth date and gender are optional.
- **Split payments and tips.** A ticket can be paid in several parts. Tips sit on the payment and belong to the staff member who served the ticket. Only the last four card digits are stored.
- **Keys with business meaning.** ISO codes for countries and currencies; zip codes keyed together with their country, since they repeat across countries.

## Business questions

| # | Question | Answer from the sample data |
|---|---|---|
| 1a | Top 3 dishes for customers in general | Classic Burger Menu, French Fries, Cola |
| 1b | Top 3 dishes of one loyalty member | Crispy Chicken Menu, Chicken Nuggets, Chocolate Sundae |
| 2 | Revenue per card type vs cash | Cards 76.8% (Visa 41.2%), cash 23.2% |
| 3 | Average amount spent per purchase | €14.87 |
| 4 | Revenue and profit, last 12 months | €7,697.94 revenue, €5,595.98 gross profit |
| 5a | Staff member with the most tips in November 2026 | A cashier at Madrid Salamanca, €3.50 |
| 5b | Is the loyalty programme working? | 71.7% of members return within 90 days; members grew from 13% to about half of all purchases |

Questions 1 to 4 come from the course brief; question 5 is the group's own. Queries that look back from today use `CURRENT_DATE`. The results above were produced on 12 December 2026, the last date in the sample data, so running them on another day moves the 12-month and 90-day windows.

## How to run it

Requires MySQL 8.0 or later.

1. Run `apromee_ddl.sql`. It creates the `apromee` schema (written without the accent so it works in every tool) and its 19 tables.
2. Run `apromee_inserts.sql` to load the sample data.
3. Run any query in `sample_business_questions.sql`.

To browse or change the model, open `apromee.mwb` in MySQL Workbench.

## About the data

All data is fictional and generated for the assignment, and every e-mail address is a dummy. Ticket totals, VAT, discounts and payments are consistent on every ticket.

## Author

Evan Promise
