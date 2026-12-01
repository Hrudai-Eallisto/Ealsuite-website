"""Generate showcase seed data for the EalSuite UAE workspace (Waha Crest, see uae/COMPANY.md).

Deterministic: the same seed gives the same data. Run:  python -I generate_uae.py [--invoices-per-month 9]
Writes to ./uae/: setup.json, customers.csv, suppliers.csv, items.csv, leads.csv, employees.csv,
opening_balances.json, transactions.json (every document in entry order) and SUMMARY.md.
"""
import argparse, csv, json, random, datetime as dt
from collections import defaultdict
from pathlib import Path

OUT = Path(__file__).resolve().parent / "uae"
TODAY = dt.date(2026, 11, 23)
START = dt.date(2026, 1, 1)
VAT = 0.05
LINE_AED = 11000
STOCK_SCALE = 5

# ---------------------------------------------------------------- masters
# group, name, arabic, unit, cost, sell, supplier, opening qty, stock alert, warehouse
ITEMS = [
 ("Electrical","Schneider Electric Easy9 MCB 1P 16A C-Curve","قاطع دائرة شنايدر 1 قطب 16 أمبير","Pcs",14.50,21.00,"GV",400,120,"AQ"),
 ("Electrical","Schneider Electric Easy9 MCB 3P 32A","قاطع دائرة شنايدر 3 أقطاب 32 أمبير","Pcs",62.00,85.00,"GV",120,40,"AQ"),
 ("Electrical","Schneider Electric Easy9 RCCB 2P 40A 30mA","قاطع تيار متبقي شنايدر 40 أمبير","Pcs",78.00,110.00,"GV",90,30,"AQ"),
 ("Electrical","Schneider Electric Acti9 Distribution Board 12-Way","لوحة توزيع شنايدر 12 خط","Pcs",240.00,335.00,"GV",35,10,"AQ"),
 ("Electrical","Ducab 2.5 sq.mm Single Core PVC Cable (100 m)","كابل دوكاب 2.5 مم أحادي (100 م)","Roll",118.00,155.00,"GV",160,50,"DIP"),
 ("Electrical","Ducab 4 sq.mm Single Core PVC Cable (100 m)","كابل دوكاب 4 مم أحادي (100 م)","Roll",185.00,240.00,"GV",90,30,"DIP"),
 ("Electrical","Ducab 4C x 16 sq.mm XLPE/SWA Armoured Cable","كابل دوكاب مدرع 4×16 مم","Mtr",38.00,52.00,"GV",1500,400,"DIP"),
 ("Electrical","MK Electric 13A Twin Switched Socket","مقبس مزدوج إم كي 13 أمبير","Pcs",19.00,28.00,"GV",600,150,"AQ"),
 ("Electrical","MK Electric 1-Gang 2-Way Switch","مفتاح إم كي أحادي باتجاهين","Pcs",11.00,16.50,"GV",700,150,"AQ"),
 ("Electrical","Philips CoreLine LED Panel 60x60 36W","لوح إضاءة فيليبس 60×60 36 واط","Pcs",68.00,98.00,"GV",240,60,"AQ"),
 ("Electrical","Philips LED Downlight 12W","سبوت إضاءة فيليبس 12 واط","Pcs",24.00,36.00,"GV",500,120,"AQ"),
 ("Electrical","PVC Conduit 20mm x 3m Heavy Gauge","أنبوب كهرباء بي في سي 20 مم","Length",3.40,5.25,"GV",3000,800,"DIP"),
 ("Electrical","GI Cable Tray 300mm x 2.4m","حامل كابلات مجلفن 300 مم","Length",72.00,98.00,"GV",120,30,"DIP"),
 ("Plumbing","Grohe Eurosmart Basin Mixer","خلاط مغسلة جروهي يوروسمارت","Pcs",265.00,365.00,"SP",45,12,"AQ"),
 ("Plumbing","Grohe Rapid SL Concealed Cistern Frame","خزان مخفي جروهي رابيد","Pcs",520.00,690.00,"SP",30,8,"AQ"),
 ("Plumbing","RAK Ceramics Compact Wall-Hung WC","مرحاض معلق راك سيراميكس","Set",285.00,395.00,"SP",40,10,"DIP"),
 ("Plumbing","RAK Ceramics Washbasin 55cm with Pedestal","مغسلة راك سيراميكس 55 سم","Set",140.00,205.00,"SP",50,12,"DIP"),
 ("Plumbing","PPR Pipe PN20 25mm x 4m","أنبوب بي بي آر 25 مم","Length",9.50,14.00,"SP",900,250,"DIP"),
 ("Plumbing","PPR Pipe PN20 32mm x 4m","أنبوب بي بي آر 32 مم","Length",15.00,22.00,"SP",600,150,"DIP"),
 ("Plumbing","uPVC Drainage Pipe 110mm x 6m","أنبوب صرف يو بي في سي 110 مم","Length",38.00,54.00,"SP",220,60,"DIP"),
 ("Plumbing","Ariston Pro1 Eco Water Heater 80L","سخان مياه أريستون 80 لتر","Pcs",590.00,795.00,"SP",28,8,"AQ"),
 ("Plumbing","Pegler Gate Valve 1 inch Bronze","صمام بوابة برونز 1 إنش","Pcs",46.00,68.00,"SP",150,40,"AQ"),
 ("Plumbing","Floor Drain Stainless Steel 150mm","مصرف أرضي ستانلس ستيل 150 مم","Pcs",22.00,35.00,"SP",200,50,"AQ"),
 ("HVAC","Midea 2.0 Ton Split AC Unit","مكيف سبليت ميديا 2 طن","Set",1850.00,2450.00,"CF",24,6,"DIP"),
 ("HVAC","Gree 1.5 Ton Split AC Unit","مكيف سبليت جري 1.5 طن","Set",1480.00,1950.00,"CF",30,8,"DIP"),
 ("HVAC","Copper Pipe Coil 3/8 inch x 15m","لفة أنبوب نحاس 3/8 إنش","Roll",175.00,235.00,"CF",80,20,"DIP"),
 ("HVAC","Armaflex Insulation Tube 3/8 inch x 2m","عازل أرمافلكس 3/8 إنش","Length",7.50,11.00,"CF",900,200,"DIP"),
 ("HVAC","Galvanized Duct Sheet 0.6mm 4x8 ft","لوح مجاري هواء مجلفن 0.6 مم","Sheet",58.00,79.00,"CF",260,60,"DIP"),
 ("HVAC","Fresh Air Grille 600x600 Aluminium","فتحة هواء ألمنيوم 600×600","Pcs",85.00,125.00,"CF",90,25,"AQ"),
 ("HVAC","R410A Refrigerant 11.3kg Cylinder","غاز تبريد R410A أسطوانة 11.3 كجم","Cylinder",310.00,420.00,"CF",40,10,"DIP"),
 ("Paints","Jotun Fenomastic My Home Rich Matt White 18L","دهان جوتن فينوماستك أبيض مطفي 18 لتر","Drum",245.00,315.00,"BP",80,20,"AQ"),
 ("Paints","Jotun Jotashield Antifade Colours 18L","دهان خارجي جوتن جوتاشيلد 18 لتر","Drum",410.00,525.00,"BP",40,10,"AQ"),
 ("Paints","Jotun Interior Primer Sealer 18L","برايمر داخلي جوتن 18 لتر","Drum",160.00,210.00,"BP",60,15,"AQ"),
 ("Paints","National Paints Emulsion White 18L","دهان ناشيونال أبيض 18 لتر","Drum",118.00,155.00,"BP",90,25,"AQ"),
 ("Paints","Sikalastic-560 Roof Waterproofing 20kg","عازل أسطح سيكالاستك 560","Pail",385.00,499.00,"BP",35,10,"DIP"),
 ("Paints","Fosroc Nitobond SBR 20L","فوسروك نيتوبوند 20 لتر","Can",175.00,230.00,"BP",40,10,"DIP"),
 ("Paints","Paint Roller 9 inch with Frame","رول دهان 9 إنش مع مقبض","Pcs",8.00,13.00,"BP",300,80,"AQ"),
 ("Tools","Hilti HUS3-H 10x80 Screw Anchor (Box of 50)","براغي تثبيت هيلتي 10×80 (50 حبة)","Box",115.00,155.00,"FX",70,20,"AQ"),
 ("Tools","Hilti TE 30-A36 Cordless Rotary Hammer","مثقاب هيلتي لاسلكي TE 30","Pcs",2350.00,2950.00,"FX",6,2,"AQ"),
 ("Tools","Bosch GSB 18V-55 Cordless Drill","مثقاب بوش لاسلكي 18 فولت","Pcs",520.00,690.00,"FX",14,4,"AQ"),
 ("Tools","Makita 4 inch Angle Grinder 9553NB","صاروخ ماكيتا 4 إنش","Pcs",165.00,225.00,"FX",20,6,"AQ"),
 ("Tools","Expansion Anchor Bolt M12x100 (Box of 50)","مسامير تمدد M12×100 (50 حبة)","Box",48.00,70.00,"FX",90,25,"AQ"),
 ("Tools","Safety Helmet with Chin Strap EN397","خوذة سلامة EN397","Pcs",14.00,22.00,"FX",300,80,"AQ"),
 ("Tools","Hi-Vis Safety Vest Class 2","سترة عاكسة فئة 2","Pcs",6.00,11.00,"FX",400,100,"AQ"),
 ("Tools","Safety Shoes S3 Steel Toe","حذاء سلامة S3","Pair",68.00,95.00,"FX",120,30,"AQ"),
 ("Tiles","RAK Ceramics Porcelain Floor Tile 60x60 Beige","بلاط بورسلان راك 60×60 بيج","Sqm",28.00,42.00,"CT",2200,600,"DIP"),
 ("Tiles","RAK Ceramics Wall Tile 30x60 White Gloss","بلاط جدران راك 30×60 أبيض لامع","Sqm",24.00,36.00,"CT",1800,500,"DIP"),
 ("Tiles","Tile Adhesive C2TE 25kg","لاصق بلاط C2TE 25 كجم","Bag",21.00,30.00,"CT",500,150,"DIP"),
 ("Tiles","Gypsum Board 12.5mm 1200x2400","لوح جبس 12.5 مم","Sheet",22.00,31.00,"CT",700,200,"DIP"),
 ("Tiles","Metal Stud 70mm x 3m","قائم معدني 70 مم","Length",9.00,13.50,"CT",1200,300,"DIP"),
 ("Tiles","Ordinary Portland Cement 50kg","أسمنت بورتلاندي 50 كجم","Bag",15.50,19.50,"CT",800,250,"DIP"),
 ("Tiles","Weber Tile Grout 5kg","روبة بلاط ويبر 5 كجم","Bag",18.00,27.00,"CT",250,60,"AQ"),
]
SERVICES = [
 ("Services","MEP Installation Labour (per man-day)","أعمال تركيب كهروميكانيكية (يوم عمل)","Day",0,450.00),
 ("Services","AC Servicing & Maintenance Visit","زيارة صيانة مكيفات","Visit",0,180.00),
 ("Services","Site Delivery - Dubai & Sharjah","توصيل للموقع - دبي والشارقة","Trip",0,150.00),
]

