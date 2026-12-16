# Week 4: feature proposal, "Dukkan Trust Score"

*Written by the owner with help from an AI assistant. Sent to the tech team on 1 December.*

## The problem

Some customers who choose cash on delivery refuse the parcel at the door. Dukkan still pays the courier both ways.

| Numbers for September and October | |
| --- | --- |
| Cash-on-delivery orders | 1,840 |
| Refused at the door | 214 (12%) |
| Courier cost for each refused parcel | 6,000 IQD |
| Total cost of refused parcels | about 1.3 million IQD |

Refusals by governorate (share of cash orders refused):

| Governorate | Cash orders | Refused |
| --- | --- | --- |
| Erbil | 610 | 7% |
| Sulaymaniyah | 290 | 9% |
| Duhok | 180 | 10% |
| Baghdad | 420 | 14% |
| Basra | 190 | 19% |
| Anbar | 150 | 21% |

## The proposal

Every cash-on-delivery order gets a **Trust Score** from 0 to 100, calculated by an AI model.

- Score 40 or higher: the order goes ahead as normal.
- Score below 40: cash on delivery is switched off for that order. The customer sees the message "Cash on delivery is not available for this order. Please pay by card."

The model would be trained on the last two years of Dukkan orders (about 21,000 cash orders). The AI coding agent suggested these inputs:

- delivery governorate and district
- the customer's past refusals (if any)
- order value
- time of the order (orders between midnight and 6 a.m. are refused more often)
- phone network (Asiacell, Zain, Korek)
- whether the customer typed their name in Arabic script or Latin letters
- how many orders came from the same phone number in the last 30 days
- type of device (iPhone or Android, and the Android model)

## Things the owner also mentioned

- Many customers do not have a bank card. In Dukkan's data, 64% of customers outside the Kurdistan Region have never paid by card.
- The owner wants the Trust Score live before the year-end sale in the last week of December.
- Dukkan only sells and delivers inside Iraq.
- Customers are not told how the score is calculated. "If we explain it, people will cheat."

*All numbers are fictional and created for this course.*
