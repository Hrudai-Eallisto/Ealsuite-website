"""Arrow annotations for the three workflow demos, synced to the recordings.
Times are seconds in each segN.mp4 (from cursor tracking: design/erp-capture/capture/track.py);
x, y are the pointed-at spot in the recording's 1800x900 pixels.
Each step: (file, step title, [(t0, t1, x, y, label), ...], final (x, y, label) shown on the saved result).
"""

FILMS = {
    'q2c': {'dir': 'quote-to-cash', 'title': 'Quote to cash', 'claim': 'Quote to cheque, one connected record', 'steps': [
        ('seg1.mp4', 'Create the quote', [
            (7.5, 10.7, 500, 262, 'Pick the customer', 'type'),
            (32.0, 36.9, 600, 415, 'Add items from stock', 'type'),
            (53.4, 58.0, 831, 454, 'Quantities, prices and VAT', 'type')],
         (1650, 452, 'Saved: AED 23,982 incl. VAT')),
        ('seg2.mp4', 'Accept it, convert to a sales order', [
            (3.9, 6.8, 1393, 315, 'Mark as Accepted'),
            (14.8, 19.2, 1323, 225, 'Convert to sales order')],
         (1650, 452, 'Lines and prices carried over')),
        ('seg3.mp4', 'Deliver the goods', [
            (3.8, 5.4, 1321, 225, 'Convert to delivery note'),
            (13.9, 17.6, 1009, 265, 'Status: Delivered')],
         (1060, 778, 'Stock out of Al Quoz Main Store')),
        ('seg4.mp4', 'Invoice the delivery', [
            (3.8, 5.4, 1312, 195, 'Convert to invoice')],
         (1650, 452, 'Tax invoice with 5% VAT')),
        ('seg5.mp4', 'Take a post-dated cheque', [
            (3.9, 7.8, 1240, 193, 'Add a payment'),
            (14.5, 17.9, 982, 552, 'Pay by cheque'),
            (22.3, 24.9, 988, 650, 'Cheque dated 25 Dec')],
         (480, 702, 'Post-dated cheque, tracked to clearance')),
    ]},
    'p2p': {'dir': 'purchase-to-pay', 'title': 'Purchase to pay', 'claim': 'Order to payment, every step linked', 'steps': [
        ('seg6.mp4', 'Raise the purchase order', [
            (6.7, 10.2, 476, 265, 'Choose the supplier', 'type'),
            (24.5, 29.2, 600, 415, 'Add items to reorder', 'type'),
            (41.8, 46.4, 831, 444, 'Quantities at cost price', 'type'),
            (57.4, 59.2, 1404, 225, 'Mark as Accepted')],
         (300, 310, 'Order accepted')),
        ('seg7.mp4', 'Receive the goods', [
            (3.4, 5.2, 1231, 225, 'Convert to purchase receipt')],
         (1050, 696, 'Received into Al Quoz Main Store')),
        ('seg8.mp4', 'Book the supplier bill', [
            (3.4, 5.2, 1400, 195, 'Convert to purchase bill'),
            (12.6, 17.8, 505, 641, "Supplier's invoice number", 'type')],
         (1650, 482, 'Bill booked: AED 21,420')),
        ('seg9.mp4', 'Pay by bank transfer', [
            (3.4, 7.2, 1391, 195, 'Add a payment'),
            (7.7, 11.5, 982, 306, 'Pay from Emirates NBD'),
            (13.7, 18.2, 982, 551, 'Bank transfer')],
         (295, 310, 'Bill paid in full')),
    ]},
    'l2c': {'dir': 'lead-to-customer', 'title': 'Lead to customer', 'claim': 'From first meeting to customer', 'steps': [
        ('seg10.mp4', 'Capture the lead', [
            (6.8, 12.1, 761, 180, 'Name, company and role', 'type'),
            (12.5, 16.4, 755, 254, 'Stage: Opportunity'),
            (26.7, 30.5, 1515, 305, 'Source: Trade Show'),
            (42.8, 47.7, 761, 482, 'Notes from the meeting', 'type')],
         (450, 150, 'Lead saved')),
        ('seg11.mp4', 'Book a site visit', [
            (1.7, 4.6, 1702, 594, 'New appointment'),
            (7.0, 8.2, 936, 670, 'Site visit on 30 Nov')],
         (666, 684, 'Visit booked for 10:30')),
        ('seg12.mp4', 'Send the quote', [
            (2.2, 7.2, 1724, 594, 'New quote for the lead'),
            (7.7, 10.5, 760, 339, 'Status: Accepted'),
            (25.6, 30.5, 600, 415, 'Add products', 'type'),
            (43.5, 48.0, 831, 444, 'Quantities and VAT', 'type')],
         (1650, 422, 'Quote total: AED 51,660')),
        ('seg13.mp4', 'Win it, convert to a customer', [
            (2.1, 4.5, 1527, 147, 'Convert to customer'),
            (4.9, 9.5, 1038, 440, 'Carry over the last quote')],
         (848, 348, 'Now customer CUS-00241')),
    ]},
}