SUPPLIERS = {  # key: name, company, emirate/country, tax type, terms, pays by
 "GV": ("Gulf Volt", "Gulf Volt Electrical Distribution L.L.C.", "Dubai", "Vat Registered", "Net 45", "cheque"),
 "SP": ("Sahel Pipe", "Sahel Pipe & Fittings Trading L.L.C.", "Sharjah", "Vat Registered", "Net 30", "transfer"),
 "CF": ("Coolfront HVAC", "Coolfront HVAC Supplies L.L.C.", "Dubai", "Vat Registered", "Net 60", "cheque"),
 "BP": ("Bluecoast Paints", "Bluecoast Paints Distribution L.L.C.", "Dubai", "Vat Registered", "Net 30", "transfer"),
 "FX": ("Fixline Tools", "Fixline Tools & Fasteners Trading L.L.C.", "Sharjah", "Vat Registered", "Net 30", "transfer"),
 "CT": ("Crestline Tiles", "Crestline Tiles & Building Materials L.L.C.", "Ras Al Khaimah", "Vat Registered", "Net 45", "cheque"),
 "SH": ("Swift Haul", "Swift Haul Transport L.L.C.", "Dubai", "Vat Registered", "Net 30", "transfer"),
 "ZH": ("Hengda Electrical", "Zhejiang Hengda Electrical Co., Ltd.", "China", "Non GCC", "Net 60", "transfer"),
}
SUP_ADDR = {
 "GV": ("Warehouse 7, Al Qusais Industrial Area 2", "Dubai"), "SP": ("Plot 22, Industrial Area 6", "Sharjah"),
 "CF": ("Shed 31, Ras Al Khor Industrial Area 2", "Dubai"), "BP": ("Office 304, Al Garhoud Business Centre", "Dubai"),
 "FX": ("Shop 12, Industrial Area 10", "Sharjah"), "CT": ("Al Jazeera Al Hamra Industrial Zone", "Ras Al Khaimah"),
 "SH": ("Yard 4, Al Quoz Industrial Area 4", "Dubai"), "ZH": ("No. 88 Wenzhou Avenue, Yueqing", "Zhejiang"),
}
# segment -> (groups bought, qty scale, size weight)
SEGMENTS = {
 "contractor": (["Electrical","Plumbing","Tiles","Tools","Paints"], 3.0),
 "mep": (["Electrical","Plumbing","HVAC","Tools"], 2.2),
 "fitout": (["Electrical","Tiles","Paints","Plumbing"], 1.6),
 "fm": (["Electrical","Plumbing","HVAC","Paints","Tools"], 0.35),
 "hvac": (["HVAC","Electrical"], 1.8),
 "small": (["Electrical","Plumbing","Paints","Tools"], 0.15),
}
# display name, company, segment, emirate, terms, pays by, weight, contact person, arabic company
CUSTOMERS = [
 ("Sandstone Interiors","Sandstone Interiors L.L.C.","fitout","Dubai","Net 30","transfer",6,"Rania Haddad","ساندستون للديكور الداخلي ش.ذ.م.م"),
 ("Al Fajer Bluewater","Al Fajer Bluewater Contracting L.L.C.","contractor","Abu Dhabi","Net 60","cheque",9,"Tariq Al Mansoori","الفجر بلووتر للمقاولات ش.ذ.م.م"),
 ("Orchid Line","Orchid Line Technical Services L.L.C.","fm","Dubai","Net 30","transfer",5,"Joseph Fernandes","أوركيد لاين للخدمات الفنية ش.ذ.م.م"),
 ("Qasr Al Nakhla","Qasr Al Nakhla Building Contracting L.L.C.","contractor","Sharjah","Net 45","cheque",8,"Khalid Al Suwaidi","قصر النخلة لمقاولات البناء ش.ذ.م.م"),
 ("Mirage Fitout","Mirage Fitout & Joinery L.L.C.","fitout","Dubai","Net 30","transfer",5,"Daniel Matthews","ميراج للتجهيزات والنجارة ش.ذ.م.م"),
 ("Hadeel FM","Hadeel Facilities Management L.L.C.","fm","Abu Dhabi","Net 30","transfer",5,"Sara Al Hammadi","هديل لإدارة المرافق ش.ذ.م.م"),
 ("Northgate MEP","Northgate MEP Contracting L.L.C.","mep","Dubai","Net 45","cheque",8,"Vinod Krishnan","نورثغيت للمقاولات الكهروميكانيكية ش.ذ.م.م"),
 ("Silver Palm Maintenance","Silver Palm Real Estate Maintenance L.L.C.","fm","Dubai","Net 15","transfer",4,"Ayesha Siddiqui","سيلفر بالم لصيانة العقارات ش.ذ.م.م"),
 ("Coral Reef Hospitality","Coral Reef Hospitality Services L.L.C.","fm","Ras Al Khaimah","Net 30","transfer",3,"Mark D'Souza","كورال ريف لخدمات الضيافة ش.ذ.م.م"),
 ("Ajman Horizon","Ajman Horizon Building Contracting L.L.C.","contractor","Ajman","Net 45","cheque",5,"Saeed Al Nuaimi","أفق عجمان لمقاولات البناء ش.ذ.م.م"),
 ("Tamr Electromechanical","Tamr Electromechanical Works L.L.C.","mep","Sharjah","Net 30","cheque",5,"Hassan Raza","تمر للأعمال الكهروميكانيكية ش.ذ.م.م"),
 ("Kite Beach Fitout","Kite Beach Fitout Studio L.L.C.","fitout","Dubai","Net 30","transfer",3,"Laura Bennett","كايت بيتش للتجهيزات ش.ذ.م.م"),
 ("Falcon Ridge","Falcon Ridge Contracting Co. L.L.C.","contractor","Abu Dhabi","Net 60","cheque",7,"Omar Al Dhaheri","فالكون ريدج للمقاولات ش.ذ.م.م"),
 ("Lumen Grove FM","Lumen Grove Facility Services L.L.C.","fm","Dubai","Net 30","transfer",3,"Priyanka Shah","لومن جروف لخدمات المرافق ش.ذ.م.م"),
 ("Ras Al Khor Joinery","Ras Al Khor Joinery Works L.L.C.","fitout","Dubai","Net 30","transfer",2,"Ahmed Fawzi","رأس الخور لأعمال النجارة ش.ذ.م.م"),
 ("Seaview Contracting","Fujairah Seaview Contracting L.L.C.","contractor","Fujairah","Net 45","cheque",3,"Ali Al Yamahi","سي فيو الفجيرة للمقاولات ش.ذ.م.م"),
 ("Greenline Pools","Greenline Landscaping & Pools L.L.C.","small","Dubai","Net 30","transfer",2,"Nadia Karim","جرين لاين للحدائق والمسابح ش.ذ.م.م"),
 ("Pearl Coast AC","Pearl Coast Air Conditioning L.L.C.","hvac","Sharjah","Net 30","cheque",5,"Shahid Mehmood","بيرل كوست لأعمال التكييف ش.ذ.م.م"),
 ("Noor Al Madina","Noor Al Madina Technical Services L.L.C.","small","Ajman","Net 15","transfer",2,"Ibrahim Saleh","نور المدينة للخدمات الفنية ش.ذ.م.م"),
 ("Urban Nest Interiors","Urban Nest Interiors L.L.C.","fitout","Dubai","Net 30","transfer",3,"Chloe Martin","أوربان نست للديكور ش.ذ.م.م"),
 ("Brightpath School","Brightpath International School L.L.C.","fm","Dubai","Net 30","transfer",2,"Rebecca Lewis","مدرسة برايت باث الدولية ش.ذ.م.م"),
 ("Meraki Clinics","Meraki Medical Clinics L.L.C.","fm","Abu Dhabi","Net 45","transfer",2,"Dr. Hala Nasser","عيادات ميراكي الطبية ش.ذ.م.م"),
 ("Bayt Al Ward Maintenance","Bayt Al Ward Villa Maintenance","small","Dubai","Due on Receipt","cash",2,"Mohammed Rafiq","بيت الورد لصيانة الفلل"),
 ("Muscat Bay Supplies","Muscat Bay Building Supplies L.L.C.","contractor","Oman","Net 45","transfer",2,"Salim Al Balushi","خليج مسقط لمواد البناء ش.م.م"),
]
CUST_STREETS = {
 "Dubai": ["Office 1204, Bay Square Building 7, Business Bay", "Shed 9, Al Quoz Industrial Area 1", "Office 503, Al Barsha Business Centre, Al Barsha 1",
           "Unit 21, Dubai Investments Park 1", "Office 902, The Prism, Business Bay", "Warehouse 3, Al Qusais Industrial Area 4", "Office 210, Oud Metha Tower, Oud Metha"],
 "Abu Dhabi": ["Office 18, Mussafah Industrial M-26", "Floor 6, Al Khatem Tower, Al Maryah Island", "Villa 14, Khalifa City A", "Office 402, Al Muroor Road"],
 "Sharjah": ["Plot 41, Industrial Area 15", "Office 707, Al Taawun Street", "Warehouse 12, Industrial Area 5"],
 "Ajman": ["Shop 6, Al Jurf Industrial Area 2", "Office 301, Ajman Business Tower, Al Rashidiya"],
 "Ras Al Khaimah": ["Office 12, Al Nakheel Road", "Unit 5, Al Hamra Industrial Zone"],
 "Fujairah": ["Office 9, Hamad Bin Abdullah Road"],
 "Oman": ["Way 3709, Ghala Industrial Area"],
}
CITY = {"Oman": "Muscat"}
PROJECTS = [  # name, customer, start, due, milestones (title, budget, spend share of budget)
 ("AC Replacement - Brightpath International School", "Brightpath School", "2026-06-20", "2026-08-25",
  [("Supply of split units", 62000, 0.97), ("Installation & commissioning", 28000, 1.12)]),
 ("MEP Fit-out Supply - Urban Nest Office, Business Bay", "Urban Nest Interiors", "2026-03-02", "2026-05-15",
  [("Electrical first fix", 38000, 0.92), ("Lighting & second fix", 26000, 0.95), ("Plumbing & sanitary", 21000, 0.88)]),
 ("Villa Renovation Package - Jumeirah Park Villa 42", "Bayt Al Ward Maintenance", "2026-09-07", "2026-12-20",
  [("Bathrooms & tiling", 34000, 0.70), ("Painting & waterproofing", 18000, 0.35)]),
 ("Clinic Electrical Package - Meraki Khalifa City", "Meraki Clinics", "2026-10-05", "2027-01-15",
  [("Distribution boards & cabling", 45000, 0.55), ("Lighting installation", 22000, 0.10)]),
]
EMPLOYEES = [  # name, designation, job title (visa), dept, category, nationality, gender, joined, basic, allowances, hra, qual
 ("Anil Kumar Nair","Manager","Manager","Administration","A","India","Male","2014-06-01",14000,4000,6000,"MBA"),
 ("Shibu Varghese","Chief Accountant","Accountant","Finance","A","India","Male","2016-02-14",8500,2500,3500,"MCOM"),
 ("Priya Menon","Accountant","Assist Accountant","Finance","B","India","Female","2021-09-05",5000,1200,1800,"MCOM"),
 ("Imran Qureshi","Purchase Manager","Manager","Operations","A","Pakistan","Male","2017-11-20",9000,2500,3500,"MBA"),
 ("Faisal Rahman","Sales","Sales","Operations","B","India","Male","2019-04-08",5500,1500,2000,"BCA / MCA"),
 ("Usman Tariq","Sales","Sales","Operations","B","Pakistan","Male","2022-08-15",4800,1200,1800,"Diploma in Engineering"),
 ("Vishnu Prasad","Site Engineer","Civil Engineer","Technical","A","India","Male","2020-01-12",7500,2000,3000,"B.E. / B.Tech – Electrical"),
 ("Bilal Ahmed Khan","Store keeper","Supervisor","Operations","C1","Pakistan","Male","2018-05-02",3000,800,1000,"Diploma in Engineering"),
 ("Ram Bahadur Thapa","MEP Store Keeper","Supervisor","Operations","C1","Nepal","Male","2021-03-18",2400,600,800,"ITI / Trade Certificate"),
 ("Muhammad Asif","Electrician","Technician","Technical","C1","Pakistan","Male","2019-10-01",2200,600,700,"ITI / Trade Certificate"),
 ("Sunil Raj","Plumber","Technician","Technical","C1","India","Male","2020-07-22",2100,600,700,"ITI / Trade Certificate"),
 ("Suman Gurung","A/c Technician","Technician","Technical","C1","Nepal","Male","2022-02-10",2300,600,700,"ITI / Trade Certificate"),
 ("Bikash Shrestha","Helper","Operator","Technical","C2","Nepal","Male","2023-06-05",1300,300,400,"NA"),
 ("Arjun Tamang","Helper","Operator","Technical","C2","Nepal","Male","2024-01-15",1250,300,400,"NA"),
 ("Zahid Hussain","Driver","Operator","Operations","C2","Pakistan","Male","2018-09-09",1800,500,600,"NA"),
 ("Deepa Thomas","Receptionist","Administrator","Administration","B","India","Female","2023-10-02",3200,800,1000,"BCA / MCA"),
]
LEAD_SOURCES = ["Website","Website","Google AdWords","Google AdWords","Employee Referral","Partner","Trade Show","Facebook","Customer Event","Advertisement"]
LEAD_INDUSTRIES = ["Construction","Construction","Construction","Engineering","Hospitality","Healthcare","Education","Retail","Utilities","Transportation"]
LEADS = [  # contact, company, emirate, designation, segment
 ("Hamad Al Ketbi","Sky Crest Developments L.L.C.","Dubai","Procurement Manager","contractor"),
 ("Rohan Desai","Bluefin Fitout Solutions L.L.C.","Dubai","Project Director","fitout"),
 ("Fatima Al Zaabi","Dunes Edge Hotel Apartments","Dubai","Engineering Manager","fm"),
 ("Kevin Rodrigues","Atlas Peak MEP Services L.L.C.","Sharjah","Operations Manager","mep"),
 ("Mariam Yousef","Qurtuba Medical Centre","Abu Dhabi","Facilities Lead","fm"),
 ("Sanjay Iyer","Ironwood Contracting L.L.C.","Abu Dhabi","Purchase Officer","contractor"),
 ("Ali Hassan Mirza","Arrow Cool Air Conditioning L.L.C.","Ajman","Owner","hvac"),
 ("Grace Okafor","Palmview Community Management","Dubai","Community Manager","fm"),
 ("Waleed Saeed","Al Reef Gardens Contracting L.L.C.","Ras Al Khaimah","General Manager","contractor"),
 ("Neha Kapoor","Studio Linea Interiors L.L.C.","Dubai","Design Manager","fitout"),
 ("Yousuf Al Hosani","Harbour Point Retail Fitouts L.L.C.","Sharjah","Projects Manager","fitout"),
 ("Thomas George","Crescent Wave Electromechanical L.L.C.","Dubai","Estimation Engineer","mep"),
 ("Amna Al Shamsi","Little Oaks Nursery","Dubai","Administrator","small"),
 ("Prakash Menon","Summit Line Building Contracting L.L.C.","Sharjah","Procurement Manager","contractor"),
 ("Rashid Al Kaabi","Oasis Trail Facilities L.L.C.","Abu Dhabi","Contracts Manager","fm"),
 ("Emily Carter","Driftwood Cafe Group","Dubai","Operations Director","small"),
 ("Javed Akhtar","Stonebridge MEP Contracting L.L.C.","Ajman","Managing Partner","mep"),
 ("Layla Abboud","Cedar Point Interiors L.L.C.","Dubai","Senior Designer","fitout"),
 ("Naveen Reddy","Granite Gate Contracting L.L.C.","Dubai","Purchase Manager","contractor"),
 ("Huda Al Marri","Al Marri Residential Towers","Dubai","Building Manager","fm"),
 ("Paolo Bianchi","Vela Hospitality Fitouts L.L.C.","Dubai","Project Manager","fitout"),
 ("Abdulla Al Neyadi","Liwa Sands Contracting L.L.C.","Abu Dhabi","Site Manager","contractor"),
 ("Shreya Nair","Bright Smile Dental Clinics","Sharjah","Practice Manager","small"),
 ("Kamal Haidar","Northwind HVAC Contracting L.L.C.","Dubai","Technical Manager","hvac"),
 ("Omar Farooq","Amberline Logistics Warehousing","Dubai","Facilities Supervisor","fm"),
 ("Sophie Turner","Coastline Villas Owners Association","Dubai","Association Manager","fm"),
 ("Vikram Chauhan","Redstone MEP Works L.L.C.","Sharjah","Procurement Engineer","mep"),
 ("Majid Al Falasi","Al Falasi Property Investments","Dubai","Asset Manager","fm"),
]
# lead outcome: index -> "won" | "lost" | stage name (open)
LEAD_OUTCOME = {0:"won",1:"won",3:"won",9:"won",11:"won",16:"won",
                2:"lost",5:"lost",8:"lost",12:"lost",15:"lost",20:"lost",23:"lost"}
