# Project billing and costs (fix for Received / Used tiles)

The seed never billed the 4 projects. A real supply-and-install job is billed per milestone at
contract value (= the project's Estimate, 1.2 × budget) and its installation cost is booked against
the project. Every document below must have the **Project** field set. Amounts are excl. VAT; VAT 5%.
Use a service item for the invoice lines (e.g. one of the 3 service items; description = milestone
title + "- progress billing"). Payment Terms Net 30. Payments by Bank Transfer into Emirates NBD -
Current A/C, allocated to the invoice.

| project | doc | date | amount excl. VAT | note |
|---|---|---|---|---|
| PRJ-00046 Urban Nest Interiors L.L.C. | invoice | 15/04/2026 | 45,600.00 | Electrical first fix |
| | invoice | 05/05/2026 | 31,200.00 | Lighting & second fix |
| | invoice | 15/05/2026 | 25,200.00 | Plumbing & sanitary |
| | payments | 15/05, 04/06, 14/06/2026 | each invoice in full | transfer |
| PRJ-00047 Brightpath International School L.L.C. | invoice | 15/07/2026 | 74,400.00 | Supply of split units |
| | invoice | 25/08/2026 | 33,600.00 | Installation & commissioning |
| | payments | 14/08, 24/09/2026 | each in full | transfer |
| PRJ-00048 Bayt Al Ward Villa Maintenance | invoice | 31/10/2026 | 40,800.00 | Bathrooms & tiling |
| | payment | 20/11/2026 | in full | transfer |
| PRJ-00049 Meraki Medical Clinics L.L.C. | invoice | 15/11/2026 | 54,000.00 | Distribution boards & cabling (unpaid, current) |

**Costs (Used):** for each milestone, book its expenditure as an Expense with the Project field set
(and milestone, if the form offers it), Category "Subcontract / Installation" (or the closest
existing expense category), Account Emirates NBD - Current A/C, Method Bank Transfer, Status
Cleared, not taxed, Payee = "Al Saqr Technical Services" (fictional MEP subcontractor), dated 5 days
before that milestone's invoice (for open milestones: 10/11/2026). Amounts:

| project | milestone | expenditure |
|---|---|---|
| PRJ-00046 | Electrical first fix | 34,701.40 |
| | Lighting & second fix | 24,490.65 |
| | Plumbing & sanitary | 18,493.09 |
| PRJ-00047 | Supply of split units | 61,564.55 |
| | Installation & commissioning | 32,074.58 |
| PRJ-00048 | Bathrooms & tiling | 23,277.42 |
| | Painting & waterproofing | 6,448.50 |
| PRJ-00049 | Distribution boards & cabling | 25,156.72 |
| | Lighting installation | 2,155.22 |

If the inline milestone Expenditure entries already feed "Used" once the project has documents,
skip creating expenses that would double it: check the tile after the first expense.
