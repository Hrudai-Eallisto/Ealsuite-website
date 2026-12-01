# Waha Crest: the UAE showcase company

Everything here is fictional, but written to read like a real business. The generator
(`../generate_uae.py`) builds every record from these choices, so change them here first.

> Before publishing anything, search the company and customer/supplier names once (Google + UAE
> trade-licence search). They were invented, but short Arabic/English name combinations can collide
> with real firms. Swap any that match.

## Who they are
**Waha Crest Building Materials Trading L.L.C.** (واحة كرست لتجارة مواد البناء ش.ذ.م.م)
A Dubai trader of building materials and MEP supplies, founded 2014, about 16 staff. Sells to
contractors, fit-out firms and facility-management companies across the UAE, plus a small
supply-and-install arm (AC replacement, MEP fit-out packages) run as projects. Exports occasionally to
Oman. This profile fits every module EalSuite has, and the HRMS lists in the workspace (construction
designations; India / Pakistan / Nepal nationalities).

| | |
|---|---|
| Address | Warehouse 14, Street 18, Al Quoz Industrial Area 3, Dubai, PO Box 128457, UAE |
| Emirate | Dubai (change from Sharjah: this is the default Place of Supply) |
| TRN | 100482735900003 (already saved; irreversible) |
| Phone | +971 4 338 6150 |
| Email / web | accounts@wahacrest.ae · www.wahacrest.ae (never send anything to these) |
| Branch name | Waha Crest - Dubai HO (rename BRNCH-0001) |
| Warehouses | **Al Quoz Main Store** (rename "Default", stays default) · **DIP Warehouse**, Dubai Investments Park 2 (rename "TEST Warehouse Jebel Ali") · **Sharjah Store**, Industrial Area 13 (new) |
| Banks | **Emirates NBD - Current A/C** (rename the TEST bank) · **Mashreq - Current A/C** (new) · Petty Cash |
| Financial year | Jan–Dec |
| Logo | to be designed (150×60 PNG) |

## Story the data tells
- **2026 year to date in detail** (Jan → 23 Nov 2026), every invoice, bill, payment and expense
  keyed in with its real date. 2025 is summarised as 12 monthly journals "migrated from the previous
  system", so the 3-year P&L chart isn't empty.
- Seasonality: slower Ramadan (mid-Feb → mid-Mar 2026) and summer (Jul–Aug), strong Q4.
- Contractors pay with **post-dated cheques** dated on the due date; FM firms pay by transfer. One
  cheque bounces in April and is replaced. PDCs dated after today stay outstanding.
- Receivables aging has a realistic tail: mostly current, a few 31–90 days, one disputed May invoice.
- Stock is replenished by POs when it drops below the reorder level; a handful of items end the period
  under their Stock Alert, so the alert widget has something to show.
- Rent paid by quarterly cheques, DEWA bills peak in summer, salaries go out by WPS transfer at month end.
- 28 leads across the year; 6 won (they become customers and buy afterwards), 7 lost, the rest open.
- 4 supply-and-install projects with milestone budgets vs spend; one runs over budget.
- 16 employees with visas, Emirates IDs and labour cards; two visas expire within 30 days of today.

## Document numbering
An established company doesn't start at INV-00001. After the TEST records are removed, set the next
numbers in Series Manager so the 2026 documents start mid-sequence (see `setup.json` → `series`).