OPEN_STAGES = ["Lead","Opportunity","Demo","Quote"]

MONTH_FACTOR = {1:1.0,2:0.85,3:0.8,4:1.05,5:1.1,6:0.95,7:0.75,8:0.7,9:1.0,10:1.15,11:1.2}

# ---------------------------------------------------------------- helpers
R = random.Random(20261123)
def money(x): return round(x + 1e-9, 2)
def iso(d): return d.isoformat()
def ui(d): return d.strftime("%d/%m/%Y")
def workday(d):
    while d.weekday() == 6: d += dt.timedelta(days=1)  # trading firm works Mon-Sat
    return d
def rand_day(y, m, lo=1, hi=None):
    last = (dt.date(y, m % 12 + 1, 1) - dt.timedelta(days=1)).day if m < 12 else 31
    hi = min(hi or last, last)
    lo = min(lo, hi)
    d = workday(dt.date(y, m, R.randint(lo, hi)))
    return d if d.month == m else workday(dt.date(y, m, lo))
def trn(): return "100" + "".join(str(R.randint(0, 9)) for _ in range(7)) + "00003"
def mobile(): return f"+971 {R.choice(['50','52','55','56','58'])} {R.randint(200,999)} {R.randint(1000,9999)}"
def landline(em):
    code = {"Dubai":"4","Abu Dhabi":"2","Sharjah":"6","Ajman":"6","Ras Al Khaimah":"7","Fujairah":"9"}.get(em, "4")
    return f"+971 {code} {R.randint(200,899)} {R.randint(1000,9999)}"
def slug(company):
    w = [x for x in company.replace("&"," ").replace(",","").replace(".","").split() if x.upper() not in ("LLC","L.L.C.","CO","LTD","LLC")]
    return "".join(w[:2]).lower().replace("'", "")
def terms_days(t): return 0 if t == "Due on Receipt" else int(t.split()[1])

