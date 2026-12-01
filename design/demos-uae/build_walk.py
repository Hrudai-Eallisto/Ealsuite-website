"""Full EalSuite walkthrough (recorded live 26 Nov 2026 in the UAE demo workspace, one clip per chapter).
Times are seconds in each cN.mp4 (cursor tracked); x, y in the recording's 1800x900 pixels.
Kinds: default = a click, 'type' = typing, 'view' = point at something on screen for exactly [t0, t1].
Run from demos-uae:  python -I build_walk.py
"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build2

WALK = {'dir': 'full-walkthrough', 'title': 'A full walkthrough', 'claim': 'One system, from first customer to VAT return', 'steps': [
    ('c1.mp4', 'Start on the dashboard', [
        (2.2, 3.2, 433, 319, 'Switch the period'),
        (6.6, 9.6, 972, 514, 'Cash flow by day', 'view'),
        (10.8, 14.0, 823, 450, 'Profit, three years side by side', 'view'),
        (15.5, 18.6, 386, 360, 'What customers owe', 'view')],
     (300, 232, 'Live numbers, every module')),
    ('c2.mp4', 'Add a customer', [
        (2.4, 6.4, 1735, 94, 'Create a customer'),
        (6.9, 10.3, 760, 157, 'Company name', 'type'),
        (13.5, 16.6, 754, 304, 'Place of supply: Dubai'),
        (18.9, 21.5, 760, 353, 'TRN for VAT invoices', 'type'),
        (21.9, 24.9, 760, 402, 'Email and phone', 'type'),
        (28.1, 31.6, 1514, 255, 'Payment terms: Net 30'),
        (36.2, 40.0, 760, 364, 'Billing address', 'type')],
     (340, 291, 'Customer saved: CUS-00242')),
    ('c3.mp4', 'Add a product with stock', [
        (2.2, 6.6, 1735, 94, 'Create a product'),
        (7.1, 9.9, 507, 256, 'Product name', 'type'),
        (10.4, 13.6, 1007, 256, 'Sold in pieces'),
        (17.5, 19.2, 624, 770, 'Cost price: AED 42', 'view'),
        (19.3, 21.2, 1404, 418, 'Selling price: AED 68', 'view'),
        (22.0, 23.4, 1013, 438, 'Opening stock: 300', 'type'),
        (23.8, 25.9, 1520, 438, 'Al Quoz Main Store', 'view'),
        (27.6, 28.8, 1013, 512, 'Reorder alert at 50', 'type')],
     (300, 722, 'Saved with 300 in stock')),
    ('c4.mp4', 'Quote it, then invoice it', [
        (2.1, 6.5, 1735, 94, 'Create a quote'),
        (7.1, 10.7, 475, 264, 'The new customer', 'type'),
        (13.0, 16.3, 759, 338, 'What the quote is for', 'type'),
        (28.2, 31.1, 350, 452, 'Add products'),
        (31.8, 35.2, 904, 220, 'Search the catalogue', 'type'),
        (35.6, 36.7, 228, 414, 'The new LED panel'),
        (47.6, 54.6, 828, 332, 'Quantities, prices and VAT', 'type'),
        (56.0, 56.6, 1722, 869, 'Save the quote'),
        (66.4, 68.4, 1392, 314, 'Customer accepted'),
        (77.4, 79.3, 1322, 194, 'Convert to invoice'),
        (81.0, 85.0, 500, 799, 'Lines carried over', 'view')],
     (1650, 576, 'Tax invoice: AED 10,920 with VAT')),
    ('c5.mp4', 'Get paid', [
        (3.9, 7.8, 1240, 194, 'Add a payment'),
        (8.2, 12.3, 981, 306, 'Into Emirates NBD'),
        (14.6, 19.2, 981, 551, 'Electronic transfer'),
        (21.4, 24.8, 987, 602, 'Bank reference', 'type')],
     (330, 312, 'Invoice paid in full')),
    ('c6.mp4', 'Reorder from a supplier', [
        (2.1, 6.6, 1735, 94, 'Raise a purchase order'),
        (7.0, 10.7, 475, 264, 'Supplier: Gulf Volt', 'type'),
        (15.6, 19.0, 1008, 566, 'Payment terms: Net 45'),
        (21.2, 24.2, 350, 452, 'Add the LED panel'),
        (35.8, 40.4, 828, 332, 'Order 200 at cost', 'type')],
     (1650, 545, 'Purchase order: AED 8,820')),
    ('c7.mp4', 'Check stock by warehouse', [
        (3.1, 7.2, 1414, 406, '180 left after the sale', 'view'),
        (8.0, 11.5, 470, 400, 'Inventory value over the year', 'view')],
     (643, 404, 'Stock value by warehouse')),
    ('c8.mp4', 'VAT 201, ready to review', [
        (1.0, 5.0, 1697, 365, 'VAT by emirate, from your invoices', 'view'),
        (5.5, 8.0, 1671, 630, 'Recoverable input VAT', 'view')],
     (1710, 810, 'Output VAT for the quarter')),
    ('c9.mp4', 'Profit, balance sheet, done', [
        (0.5, 4.0, 1671, 771, 'Gross profit, year to date', 'view'),
        (9.0, 12.5, 1710, 627, 'Balance sheet as of today', 'view')],
     (308, 231, 'Back to the dashboard')),
]}

build2.build('walk', WALK)