# ---------------------------------------------------------------- build masters
def build_masters():
    items = []
    for i, (g, n, ar, u, c, s, sup, oq, alert, wh) in enumerate(ITEMS, 1):
        items.append(dict(code=f"WC-{i:04d}", group=g, name=n, arabic=ar, unit=u, cost=c, sell=s, supplier=sup,
                          opening_qty=oq * STOCK_SCALE, stock_alert=alert * STOCK_SCALE, warehouse=wh, type="Product"))
    for j, (g, n, ar, u, c, s) in enumerate(SERVICES, len(ITEMS) + 1):
        items.append(dict(code=f"WC-{j:04d}", group=g, name=n, arabic=ar, unit=u, cost=c, sell=s, supplier=None,
                          opening_qty=0, stock_alert=0, warehouse=None, type="Service"))
    customers = []
    for i, (disp, comp, seg, em, terms, pays, w, person, ar) in enumerate(CUSTOMERS, 1):
        gcc = em == "Oman"
        customers.append(dict(key=disp, display=f"{person}", company=comp, segment=seg, emirate=em, terms=terms,
            pays=pays, weight=w, contact=person, arabic=ar,
            tax_type="GCC Vat Registered" if gcc else "Vat Registered",
            place_of_supply="Oman" if gcc else em,
            trn=("OM" + "".join(str(R.randint(0,9)) for _ in range(10))) if gcc else trn(),
            email=f"accounts@{slug(comp)}.{'om' if gcc else 'ae'}", phone=landline(em), mobile=mobile(),
            address=R.choice(CUST_STREETS[em]), city=CITY.get(em, em), country="Oman" if gcc else "United Arab Emirates",
            since=None))
    suppliers = []
    for k, (disp, comp, em, tt, terms, pays) in SUPPLIERS.items():
        addr, city = SUP_ADDR[k]
        suppliers.append(dict(key=k, display=disp, company=comp, source_of_supply=em if tt != "Non GCC" else "",
            tax_type=tt, trn=trn() if tt != "Non GCC" else "", terms=terms, pays=pays,
            email=f"sales@{slug(comp)}.{'cn' if k=='ZH' else 'ae'}", phone=landline(em) if k != "ZH" else "+86 577 6218 4410",
            address=addr, city=city, country="China" if k == "ZH" else "United Arab Emirates"))
    return items, customers, suppliers

# ---------------------------------------------------------------- simulation
def simulate(items, customers, suppliers, inv_per_month):
    tx = []          # every document, later sorted
    seq = [0]
    def add(kind, date, **f):
        seq[0] += 1
        d = dict(id=f"{kind}-{seq[0]:04d}", kind=kind, date=iso(date), **f); tx.append(d); return d
    itm = {i["name"]: i for i in items}
    stock = {i["name"]: i["opening_qty"] for i in items if i["type"] == "Product"}
    sold = defaultdict(list)
    def target(i, d):
        recent = sum(q for (sd, q) in sold[i["name"]] if (d - sd).days <= 30)
        return max(i["opening_qty"], round(recent * 1.6))
    by_group = defaultdict(list)
    for i in items:
        if i["type"] == "Product": by_group[i["group"]].append(i)
    cust = {c["key"]: c for c in customers}
    bank = {"Emirates NBD - Current A/C": 0.0, "Mashreq - Current A/C": 0.0, "Petty Cash": 0.0}
    open_ar = []      # invoices awaiting payment
    open_ap = []
    proj_cust = {p[1]: p for p in PROJECTS}

    def make_lines(c, scale=1.0, project=False):
        groups, qscale = SEGMENTS[c["segment"]]
        n = R.randint(2, 6) if not project else R.randint(4, 7)
        picks = []
        for _ in range(n):
            g = R.choice(groups); it = R.choice(by_group[g])
            if it["name"] in [p["item"] for p in picks]: continue
            base = max(1, LINE_AED / it["sell"])         # target line value before segment scaling
            q = max(1, round(base * qscale * scale * R.uniform(0.4, 1.6)))
            if it["sell"] > 1000: q = max(1, min(q, R.randint(2, 14) if c["segment"] in ("contractor","mep","hvac") else R.randint(1, 4)))
            if it["unit"] in ("Mtr","Length","Sqm","Pcs","Bag","Sheet") and q > 20: q = round(q, -1)
            disc = 5 if c["segment"] == "contractor" and R.random() < 0.6 else (3 if R.random() < 0.15 else 0)
            picks.append(dict(item=it["name"], qty=q, price=it["sell"], discount_pct=disc,
                              tax="Zero Rate" if c["emirate"] == "Oman" else "VAT"))
        return picks
    def totals(lines, zero=False):
        sub = sum(money(l["qty"] * l["price"] * (1 - l.get("discount_pct", 0) / 100)) for l in lines)
        vat = 0 if zero else money(sub * VAT)
        return money(sub), money(vat), money(sub + vat)

    # ---- monthly loop
    month_dates = [(2026, m) for m in range(1, 12)]
    sales_by_month = defaultdict(float)
    for (y, m) in month_dates:
        last_day = TODAY.day if m == 11 else None
        n_inv = max(3, round(inv_per_month * MONTH_FACTOR[m] * R.uniform(0.9, 1.1)))
        weights = [c["weight"] if (c["since"] is None or c["since"] <= dt.date(y, m, 28)) else 0 for c in customers]
        for _ in range(n_inv):
            c = R.choices(customers, weights=weights)[0]
            d = rand_day(y, m, hi=last_day)
            lines = make_lines(c)
            if R.random() < 0.25:  # delivery charge
                extra = [dict(category="Freight Charges Income", amount=150.0 if c["emirate"] in ("Dubai","Sharjah","Ajman") else 350.0)]
            else: extra = []
            zero = c["emirate"] == "Oman"
            sub, vat, tot = totals(lines, zero)
            ex = sum(e["amount"] for e in extra); vat_ex = 0 if zero else money(ex * VAT)
            tot = money(tot + ex + vat_ex)
            chain = "quote_so_dn" if c["segment"] in ("contractor", "mep") and R.random() < 0.45 else ("dn" if R.random() < 0.5 else "direct")
            project = None
            if c["key"] in proj_cust:
                p = proj_cust[c["key"]]; ps, pe = dt.date.fromisoformat(p[2]), dt.date.fromisoformat(p[3])
                if ps <= d <= pe + dt.timedelta(days=20): project = p[0]
            sp = R.choice(["Faisal Rahman", "Usman Tariq"]) if c["segment"] != "fm" or R.random() < 0.5 else "Anil Kumar Nair"
            pre = []
            if chain == "quote_so_dn":
                qd = workday(d - dt.timedelta(days=R.randint(8, 20)))
                q = add("quote", qd, customer=c["key"], lines=lines, status_after="Accepted", expiry=iso(qd + dt.timedelta(days=30)),
                        sales_person=sp, project=project, title=f"Supply of {lines[0]['item'].split(' ')[0]} materials")
                so = add("sales_order", workday(qd + dt.timedelta(days=R.randint(2, 6))), convert_from=q["id"], customer=c["key"],
                         shipment_date=iso(d), sales_person=sp, project=project)
                dn = add("delivery_note", d, convert_from=so["id"], customer=c["key"], status="Delivered", challan_type="Others")
                pre = [q["id"], so["id"], dn["id"]]
            elif chain == "dn":
                dn = add("delivery_note", d, customer=c["key"], lines=lines, status="Delivered", challan_type="Others",
                         sales_person=sp, project=project)
                pre = [dn["id"]]
            for l in lines:
                stock[l["item"]] -= l["qty"]; sold[l["item"]].append((d, l["qty"]))
            inv = add("invoice", d, convert_from=pre[-1] if pre else None, customer=c["key"], lines=lines if not pre else None,
                      extra_charges=extra, payment_terms=c["terms"], sales_person=sp, project=project,
                      reference=f"LPO-{R.randint(1000,9999)}" if c["segment"] in ("contractor","mep") else "",
                      subtotal=sub + ex, vat=money(vat + vat_ex), total=tot)
            inv["_due"] = d + dt.timedelta(days=terms_days(c["terms"]))
            open_ar.append(inv); sales_by_month[m] += sub + ex
        # retail walk-ins
        for _ in range(R.randint(2, 4)):
            d = rand_day(y, m, hi=last_day)
            name = R.choice(["Walk-in: Ravi (villa owner)", "Walk-in: Mr. Adel", "Walk-in: Joseph Electricals", "Walk-in: Karim Handyman Services",
                             "Walk-in: Mrs. Fernandes", "Walk-in: Al Wasl villa", "Walk-in: Saleem Technical"])
            it = R.sample([i for i in items if i["type"] == "Product" and i["sell"] < 400], 2)
            lines = [dict(item=i["name"], qty=R.randint(1, 8), price=i["sell"], discount_pct=0, tax="VAT") for i in it]
            for l in lines: stock[l["item"]] -= l["qty"]
            sub, vat, tot = totals(lines)
            add("retail_invoice", d, customer_name=name.replace("Walk-in: ", ""), phone=mobile(), lines=lines, total=tot,
                payment=dict(account="Petty Cash" if R.random() < 0.6 else "Emirates NBD - Current A/C",
                             method=R.choice(["Cash", "Credit Card", "Debit Card"])))
            bank["Petty Cash"] += tot
            sales_by_month[m] += sub

        # ---- replenishment: twice a month per supplier
        for half in (5, 19):
            pod = workday(dt.date(y, m, half))
            if pod > TODAY: continue
            for k, s in SUPPLIERS.items():
                if k in ("SH", "ZH"): continue
                need = [i for i in items if i["supplier"] == k and stock[i["name"]] < max(i["stock_alert"] * 1.8, target(i, pod) * 0.45)]
                if not need: continue
                lines = []
                for i in need:
                    tg = target(i, pod)
                    q = max(1, round((tg - stock[i["name"]]) / (5 if i["unit"] in ("Mtr","Length","Sqm","Pcs") else 1)) * (5 if i["unit"] in ("Mtr","Length","Sqm","Pcs") else 1))
                    lines.append(dict(item=i["name"], qty=q, price=i["cost"], tax="VAT"))
                po = add("purchase_order", pod, supplier=k, lines=lines, payment_terms=s[4])
                rd = workday(pod + dt.timedelta(days=R.randint(3, 10)))
                if rd > TODAY:
                    po["status_after"] = "Pending (not yet received)"; continue
                pr = add("purchase_receipt", rd, convert_from=po["id"], supplier=k, status="Received")
                for l in lines: stock[l["item"]] += l["qty"]
                sub, vat, tot = totals(lines)
                pb = add("purchase_bill", rd, convert_from=pr["id"], supplier=k,
                         bill_number=f"{s[0].split()[0][:3].upper()}-INV-{R.randint(10000, 99999)}", payment_terms=s[4],
                         subtotal=sub, vat=vat, total=tot)
                pb["_due"] = rd + dt.timedelta(days=terms_days(s[4])); open_ap.append(pb)
        # imported LED panels from China in Mar and Sep (reverse charge)
        if m in (3, 9):
            d = rand_day(y, m, 8, 15)
            lines = [dict(item="Philips LED Downlight 12W", qty=400, price=19.50, tax="VAT"),
                     dict(item="Philips CoreLine LED Panel 60x60 36W", qty=150, price=55.00, tax="VAT")]
            for l in lines: stock[l["item"]] += l["qty"]
            sub = money(sum(l["qty"] * l["price"] for l in lines))
            pb = add("purchase_bill", d, supplier="ZH", lines=lines, apply_reverse_charge=True,
                     bill_number=f"HD{y}{m:02d}{R.randint(100,999)}", payment_terms="Net 60", subtotal=sub, vat=0, total=sub,
                     note="Import, reverse charge VAT")
            pb["_due"] = d + dt.timedelta(days=60); open_ap.append(pb)
        # freight bill from Swift Haul monthly
        d = rand_day(y, m, 24, 28 if m != 11 else TODAY.day)
        amt = money(R.uniform(1800, 3600) * MONTH_FACTOR[m])
        pb = add("purchase_bill", d, supplier="SH", lines=[dict(account_line="Freight & Cartage", description=f"Container and site deliveries {d.strftime('%B %Y')}", amount=amt, tax="VAT")],
                 bill_number=f"SHT/{y}/{R.randint(1000,9999)}", payment_terms="Net 30", subtotal=amt, vat=money(amt*VAT), total=money(amt*1.05),
                 note="Service bill: put the amount on an expense-category line or extra charge 'Freight & Cartage'")
        pb["_due"] = d + dt.timedelta(days=30); open_ap.append(pb)

        # ---- monthly overheads
        salaries = sum(e[8] + e[9] + e[10] for e in EMPLOYEES)
        overheads = [
            (rand_day(y, m, 3, 8), "Electricity", "Dubai Electricity & Water Authority (DEWA)", money(R.uniform(3600, 4600) * (1.8 if m in (6,7,8,9) else 1.0)), True, "Electronic Transfer", f"DEWA bill - Al Quoz showroom & store, {dt.date(y,m,1).strftime('%B')}"),
            (rand_day(y, m, 3, 8), "Electricity", "Sharjah Electricity, Water & Gas Authority (SEWA)", money(R.uniform(850, 1100) * (1.6 if m in (6,7,8,9) else 1.0)), True, "Electronic Transfer", "SEWA bill - Sharjah store"),
            (rand_day(y, m, 9, 12), "Printing Expense", "du (Emirates Integrated Telecommunications)", money(R.uniform(1080, 1260)), True, "Electronic Transfer", "du business lines & internet"),
            (rand_day(y, m, 1, 26), "Fuel Expenses", "ENOC", money(R.uniform(2100, 3100)), True, "Credit Card", "Fuel - delivery trucks & pickups"),
            (rand_day(y, m, 1, 26), "Advertisement Expense", "Google Ads", money(R.choice([1500, 1500, 2000, 2500])), False, "Credit Card", "Google Ads - building materials campaign"),
            (rand_day(y, m, 1, 26), "Food & Beverages", "Union Coop", money(R.uniform(250, 520)), True, "Cash", "Pantry supplies"),
            (rand_day(y, m, 1, 26), "Stationary Expense", "Office stationery", money(R.uniform(180, 460)), True, "Cash", "Stationery & printer toner"),
            (rand_day(y, m, 25, 28), "Bank charges", "Emirates NBD", money(R.uniform(85, 240)), False, "Electronic Transfer", "Bank charges & cheque book fees"),
        ]
        if m in (1, 4, 7, 10):
            overheads.append((workday(dt.date(y, m, 2)), "Rent Expense", "Al Khaleej Crest Properties L.L.C.", 46500.0, True, "Cheque", "Quarterly rent - Al Quoz warehouse & showroom (PDC)"))
        if m in (1, 7):
            overheads.append((workday(dt.date(y, m, 5)), "Rent Expense", "Sharjah store landlord", 24000.0, True, "Cheque", "Half-yearly rent - Sharjah Industrial Area 13 store"))
        if m in (2, 5, 8, 11):
            overheads.append((rand_day(y, m, 10, 20 if m != 11 else TODAY.day), "Maintenance Expense", "Al Tayer Motors service centre", money(R.uniform(1200, 3800)), True, "Credit Card", "Vehicle service - delivery fleet"))
        if m in (1, 3, 6, 9, 10):
            overheads.append((rand_day(y, m, 5, 20), "Professional Charges", "Amer Centre / ICP", money(R.uniform(1800, 5200)), False, "Credit Card", "Visa renewals, Emirates ID & medical"))
        if m == 3:
            overheads.append((rand_day(y, m, 10, 20), "Audit Fees", "Kensington Rowe Chartered Accountants", 12000.0, True, "Electronic Transfer", "Statutory audit FY2025"))
        if m == 11:
            overheads.append((rand_day(y, m, 5, 15), "Advertisement Expense", "Big 5 Global exhibition", 18500.0, True, "Electronic Transfer", "Big 5 Global 2026 - stand rental"))
        sal_day = workday(dt.date(y, m, 27)) if m != 11 else None
        if sal_day and sal_day <= TODAY:
            overheads.append((sal_day, "Salary", "WPS salary transfer", float(salaries), False, "Electronic Transfer", f"WPS salary transfer - {dt.date(y,m,1).strftime('%B %Y')} ({len(EMPLOYEES)} staff)"))
        for (d, cat, payee, amt, taxed, method, narr) in overheads:
            if d > TODAY: continue
            acct = "Petty Cash" if method == "Cash" else ("Mashreq - Current A/C" if cat in ("Fuel Expenses","Advertisement Expense","Maintenance Expense","Professional Charges") else "Emirates NBD - Current A/C")
            e = add("expense", d, account=acct, category=cat, amount=amt, narration=narr, payee=payee, method=method,
                    taxed=taxed, tax="VAT" if taxed else None, tax_method="Tax Exclusive", source_of_supply="Sharjah" if "SEWA" in payee or "Sharjah" in payee else "Dubai")
            vat_amt = money(amt * VAT) if taxed else 0
            if method == "Cheque":
                e["cheque_number"] = f"{R.randint(100100, 100999)}"; e["cheque_date"] = iso(d)
            bank[acct] -= amt + vat_amt
        # petty cash: banked weekly (cash sales deposited) and topped up
        if bank["Petty Cash"] > 6000:
            amt = money(bank["Petty Cash"] - 3000)
            add("transfer", rand_day(y, m, 26, 28 if m != 11 else TODAY.day), from_account="Petty Cash", to_account="Emirates NBD - Current A/C",
                amount=amt, narration="Cash sales deposited to bank", method="Cash")
            bank["Petty Cash"] -= amt; bank["Emirates NBD - Current A/C"] += amt
        elif bank["Petty Cash"] < 1500:
            add("transfer", rand_day(y, m, 1, 5), from_account="Emirates NBD - Current A/C", to_account="Petty Cash", amount=3000.0,
                narration="Petty cash top-up", method="Cheque")
            bank["Petty Cash"] += 3000; bank["Emirates NBD - Current A/C"] -= 3000
        # warehouse transfers: bulky stock DIP -> Al Quoz / Sharjah
        d = rand_day(y, m, 2, 10)
        mv = R.sample([i for i in items if i["warehouse"] == "DIP"], 3)
        add("warehouse_transfer", d, warehouse_out="DIP Warehouse", warehouse_in=R.choice(["Al Quoz Main Store", "Sharjah Store"]),
            lines=[dict(item=i["name"], qty=max(2, round(i["stock_alert"] * R.uniform(0.2, 0.5)))) for i in mv],
            narration="Weekly replenishment of showroom / branch stock")

    # ---- payments for receivables
    disputed = None
    bounced_done = False
    for inv in sorted(open_ar, key=lambda x: x["date"]):
        c = cust[inv["customer"]]; d0 = dt.date.fromisoformat(inv["date"]); due = inv["_due"]
        if d0.month == 5 and disputed is None and c["segment"] == "contractor":
            disputed = inv; inv["note"] = "Disputed: customer claims short delivery, unpaid"; continue
        late = R.choices([0, 7, 20, 45, 75], weights=[55, 20, 13, 8, 4])[0]
        if c["pays"] == "cheque":
            handover = workday(d0 + dt.timedelta(days=R.randint(5, 14)))
            if handover > TODAY: continue
            cheque_date = due + dt.timedelta(days=late // 3)
            if cheque_date < d0: cheque_date = d0
            p = add("customer_payment", handover, customer=c["key"], account="Emirates NBD - Current A/C", amount=inv["total"],
                    method="Cheque", cheque_number=f"{R.randint(100000, 999999):06d}", cheque_date=iso(cheque_date),
                    allocate=[inv["id"]], narration=f"PDC received against {inv['id']}",
                    bank_of_cheque=R.choice(["Emirates NBD", "ADCB", "FAB", "Dubai Islamic Bank", "Mashreq", "RAKBANK", "CBD"]))
            if cheque_date <= TODAY - dt.timedelta(days=2):
                if not bounced_done and cheque_date.month == 4:
                    bounced_done = True
                    add("cheque_action", cheque_date + dt.timedelta(days=2), cheque_of=p["id"], action="Mark as Bounced",
                        note="Insufficient funds; customer replaced it by bank transfer")
                    rd = workday(cheque_date + dt.timedelta(days=9))
                    add("customer_payment", rd, customer=c["key"], account="Emirates NBD - Current A/C", amount=inv["total"],
                        method="Electronic Transfer", allocate=[inv["id"]], narration=f"Replacement of bounced cheque {p['cheque_number']}")
                    bank["Emirates NBD - Current A/C"] += inv["total"]
                else:
                    add("cheque_action", workday(cheque_date + dt.timedelta(days=1)), cheque_of=p["id"], action="Mark as Cleared",
                        clearing_date=iso(workday(cheque_date + dt.timedelta(days=1))))
                    bank["Emirates NBD - Current A/C"] += inv["total"]
        else:
            pd = workday(due + dt.timedelta(days=late))
            if c["pays"] == "cash": pd = d0
            if pd > TODAY: continue
            partial = R.random() < 0.08 and inv["total"] > 5000
            amt = money(inv["total"] * 0.5) if partial else inv["total"]
            acct = "Petty Cash" if c["pays"] == "cash" else R.choice(["Emirates NBD - Current A/C"] * 5 + ["Mashreq - Current A/C"])
            add("customer_payment", pd, customer=c["key"], account=acct, amount=amt,
                method="Cash" if c["pays"] == "cash" else "Electronic Transfer", allocate=[inv["id"]],
                narration=f"{'Part payment' if partial else 'Payment'} {inv['id']}" + (" (balance pending)" if partial else ""),
                reference=f"FT{R.randint(10**9, 10**10-1)}" if c["pays"] != "cash" else "")
            bank[acct] += amt

    # ---- payments for payables
    for pb in sorted(open_ap, key=lambda x: x["date"]):
        s = SUPPLIERS[pb["supplier"]]; due = pb["_due"]
        if s[5] == "cheque":
            issue = workday(dt.date.fromisoformat(pb["date"]) + dt.timedelta(days=R.randint(10, 25)))
            if issue > TODAY: continue
            p = add("supplier_payment", issue, supplier=pb["supplier"], account="Emirates NBD - Current A/C", amount=pb["total"],
                    method="Cheque", cheque_date=iso(due), allocate=[pb["id"]], narration=f"PDC issued against {pb['id']}")
            if due <= TODAY - dt.timedelta(days=2):
                add("cheque_action", workday(due + dt.timedelta(days=1)), cheque_of=p["id"], action="Mark as Cleared",
                    clearing_date=iso(workday(due + dt.timedelta(days=1))))
                bank["Emirates NBD - Current A/C"] -= pb["total"]
        else:
            pd = workday(due - dt.timedelta(days=R.randint(0, 5)))
            if pd > TODAY: continue
            add("supplier_payment", pd, supplier=pb["supplier"], account="Emirates NBD - Current A/C", amount=pb["total"],
                method="Electronic Transfer", allocate=[pb["id"]], narration=f"Payment {pb['id']}", reference=f"FT{R.randint(10**9, 10**10-1)}")
            bank["Emirates NBD - Current A/C"] -= pb["total"]

    # ---- quarterly VAT settlement (book entry for the payment; nothing is filed from EalSuite)
    def vat_in_range(a, b):
        out = sum(t.get("vat", 0) for t in tx if t["kind"] == "invoice" and a <= t["date"] <= b)
        out += sum(money(t["total"] - t["total"] / 1.05) for t in tx if t["kind"] == "retail_invoice" and a <= t["date"] <= b)
        inp = sum(t.get("vat", 0) for t in tx if t["kind"] == "purchase_bill" and a <= t["date"] <= b)
        inp += sum(money(t["amount"] * VAT) for t in tx if t["kind"] == "expense" and t.get("taxed") and a <= t["date"] <= b)
        return money(out), money(inp)
    for (a, b, pay) in (("2026-01-01", "2026-03-31", dt.date(2026, 4, 27)), ("2026-04-01", "2026-06-30", dt.date(2026, 7, 27)),
                        ("2026-07-01", "2026-09-30", dt.date(2026, 10, 27))):
        out, inp = vat_in_range(a, b)
        add("journal", workday(pay), narration=f"VAT payable for quarter {a[:7]} to {b[:7]} paid to FTA (bank transfer)",
            lines=[dict(account="Output Tax", debit=out), dict(account="Input Tax", credit=inp),
                   dict(account="Emirates NBD - Current A/C", credit=money(out - inp))])
        bank["Emirates NBD - Current A/C"] -= money(out - inp)

    # ---- returns, adjustments
    invs = [t for t in tx if t["kind"] == "invoice"]
    for inv in R.sample([i for i in invs if i["date"] < "2026-10-01"], 3):
        lines_src = inv.get("lines") or next(t for t in tx if t["id"] == (inv["convert_from"] if t["kind"] != "invoice" else None) or t["id"] == inv["convert_from"]).get("lines") or []
        if not lines_src:
            src = inv
            while src.get("convert_from"): src = next(t for t in tx if t["id"] == src["convert_from"])
            lines_src = src.get("lines", [])
        l = lines_src[0]
        add("credit_note", workday(dt.date.fromisoformat(inv["date"]) + dt.timedelta(days=R.randint(3, 12))), customer=inv["customer"],
            reference_invoice=inv["id"], lines=[dict(item=l["item"], qty=max(1, l["qty"] // 4), price=l["price"], tax=l["tax"])],
            title="Return of damaged / excess items")
    bills = [t for t in tx if t["kind"] == "purchase_bill" and t["supplier"] == "CF"]
    if bills:
        b = bills[len(bills) // 2]
        add("debit_note", workday(dt.date.fromisoformat(b["date"]) + dt.timedelta(days=6)), supplier="CF", reference_bill=b["id"],
            lines=[dict(item="Gree 1.5 Ton Split AC Unit", qty=2, price=1480.0, tax="VAT")], title="Faulty compressors returned to supplier")
        stock["Gree 1.5 Ton Split AC Unit"] -= 2
    add("inventory_adjustment", dt.date(2026, 6, 30), category="Maintenance Expense", narration="Half-year stock count variance - Al Quoz Main Store",
        lines=[dict(item="Philips LED Downlight 12W", adjustment=-6), dict(item="MK Electric 13A Twin Switched Socket", adjustment=-4),
               dict(item="Hi-Vis Safety Vest Class 2", adjustment=+10)])
    add("inventory_adjustment", dt.date(2026, 9, 14), category="Maintenance Expense", narration="Breakage in transit - gypsum boards",
        lines=[dict(item="Gypsum Board 12.5mm 1200x2400", adjustment=-18)])

    # ---- leads
    lead_rows = []
    for i, (person, comp, em, desig, seg) in enumerate(LEADS):
        created = rand_day(2026, min(11, 1 + i * 11 // len(LEADS)), hi=TODAY.day if (1 + i * 11 // len(LEADS)) >= 11 else None)
        out = LEAD_OUTCOME.get(i)
        stage = "Quote" if out in ("won", "lost") else OPEN_STAGES[i % 4]
        row = dict(key=f"L{i+1:02d}", name=person, company=comp, emirate=em, designation=desig, stage=stage,
                   status={"won": "Won", "lost": "Lost"}.get(out, "Open"), source=LEAD_SOURCES[i % len(LEAD_SOURCES)],
                   industry="Construction" if seg in ("contractor","mep","hvac","fitout") else LEAD_INDUSTRIES[i % len(LEAD_INDUSTRIES)],
                   email=f"{person.split()[0].lower()}@{slug(comp)}.ae", phone=mobile(), created=iso(created), segment=seg,
                   notes={"won":"Converted after site visit and revised quote", "lost": R.choice(["Lost on price to a Deira trader","Project put on hold by client","Chose existing supplier"])}.get(out, R.choice(["Requested catalogue and price list","Follow up after site visit","Waiting for BOQ from consultant","Interested in AC supply for Q1"])))
        lead_rows.append(row)
        add("lead", created, lead=row["key"])
        if stage in ("Demo", "Quote") or out:
            ad = workday(created + dt.timedelta(days=R.randint(2, 9)))
            if ad <= TODAY + dt.timedelta(days=10):
                add("appointment", min(ad, TODAY + dt.timedelta(days=7)), lead=row["key"], time=R.choice(["10:00","11:30","14:00","15:30"]),
                    status="Completed" if ad <= TODAY else "Scheduled", feedback="Met at site, shared product samples" if ad <= TODAY else "")
        if stage == "Quote":
            qd = workday(created + dt.timedelta(days=R.randint(8, 16)))
            if qd > TODAY: qd = TODAY
            groups, _ = SEGMENTS[seg]
            its = R.sample([x for x in items if x["type"] == "Product" and x["group"] in groups], 4)
            lq = add("lead_quote", qd, lead=row["key"], lines=[dict(item=x["name"], qty=R.randint(5, 60) if x["sell"] < 300 else R.randint(2, 8), price=x["sell"], tax="VAT") for x in its],
                     status_after={"won": "Accepted", "lost": "Lost"}.get(out, "Delivered"))
            if out == "won":
                cd = workday(qd + dt.timedelta(days=R.randint(3, 10)))
                if cd <= TODAY:
                    add("lead_convert", cd, lead=row["key"], quote_conversion="Last Revised Quote",
                        note="Creates the customer + an accepted sales quote; then fill in customer TRN, Place of Supply, terms (see leads.csv)")
                    row["converted_on"] = iso(cd)
            elif out == "lost":
                add("lead_update", workday(qd + dt.timedelta(days=R.randint(10, 25))), lead=row["key"], status="Lost")

    # ---- projects
    proj_rows = []
    for (name, ck, s, e, ms) in PROJECTS:
        sd = dt.date.fromisoformat(s)
        add("project", sd, name=name, customer=ck, due=e, manager="Vishnu Prasad (user to be created) / Hrudai",
            milestones=[dict(title=t, budget=b, expenditure=money(b * sh * R.uniform(0.97, 1.03))) for (t, b, sh) in ms])
        proj_rows.append(name)

    # ---- payroll registers (Jan-Oct cycles per category; EARNING only)
    for m in range(8, 11):
        for cat in ("A", "B", "C1", "C2"):
            add("payroll_cycle", dt.date(2026, m, 1), start=iso(dt.date(2026, m, 1)),
                end=iso((dt.date(2026, m % 12 + 1, 1) if m < 12 else dt.date(2027, 1, 1)) - dt.timedelta(days=1)),
                category=cat, actions=["EARNING", "DEDUCTION", "NET SALARY"], note="Never GENERATE WPS")
    hol = [("New Year's Day","2026-01-01","2026-01-01"),("Eid Al Fitr","2026-03-20","2026-03-22"),("Arafat Day & Eid Al Adha","2026-05-26","2026-05-29"),
           ("Islamic New Year","2026-06-16","2026-06-16"),("Prophet's Birthday","2026-08-25","2026-08-25"),("Commemoration Day","2026-12-01","2026-12-01"),
           ("National Day","2026-12-02","2026-12-03")]
    for (n, f, t) in hol:
        add("holiday", dt.date.fromisoformat(f), name=n, from_=f, to=t,
            days=(dt.date.fromisoformat(t) - dt.date.fromisoformat(f)).days + 1)
    return tx, stock, bank, lead_rows, sales_by_month, open_ar, open_ap, disputed

# ---------------------------------------------------------------- employees
def build_employees():
    rows = []
    for i, (n, des, jt, dep, cat, nat, g, joined, basic, allw, hra, qual) in enumerate(EMPLOYEES):
        jd = dt.date.fromisoformat(joined)
        dob = dt.date(R.randint(1972, 2001), R.randint(1, 12), R.randint(1, 28))
        visa_exp = TODAY + dt.timedelta(days=R.randint(60, 700))
        if i in (9, 13): visa_exp = TODAY + dt.timedelta(days=R.choice([12, 24]))   # expiring soon
        if i == 4: visa_exp = TODAY + dt.timedelta(days=41)
        eid_exp = visa_exp + dt.timedelta(days=R.randint(-5, 5))
        pp_exp = TODAY + dt.timedelta(days=R.randint(400, 3000)) if i != 11 else TODAY + dt.timedelta(days=150)
        rows.append({
            "Full Name": n, "Designation": des, "Job Title (Visa)": jt, "Department": dep, "Date of Joining": ui(jd),
            "Employee Category": cat, "Employment Status": "Active", "Emirates ID Number": f"784-{dob.year}-{R.randint(1000000,9999999)}-{R.randint(1,9)}",
            "Emirates ID Expiry Date": ui(eid_exp), "First Visa Stamping Date": ui(jd + dt.timedelta(days=R.randint(20, 45))),
            "Visa Number": f"201/{visa_exp.year - 2}/{R.randint(1000000, 9999999)}", "Visa Expiry Date": ui(visa_exp),
            "Date of Birth": ui(dob), "Gender": g, "Nationality": nat, "Qualification": qual,
            "Passport Number": (R.choice("ZPNTUVW") if nat == "India" else ("A" if nat == "Pakistan" else "PA")) + f"{R.randint(1000000, 9999999)}",
            "Passport Expiry Date": ui(pp_exp), "Passport Status": "IN HAND" if i % 3 else "IN",
            "UID Number": f"{R.randint(100000000, 999999999)}", "Labour ID": f"{R.randint(10000000, 99999999)}",
            "MOL Personal ID": f"{R.randint(10**13, 10**14 - 1)}", "Labour Card Expiry": ui(visa_exp - dt.timedelta(days=R.randint(0, 3))),
            "Contract Type": "Unlimited" if jd.year < 2022 else "Limited", "Basic Salary as per Contract": basic, "Basic Salary": basic,
            "Other Allowances": allw, "HRA (House Rent Allowance)": hra, "Total Salary": basic + allw + hra,
            "Bank Name": R.choice(["Emirates NBD", "ADCB", "RAKBANK", "Al Ansari Exchange (WPS card)"]) if basic < 3000 else R.choice(["Emirates NBD", "ADCB", "Mashreq"]),
            "Personal Mobile Number": mobile(), "Company Email": f"{n.split()[0].lower()}@wahacrest.ae" if cat in ("A", "B") else "",
            "Health Insurance": "Yes", "Workmen's Compensation Insurance": "Yes" if dep in ("Technical", "Operations") else "No",
            "Marital Status": "Married" if dob.year < 1993 else "Single",
            "Cost Center": "Admin Salary" if dep in ("Administration", "Finance") else "Operating Salary",
            "Current Residential Address (UAE)": R.choice(["Al Nahda 2, Dubai", "Al Qusais 1, Dubai", "Karama, Dubai", "Al Taawun, Sharjah", "Staff accommodation, Al Quoz 4, Dubai"]) if cat != "C2" else "Staff accommodation, Al Quoz 4, Dubai",
            "Assets": ", ".join(x for x in ["Company SIM Card" if cat in ("A","B") else "", "Laptop" if dep in ("Finance","Administration") or des == "Sales" else "", "Vehicle" if des in ("Manager","Sales","Driver","Site Engineer") else "", "ENOC Card" if des in ("Driver","Sales") else ""] if x),
        })
    return rows

# ---------------------------------------------------------------- write
def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--invoices-per-month", type=float, default=11)
    a = ap.parse_args()
    OUT.mkdir(parents=True, exist_ok=True)
    items, customers, suppliers = build_masters()
    tx, stock, bank, leads, sales_by_month, open_ar, open_ap, disputed = simulate(items, customers, suppliers, a.invoices_per_month)
    tx.sort(key=lambda t: (t["date"], t["id"]))
    for t in tx:
        t.pop("_due", None)
    employees = build_employees()
    # a few items should sit under their reorder level today, so the stock-alert widgets show something
    prods = sorted([i for i in items if i["type"] == "Product" and stock[i["name"]] > 0],
                   key=lambda i: stock[i["name"]] / max(1, i["stock_alert"]))
    for i in prods[:4]:
        i["stock_alert"] = max(i["stock_alert"], int(stock[i["name"]] * 1.4) + 5)

    def wcsv(name, rows):
        with open(OUT / name, "w", newline="", encoding="utf-8-sig") as f:
            w = csv.DictWriter(f, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
    wh = {"AQ": "Al Quoz Main Store", "DIP": "DIP Warehouse", None: ""}
    wcsv("items.csv", [{"Type": i["type"], "Item Code Type": "Custom", "Item Number": i["code"], "Name": i["name"],
        "Name in Secondary Language": i["arabic"], "Unit": i["unit"], "TAX": "VAT - 5.00%", "Item Group": i["group"],
        "Purchasable": "Yes" if i["type"] == "Product" else "No", "Purchase Account": "Purchase", "Rate (purchase)": i["cost"] or "",
        "Sellable": "Yes", "Sales Account": "Sales", "Price Type": "Amount", "Rate (sales)": i["sell"],
        "Track Inventory": "FIFO" if i["type"] == "Product" else "No", "Opening Stock": i["opening_qty"] or "",
        "Warehouse": wh[i["warehouse"]], "Opening Stock Value": money(i["opening_qty"] * i["cost"]) or "",
        "Stock Alert": i["stock_alert"] or "", "Preferred Supplier": SUPPLIERS[i["supplier"]][1] if i["supplier"] else ""} for i in items])
    wcsv("customers.csv", [{"Customer": c["contact"], "Company": c["company"], "Tax type": c["tax_type"], "Place of Supply": c["place_of_supply"],
        "TRN": c["trn"], "Email": c["email"], "Phone": c["phone"], "Payment Terms": c["terms"], "Tax Method": "Tax Exclusive",
        "Billing Address": c["address"], "City": c["city"], "State Region": c["city"] if c["country"] != "Oman" else "Muscat Governorate",
        "ZIP Postal Code": "", "Country": c["country"], "Shipping same as billing": "Yes",
        "Customer (Secondary Language)": c["arabic"], "Segment (note only)": c["segment"], "Pays by (note only)": c["pays"]} for c in customers])
    wcsv("suppliers.csv", [{"Supplier": s["display"], "Company": s["company"], "Tax type": s["tax_type"], "Source of Supply": s["source_of_supply"],
        "TRN": s["trn"], "Email": s["email"], "Phone": s["phone"], "Payment Terms": s["terms"], "Billing Address": s["address"],
        "City": s["city"], "Country": s["country"]} for s in suppliers])
    wcsv("leads.csv", [{"Name": l["name"], "Company": l["company"], "Stage": l["stage"], "Designation": l["designation"], "Email": l["email"],
        "Phone": l["phone"], "Source": l["source"], "Industry": l["industry"], "City": l["emirate"], "State Region": l["emirate"],
        "Country": "United Arab Emirates", "Notes": l["notes"], "Created (enter on this date)": l["created"],
        "Final status (note only)": l["status"]} for l in leads])
    wcsv("employees.csv", employees)

    stock_value = sum(i["opening_qty"] * i["cost"] for i in items)
    opening = {"migration_date": "01/01/2023", "note": "Enter in Settings → Opening Balance. Stock opening comes from items.csv.",
        "accounts": [{"account": "Emirates NBD - Current A/C", "debit": 720000}, {"account": "Mashreq - Current A/C", "debit": 140000},
                     {"account": "Petty Cash", "debit": 3000}, {"account": "Furniture", "debit": 68000},
                     {"account": "Capital", "credit": 600000}, {"account": "Retained Earnings", "credit": money(720000 + 140000 + 3000 + 68000 + stock_value - 600000)}],
        "stock_value_from_items": money(stock_value)}
    # FY2024 and FY2025 summary journals (so multi-year charts aren't empty)
    summaries = []
    yr_sales = {2024: 8_150_000, 2025: 9_300_000}
    for y in (2024, 2025):
        for m in range(1, 13):
            s = money(yr_sales[y] / 12 * MONTH_FACTOR.get(m, 1.2) * R.uniform(0.92, 1.08))
            p = money(s * R.uniform(0.70, 0.74)); exp = money(R.uniform(158000, 176000))
            summaries.append({"date": ui(dt.date(y, m, 28)), "narration": f"Monthly summary {dt.date(y,m,1).strftime('%B %Y')} - migrated from previous accounting system",
                "lines": [{"account": "Emirates NBD - Current A/C", "debit": money(s - p - exp)}, {"account": "Purchase", "debit": p},
                          {"account": "Salary", "debit": money(exp * 0.62)}, {"account": "Rent Expense", "debit": money(exp * 0.19)},
                          {"account": "Electricity", "debit": money(exp * 0.07)}, {"account": "Fuel Expenses", "debit": money(exp - money(exp*0.62) - money(exp*0.19) - money(exp*0.07))},
                          {"account": "Sales", "credit": s}]})
    opening["summary_journals"] = summaries
    (OUT / "opening_balances.json").write_text(json.dumps(opening, indent=1, ensure_ascii=False), encoding="utf-8")

    setup = {
        "organization": {"Company name": "Waha Crest Building Materials Trading L.L.C.", "Address": "Warehouse 14, Street 18, Al Quoz Industrial Area 3",
                          "City": "Dubai", "State Region": "Dubai", "ZIP": "128457 (PO Box)", "Country": "United Arab Emirates",
                          "Phone": "+971 4 338 6150", "Email": "accounts@wahacrest.ae", "Website": "www.wahacrest.ae", "TRN": "100482735900003 (already set)",
                          "Arabic name (secondary language)": "واحة كرست لتجارة مواد البناء ش.ذ.م.م"},
        "branch_name": "Waha Crest - Dubai HO",
        "warehouses": [{"rename": "Default", "to": "Al Quoz Main Store", "address": "Warehouse 14, Street 18, Al Quoz Industrial Area 3, Dubai", "default": True},
                       {"rename": "TEST Warehouse Jebel Ali", "to": "DIP Warehouse", "address": "Warehouse B-07, Dubai Investments Park 2, Dubai"},
                       {"new": "Sharjah Store", "address": "Plot 118, Industrial Area 13, Sharjah"}],
        "bank_accounts": [{"rename": "TEST Bank - Emirates NBD Current", "to": "Emirates NBD - Current A/C", "account_number": "1015 482736 01",
                           "type": "Bank Accounts", "contact_person": "Relationship Manager, Al Quoz branch"},
                          {"new": "Mashreq - Current A/C", "account_number": "0190 2274 5512", "type": "Bank Accounts"}],
        "cheque_books": [{"account": "Emirates NBD - Current A/C", "book": "ENBD-CB-07", "from": 100100, "to": 100999}],
        "item_groups": sorted({i["group"] for i in items}),
        "units": sorted({i["unit"] for i in items}),
        "series_next_numbers": {"Invoice INV-": 1184, "Quote QUOTE-": 642, "Sales Order SO-": 418, "Delivery Note DC-": 905,
                                "Customer Payment REC-": 1361, "Credit Note CN-": 57, "Retail Invoice RINV-": 233, "Purchase Order PO-": 512,
                                "Purchase Receipt PR-": 498, "Purchase Bill PB-": 731, "Debit Note DN-": 19, "Supplier Payment PAY-": 688,
                                "Expense EXP-": 2214, "Customer CUS-": 211, "Supplier SUP-": 87, "Lead LEAD-": 340, "Project PRJ-": 46},
        "hr_organisation": {"note": "Leave empty (WPS); never generate WPS files"},
        "employee_master_lists": "Nationality only offers India / Pakistan / Nepal; the employee list sticks to those.",
        "logo": "design/erp-capture/seed/uae/logo.png (to be made)",
        "cleanup_first": "Delete or cancel all TEST records from reports/uae-map.md §9 before entering data, so lists and reports only show Waha Crest data.",
    }
    (OUT / "setup.json").write_text(json.dumps(setup, indent=1, ensure_ascii=False), encoding="utf-8")
    (OUT / "transactions.json").write_text(json.dumps(tx, indent=1, ensure_ascii=False), encoding="utf-8")

    # ---- summary
    kinds = defaultdict(int)
    for t in tx: kinds[t["kind"]] += 1
    below = [(i["name"], stock[i["name"]], i["stock_alert"]) for i in items if i["type"] == "Product" and stock[i["name"]] < i["stock_alert"]]
    negative = [(n, q) for n, q in stock.items() if q < 0]
    paid_ids = {a for t in tx if t["kind"] == "customer_payment" for a in t["allocate"]}
    unpaid = [t for t in tx if t["kind"] == "invoice" and t["id"] not in paid_ids]
    aging = defaultdict(float)
    for t in unpaid:
        age = (TODAY - dt.date.fromisoformat(t["date"])).days
        aging["0-30" if age <= 30 else "31-60" if age <= 60 else "61-90" if age <= 90 else "90+"] += t["total"]
    pdc_out = [t for t in tx if t["kind"] == "customer_payment" and t.get("method") == "Cheque" and t["cheque_date"] > iso(TODAY - dt.timedelta(days=2))]
    lines = ["# UAE seed summary", "", f"Generated for {TODAY:%d %b %Y}, invoices/month base {a.invoices_per_month}.", "",
             "## Records to enter", "", "| kind | count |", "|---|---|"]
    lines += [f"| {k} | {v} |" for k, v in sorted(kinds.items(), key=lambda x: -x[1])]
    lines += [f"| **total documents** | **{len(tx)}** |", "", f"Masters: {len(items)} items, {len(customers)} customers, {len(suppliers)} suppliers, {len(leads)} leads, {len(employees)} employees.", "",
              "## Sales by month (excl. VAT, AED)", "", "| month | sales |", "|---|---|"]
    lines += [f"| {dt.date(2026, m, 1):%b} | {sales_by_month[m]:,.0f} |" for m in sorted(sales_by_month)]
    lines += ["", f"Total 2026 YTD sales: AED {sum(sales_by_month.values()):,.0f}", "",
              "## Receivables at today (incl. VAT)", "", "| bucket | AED |", "|---|---|"] + [f"| {k} | {aging[k]:,.0f} |" for k in ("0-30", "31-60", "61-90", "90+")]
    lines += ["", f"Outstanding customer PDCs (cheque date after today): {len(pdc_out)}, AED {sum(t['amount'] for t in pdc_out):,.0f}",
              f"Disputed invoice: {disputed['id'] if disputed else 'none'}", "",
              "## Simulated 2026 cash movement by account (excl. opening balance)", ""] + [f"- {k}: AED {v:,.0f}" for k, v in bank.items()]
    lines += ["", "## Items below Stock Alert at today", ""] + [f"- {n}: {q} (alert {al})" for n, q, al in below]
    if negative: lines += ["", "## ⚠ Negative stock", ""] + [f"- {n}: {q}" for n, q in negative]
    # ---- chronological cash replay from 1 Jan 2026
    sj_net = sum(l.get("debit", 0) for j in summaries for l in j["lines"] if l["account"] == "Emirates NBD - Current A/C")
    bal = {"Emirates NBD - Current A/C": 720000 + sj_net, "Mashreq - Current A/C": 140000.0, "Petty Cash": 3000.0}
    byid = {t["id"]: t for t in tx}
    events = []
    for t in tx:
        d = t["date"]; k = t["kind"]
        if k in ("customer_payment", "supplier_payment"):
            sign = 1 if k == "customer_payment" else -1
            if t.get("method") != "Cheque": events.append((d, t["account"], sign * t["amount"]))
        elif k == "cheque_action" and t["action"] == "Mark as Cleared":
            p = byid[t["cheque_of"]]; events.append((d, p["account"], (1 if p["kind"] == "customer_payment" else -1) * p["amount"]))
        elif k == "expense":
            events.append((d, t["account"], -(t["amount"] + (money(t["amount"] * VAT) if t.get("taxed") else 0))))
        elif k == "retail_invoice":
            events.append((d, t["payment"]["account"], t["total"]))
        elif k == "transfer":
            events.append((d, t["from_account"], -t["amount"])); events.append((d, t["to_account"], t["amount"]))
        elif k == "journal":
            for l in t["lines"]:
                if l["account"] in bal: events.append((d, l["account"], l.get("debit", 0) - l.get("credit", 0)))
    lows = {a: (v, "2026-01-01") for a, v in bal.items()}
    for (d, acct, amt) in sorted(events):
        bal[acct] += amt
        if bal[acct] < lows[acct][0]: lows[acct] = (bal[acct], d)
    cost = {i["name"]: i["cost"] for i in items}
    cogs = 0.0
    for t in tx:
        src = t
        if t["kind"] in ("invoice", "retail_invoice"):
            while not src.get("lines") and src.get("convert_from"): src = byid[src["convert_from"]]
            cogs += sum(l["qty"] * cost.get(l["item"], 0) for l in src.get("lines", []) if "item" in l)
    opex = sum(t["amount"] for t in tx if t["kind"] == "expense") + sum(t["subtotal"] for t in tx if t["kind"] == "purchase_bill" and t["supplier"] == "SH")
    rev = sum(sales_by_month.values())
    lines += ["", "## Bank balances (opening + FY24/25 summaries + 2026 activity)", "", "| account | 1 Jan 2026 | lowest | today |", "|---|---|---|---|"]
    start = {"Emirates NBD - Current A/C": 720000 + sj_net, "Mashreq - Current A/C": 140000.0, "Petty Cash": 3000.0}
    lines += [f"| {a} | {start[a]:,.0f} | {lows[a][0]:,.0f} on {lows[a][1]} | {bal[a]:,.0f} |" for a in bal]
    lines += ["", "## 2026 YTD P&L (approx.)", "", f"- Revenue: {rev:,.0f}", f"- Cost of goods sold: {cogs:,.0f} (gross margin {(rev - cogs) / rev:.1%})",
              f"- Operating expenses: {opex:,.0f}", f"- Net profit: {rev - cogs - opex:,.0f} ({(rev - cogs - opex) / rev:.1%})"]
    (OUT / "SUMMARY.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("\n".join(lines))

if __name__ == "__main__":
    main()
