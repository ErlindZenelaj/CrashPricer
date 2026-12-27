/* ============================================================
   English / Albanian

   The page is written in English; Albanian, the default, is
   applied over it at runtime. Text nodes are matched on their English content, so
   there are no keys to keep in sync with the markup — but that
   also means an edit to the English silently loses its
   translation, which is what tools/check-i18n.py guards against.

   Two things are deliberately NOT translated:
   · the screens inside the device (.phone__screen) and the app
     component fragments (.fg). That is product interface lifted
     from the design canvas, and the app carries its own
     localisation. Half-translating it would look broken.
   · place names, which are already Albanian.
   ============================================================ */
(() => {
  'use strict';

  const SQ = {
    'CrashPricer | Car repair estimates and offers': 'CrashPricer | Vlerësime dhe oferta për riparimin e veturave',
    'CAR REPAIRS': 'RIPARIMI I VETURAVE',
    'For the unexpected.': 'Për të papriturat.',
    'A SMALL SETBACK. A SMARTER COMEBACK.': 'NJË PENGESË E VOGËL. NJË RIKTHIM MË I ZGJUAR.',
    'Oh,': 'Oh,',
    'scratch.': 'një gërvishtje.',
    'Your next move,': 'Hapi yt i radhës,',
    'already in your pocket.': 'tashmë në xhepin tënd.',
    'Take a closer look': 'Shiko më nga afër',
    'SCAN. COMPARE. GET GOING.': 'SKANO. KRAHASO. VAZHDO.',
    'FOR DRIVERS': 'PËR SHOFERËT',
    'Check repair': 'Shiko koston',
    'costs': 'e riparimit',
    'Add your car details and a few photos to get an estimate.': 'Shto të dhënat e veturës dhe disa foto për të marrë një vlerësim.',
    'Add the make, model, year and city so the estimate reflects local repair rates.': 'Shëno markën, modelin, vitin dhe qytetin. Kështu, vlerësimi merr parasysh tarifat lokale të riparimit.',
    'Add at least 2 clear photos of the damage. We recommend 3.': 'Shto të paktën 2 foto të qarta të dëmtimit. Të rekomandojmë 3 foto.',
    'Check the price range, what it covers and whether a shop needs to inspect the car.': 'Shiko sa mund të kushtojë riparimi, çfarë përfshin vlerësimi dhe nëse vetura duhet kontrolluar në servis.',
    'Request offers from nearby shops. Compare prices and repair times before you book.': 'Kërko oferta nga serviset pranë teje. Krahaso çmimet dhe afatet e riparimit para se të rezervosh.',
    'Send a price and repair dates. When a driver accepts your offer, manage the booking in CrashPricer.': 'Dërgo çmimin dhe datat e riparimit. Pasi shoferi ta pranojë ofertën, menaxho rezervimin në CrashPricer.',
    'CrashPricer uses your photos and car details to estimate the cost of repairing visible body damage. Ask a repair shop for a separate quote if a part may need replacing.': 'CrashPricer përdor fotot dhe të dhënat e veturës për të vlerësuar koston e riparimit të dëmtimeve të dukshme në karroceri. Për pjesët që mund të duhen ndërruar, kërko një ofertë të veçantë nga servisi.',
    'A few photos. Your next step, sorted.': 'Disa foto. Hapi yt i radhës, i zgjidhur.',
    'Volkswagen Golf · Rear bumper': 'Volkswagen Golf · Parakolpi i pasmë',
    'AI-assisted': 'Me ndihmën e AI-së',
    'Repair and painting': 'Riparim dhe lyerje',
    '2 offers from 2 shops': '2 oferta nga 2 servise',
    'Send your request. Choose your offer. Keep the dates and the details together, right where you need them.': 'Dërgo kërkesën. Zgjidh ofertën. Mbaji datat dhe detajet bashkë, aty ku të duhen.',
    'CRASHPRICER / 01': 'CRASHPRICER / 01',
    'A clearer road ahead.': 'Një rrugë më e qartë përpara.',
    'FROM DAMAGE TO DONE': 'NGA DËMTIMI TE RIPARIMI',
    'Less guessing.': 'Më pak hamendje.',
    'More': 'Më shumë',
    'going.': 'lëvizje.',
    'A repair estimate. An offer from a real shop. A way forward. All from the phone in your hand.': 'Një vlerësim riparimi. Një ofertë nga një punëtori e vërtetë. Një hap përpara. Gjithçka nga telefoni yt.',
    'Explore the app': 'Eksploro aplikacionin',
    'I run a repair shop': 'Kam një punëtori',
    'CrashPricer app previews': 'Pamje të aplikacionit CrashPricer',
    'From photos to a repair estimate': 'Nga fotot te vlerësimi i riparimit',
    'Three photos of the damage added': 'Janë shtuar tri foto të dëmtimit',
    'Rear bumper repair estimate of €100 to €210': 'Vlerësim për riparimin e parakolpit të pasmë, nga 100 deri në 210 €',
    'Repair offers from nearby shops': 'Oferta për riparim nga serviset pranë teje',
    'Repair booked.': 'Riparimi u rezervua.',
    'A little peace of mind.': 'Pak më shumë qetësi.',
    'BUILT FOR DRIVERS. MADE FOR REPAIR SHOPS.': 'PËR SHOFERËT. PËR PUNËTORITË.',
    'SCAN THE DAMAGE': 'SKANO DËMTIMIN',
    'KNOW THE PRICE': 'MËSO ÇMIMIN',
    'CHOOSE YOUR SHOP': 'ZGJIDH PUNËTORINË',
    'GET BACK TO LIFE': 'VAZHDO PËRDITSHMËRINË',
    '01 / A LITTLE DAMAGE. A LOT OF QUESTIONS.': '01 / PAK DËMTIM. SHUMË PYETJE.',
    'Let’s clear': 'Le t’i qartësojmë',
    'things': 'gjërat',
    'up.': 'bashkë.',
    'Visible bodywork. A useful starting point.': 'Karroceria e dukshme. Një pikënisje e dobishme.',
    'Paint damage': 'Dëmtim i ngjyrës',
    'Illustrative estimate. Final scope requires inspection.': 'Vlerësim ilustrues. Puna përfundimtare kërkon inspektim.',
    'THE ESTIMATE': 'VLERËSIMI',
    'Scan. Review. Understand.': 'Skano. Kontrollo. Kupto.',
    'AI': 'AI',
    'supported estimates': 'vlerësime të mbështetura',
    'Your next step, handled.': 'Hapi yt i radhës, i zgjidhur.',
    'Photograph the damage, review the estimate and send your request. Nearby repair shops can respond with an offer.': 'Fotografo dëmtimin, kontrollo vlerësimin dhe dërgo kërkesën. Punëtoritë afër mund të përgjigjen me ofertë.',
    'FOR REPAIR SHOPS': 'PËR SERVISET',
    'Messages': 'Mesazhet',
    'In-app messaging': 'Mesazhe në aplikacion',
    'Example Auto Repair': 'Servisi Shembull',
    'Does 9:00 work for drop-off?': 'A mund ta sjellësh veturën në orën 9:00?',
    'Example conversation': 'Shembull bisede',
    'Driver': 'Shoferi',
    'Yes, 9:00 works.': 'Po, ora 9:00 më përshtatet.',
    'Drop-off confirmed': 'Dorëzimi u konfirmua',
    'Message your repair shop': 'Shkruaji servisit',
    'After you accept an offer, you can message the shop in CrashPricer. Agree on drop-off and pickup times or ask how the repair is going.': 'Pasi ta pranosh ofertën, mund t’i shkruash servisit në CrashPricer. Cakto orarin e dorëzimit dhe të marrjes së veturës ose pyet si po ecën riparimi.',
    'A driver and repair shop confirming a drop-off time in chat': 'Shoferi dhe servisi caktojnë orën e dorëzimit të veturës në bisedë',
    'Find repair jobs': 'Gjej punë',
    'near you': 'pranë teje',
    'Follow the journey from the other side. Set your area, send an offer and keep your booked work in view.': 'Shiko procesin nga ana tjetër. Cakto zonën, dërgo ofertë dhe ndiq punët e rezervuara.',
    'Repair shop app screens': 'Pamje të aplikacionit për serviset',
    'Repair shop coverage area with a selectable radius': 'Zona e shërbimit me mundësi për të zgjedhur rrezen',
    'Repair shop offer tracking': 'Lista e ofertave të dërguara nga servisi',
    'Accepted repair booking and scheduled dates': 'Rezervim i konfirmuar me datat e planifikuara',
    '01 / Coverage': '01 / Zona',
    '02 / Offers': '02 / Ofertat',
    '03 / Bookings': '03 / Rezervimet',
    'Set your service area to see nearby repair requests.': 'Cakto zonën ku ofron shërbime për të parë kërkesat për riparim pranë teje.',
    'Review the offers you’ve sent, including prices and repair dates.': 'Shiko ofertat që ke dërguar, bashkë me çmimet dhe datat e riparimit.',
    'Check drop-off and pickup dates or message the customer from the booking.': 'Te rezervimi mund të shohësh datat e dorëzimit dhe të marrjes së veturës ose t’i shkruash klientit.',
    /* — chrome — */
    'Skip to content': 'Kalo te përmbajtja',
    'CrashPricer home': 'CrashPricer, faqja kryesore',
    'Primary': 'Kryesore',
    'Footer': 'Fundi i faqes',
    'Open menu': 'Hap menynë',
    'Close menu': 'Mbyll menynë',
    'Language': 'Gjuha',
    'How it works': 'Si funksionon',
    'For drivers': 'Për shoferët',
    'For repair shops': 'Për serviset',
    'FAQ': 'Pyetje të shpeshta',
    'Get CrashPricer': 'Merr CrashPricer',

    /* — hero flow — */
    'Scan': 'Skano',
    'Compare': 'Krahaso',
    'Book': 'Rezervo',
    'Get an': 'Merr një',
    'estimate.': 'vlerësim.',

    /* — hero — */
    'Vehicle body damage, handled from your phone': 'Dëmtimet e karrocerisë, të zgjidhura nga telefoni',
    'Scan the damage.': 'Skano dëmtimin.',
    'Know the price.': 'Mëso çmimin.',
    'Car damage?': 'T’u dëmtua vetura?',
    'Add photos for an AI repair estimate or request offers directly from nearby repair shops.': 'Shto foto të dëmtimit për të marrë një vlerësim me AI ose kërko oferta drejtpërdrejt nga serviset pranë teje.',
    'Start a scan': 'Fillo një skanim',
    'See how it works': 'Shiko si funksionon',
    'per scan': 'për skanim',
    '2–3 photos': '2–3 foto',
    'needed': 'nevojiten',
    'accuracy': 'saktësi',
    'Preview the app': 'Shiko pamjet e aplikacionit',

    /* — floating fragments — */
    'Last scan': 'Skanimi i fundit',
    'VW Golf · Front bumper': 'VW Golf · Parakolpi i përparmë',
    'Typical accuracy': 'Saktësia tipike',
    'Vehicle details': 'Të dhënat e veturës',
    'Step 1 of 4 · Vehicle': 'Hapi 1 nga 4 · Vetura',
    'City': 'Qyteti',
    'Based on local rates': 'Sipas tarifave lokale',
    'Damage photos': 'Fotot e dëmtimit',
    'Step 2 of 4 · Photos': 'Hapi 2 nga 4 · Fotot',
    'Photos added': 'Foto të shtuara',
    '3 photos': '3 foto',
    'Estimated repair cost': 'Kostoja e vlerësuar e riparimit',
    'Estimate method': 'Metoda e vlerësimit',
    '90% · Strong photos': '90% · Foto të qarta',
    'Replace panel + Paint match': 'Ndërrim paneli + Përputhje ngjyre',
    'Your offers': 'Ofertat e tua',
    '3 offers from 3 shops': '3 oferta nga 3 punëtori',
    'Audi A4 · Rear bumper': 'Audi A4 · Parakolpi i pasmë',
    'Prishtina': 'Prishtinë',
    '2-day repair': 'Riparim për 2 ditë',
    'New request': 'Kërkesë e re',
    'Rear bumper · Crack': 'Parakolpi i pasmë · Plasaritje',
    'Owner estimate': 'Vlerësimi i pronarit',
    'Repair window': 'Afati i riparimit',
    'Mon 24 → Wed 26': 'Hën 24 → Mër 26',

    /* — chapter copy — */
    '01 — Vehicle': '01 — Vetura',
    'Add your car': 'Shto veturën',
    'Brand, model, year and city. It takes a minute, and it is what lets the estimate be priced against the right vehicle at the right local rates.':
      'Marka, modeli, viti dhe qyteti. Zgjat një minutë, dhe është ajo që bën që vlerësimi të llogaritet për automjetin e duhur me tarifat lokale të duhura.',
    'Four guided steps, no forms to hunt through': 'Katër hapa të udhëzuar, pa formularë të fshehur',
    'Priced against local body and paint rates': 'Çmuar sipas tarifave lokale të karrocerisë dhe ngjyrës',
    'Nothing to install, nothing to book': 'Asgjë për të instaluar, asgjë për të rezervuar',
    '02 — Photos': '02 — Fotot',
    'Add damage photos': 'Shto fotot e dëmtimit',
    'Add at least two clear shots of the damaged panel — camera or library, your call. Three makes the estimate stronger, and you can drop any of them before continuing.':
      'Shto të paktën dy foto të qarta të panelit të dëmtuar — kamera ose galeria, si të duash. Tri e forcojnë vlerësimin, dhe mund t’i heqësh para se të vazhdosh.',
    'Two to continue, three recommended': 'Dy për të vazhduar, tri të rekomanduara',
    'Camera or photo library': 'Kamera ose galeria e fotove',
    'Review and remove before you send': 'Shiko dhe hiq para se t’i dërgosh',
    '03 — Estimate': '03 — Vlerësimi',
    'An estimated repair range in euros with the detected panel, the damage type and severity, whether it needs repair or replacement — and an evidence score saying how much to trust it.':
      'Një interval i vlerësuar riparimi në euro me panelin e identifikuar, llojin e dëmtimit dhe ashpërsinë, nëse duhet riparim apo ndërrim — dhe një pikëzim dëshmie që tregon sa duhet t’i besosh.',
    'Evidence score on every estimate': 'Pikëzim dëshmie në çdo vlerësim',
    'Repair vs. replace, paint match included': 'Riparim apo ndërrim, me përputhje ngjyre',
    'Says so when a shop needs to look': 'Të thotë kur duhet ta shohë një punëtori',
    '04 — Offers': '04 — Ofertat',
    'Compare offers': 'Krahaso ofertat',
    'Every request sits in one list, grouped by vehicle. Shops reply with a price and a timeline, and the ones still waiting stay visible until they do.':
      'Çdo kërkesë qëndron në një listë, e grupuar sipas automjetit. Punëtoritë përgjigjen me çmim dhe afat, dhe ato që ende presin mbeten të dukshme derisa të përgjigjen.',
    'Real offers, not lead forms': 'Oferta reale, jo formularë kontakti',
    'Price, city and repair time': 'Çmimi, qyteti dhe koha e riparimit',
    'Nothing is committed until you accept': 'Asgjë nuk është e detyrueshme derisa të pranosh',

    /* — rail and step labels — */
    'Vehicle': 'Vetura',
    'Photos': 'Fotot',
    'Estimate': 'Vlerësimi',
    'Offers': 'Ofertat',

    /* — how it works — */
    'How CrashPricer works': 'Si funksionon CrashPricer',
    'Four steps between damage': 'Katër hapa mes dëmtimit',
    'and a booked repair.': 'dhe një riparimi të rezervuar.',
    'Add the vehicle': 'Shto automjetin',
    'Brand, model, year and city, so the estimate is priced against the right car at local rates.':
      'Marka, modeli, viti dhe qyteti, që vlerësimi të llogaritet për veturën e duhur me tarifa lokale.',
    'Photograph the damage': 'Fotografo dëmtimin',
    'At least two clear photos of the panel — camera or library. Three makes the estimate stronger.':
      'Të paktën dy foto të qarta të panelit — kamera ose galeria. Tri e forcojnë vlerësimin.',
    'Review the estimate': 'Shiko vlerësimin',
    'Detected panel, damage type and severity, with a repair range in euros and how far to trust it.':
      'Paneli i identifikuar, lloji i dëmtimit dhe ashpërsia, me një interval riparimi në euro dhe sa duhet t’i besosh.',
    'Choose an offer': 'Zgjidh një ofertë',
    'Compare replies from repair shops, accept one, and book the drop-off.':
      'Krahaso përgjigjet e punëtorive, prano njërën dhe rezervo dorëzimin.',

    /* — guess the price — */
    'Try it yourself': 'Provoje vetë',
    'What would you have guessed?': 'Sa do të kishit hamendësuar?',
    'Rear bumper': 'Parakolpi i pasmë',
    'Crack': 'Plasaritje',
    'Medium': 'Mesatar',
    'Your guess, in euros': 'Hamendja jote, në euro',
    'Drag to your guess': 'Rrëshqite te hamendja jote',
    'Reveal the estimate': 'Zbulo vlerësimin',
    'Inside the range': 'Brenda intervalit',
    'Off by': 'Larg me',

    /* — for drivers — */
    'Know what a repair could cost before you visit a shop.': 'Mëso sa mund të kushtojë një riparim para se të shkosh në punëtori.',
    'An estimated range in euros, generated from your own photos and priced against local body and paint rates — with an evidence score that tells you how much to trust it.':
      'Një interval i vlerësuar në euro, i gjeneruar nga fotot e tua dhe i çmuar sipas tarifave lokale të karrocerisë dhe ngjyrës — me një pikëzim dëshmie që tregon sa duhet t’i besosh.',
    'Evidence 90% · Strong photos': 'Dëshmia 90% · Foto të qarta',
    'Compare offers side by side': 'Krahaso ofertat krah për krah',
    'Price, rating, city and repair time in one list, grouped per vehicle with the cheapest flagged.':
      'Çmimi, vlerësimi, qyteti dhe koha e riparimit në një listë, të grupuara sipas automjetit me më të lirën të shënuar.',
    'About two minutes of your time': 'Rreth dy minuta nga koha jote',
    'One request, sent once. Shops answer you — you don’t drive around town collecting quotes.':
      'Një kërkesë, e dërguar një herë. Punëtoritë të përgjigjen ty — nuk sillesh nëpër qytet për oferta.',
    'No more uncertainty': 'Fund pasigurisë',
    'You walk in already knowing the part, the damage type, the severity and a fair range.':
      'Hyn tashmë duke ditur pjesën, llojin e dëmtimit, ashpërsinë dhe një interval të drejtë.',
    'Everything on your phone': 'Gjithçka në telefonin tënd',
    'Scan, estimate, offers, booking, drop-off and pick-up — one thread from start to finish.':
      'Skanimi, vlerësimi, ofertat, rezervimi, dorëzimi dhe marrja — një fill i vetëm nga fillimi në fund.',

    /* — parts marketplace — */
    'For drivers and shops': 'Për shoferë dhe punëtori',
    'Parts, from whoever': 'Pjesë, nga kushdo që',
    'already has them.': 'i ka tashmë.',
    'The same app carries a marketplace for body parts, wheels, lights and paint — listed by repair shops and by private sellers. CrashPricer shows the item, the price and the address; payment and pickup are arranged directly with the seller.':
      'I njëjti aplikacion ka edhe një treg për pjesë karrocerie, rrota, fenerë dhe ngjyra — të listuara nga punëtoritë dhe nga shitës privatë. CrashPricer tregon artikullin, çmimin dhe adresën; pagesa dhe marrja rregullohen drejtpërdrejt me shitësin.',
    'Search by part, model or shop': 'Kërko sipas pjesës, modelit ose punëtorisë',
    'Filter to body parts, wheels, lights or paint': 'Filtro në pjesë karrocerie, rrota, fenerë ose ngjyrë',
    'Distance from you on every listing': 'Largësia nga ti në çdo listim',
    'Shop or private seller, labelled on the listing': 'Punëtori apo shitës privat, e shënuar në listim',

    /* — for repair shops — */
    'Damage requests,': 'Kërkesa për dëmtime,',
    'already qualified.': 'tashmë të kualifikuara.',
    'Shops on CrashPricer see damage cases from drivers in their coverage area — photos, detected part and severity attached — and reply with a single offer: price, repair time, drop-off. No cold leads, no scoping over the phone.':
      'Punëtoritë në CrashPricer shohin rastet e dëmtimeve nga shoferët në zonën e tyre të mbulimit — me foto, pjesën e identifikuar dhe ashpërsinë — dhe përgjigjen me një ofertë të vetme: çmimi, koha e riparimit, dorëzimi. Pa kontakte të ftohta, pa vlerësime në telefon.',
    'Draw a radius of 10, 25, 50 or 100 km around your city': 'Cakto një rreze prej 10, 25, 50 ose 100 km rreth qytetit tënd',
    'See how many open requests fall inside it before you commit': 'Shiko sa kërkesa të hapura bien brenda saj para se të vendosësh',
    'Every request arrives with the owner’s estimate already on it': 'Çdo kërkesë vjen me vlerësimin e pronarit tashmë në të',
    'Accepted work arrives with the owner’s contact attached': 'Puna e pranuar vjen me kontaktin e pronarit',
    'Join as a repair shop': 'Bashkohu si punëtori',

    /* — coverage — */
    'Coverage': 'Mbulimi',
    'What a scan actually covers.': 'Çfarë mbulon vërtet një skanim.',
    'A scan, start to estimate': 'Një skanim, nga fillimi te vlerësimi',
    'Photos per scan': 'Foto për skanim',
    'Typical estimate accuracy': 'Saktësia tipike e vlerësimit',
    'Body panels it can price': 'Panele karrocerie që i çmon',
    'Scan volume, partner counts and review scores publish once the numbers are real.':
      'Numri i skanimeve, i partnerëve dhe vlerësimet publikohen kur shifrat të jenë reale.',
    'Live across Kosovo': 'Aktiv në tërë Kosovën',
    'Municipalities CrashPricer covers': 'Komunat që mbulon CrashPricer',

    /* — faq — */
    'Frequently asked': 'Pyetje të',
    'questions': 'shpeshta',
    'The estimate says so itself when a case needs a shop to look at it in person.':
      'Vlerësimi e thotë vetë kur një rast duhet parë nga një punëtori.',
    'What does CrashPricer estimate?': 'Çfarë vlerëson CrashPricer?',
    'Visible bodywork damage. From your photos it identifies the affected panel, the damage type and the severity, then returns an estimated repair range in euros — including whether the panel is likely to be repaired or replaced, and whether paint needs matching.':
      'Dëmtimet e dukshme të karrocerisë. Nga fotot e tua identifikon panelin e prekur, llojin e dëmtimit dhe ashpërsinë, pastaj kthen një interval të vlerësuar riparimi në euro — përfshirë nëse paneli ka gjasa të riparohet apo të ndërrohet, dhe nëse ngjyra duhet përputhur.',
    'Where do the prices come from?': 'Nga vijnë çmimet?',
    'Rates from local auto body and paint shops, not a generic table. The estimate screen names the pricing source it used so you can see what the range is based on.':
      'Nga tarifat e punëtorive lokale të karrocerisë dhe ngjyrës, jo nga një tabelë e përgjithshme. Ekrani i vlerësimit e emërton burimin e çmimeve që ka përdorur, që ta shohësh mbi çfarë bazohet intervali.',
    'Is the estimate a final price?': 'A është vlerësimi çmim përfundimtar?',
    'The repair shop confirms the final price. The app shows a price range, which may change if you add clearer photos or the shop inspects the car.': 'Servisi konfirmon çmimin përfundimtar. Në aplikacion sheh një interval çmimi që mund të ndryshojë nëse shton foto më të qarta ose nëse servisi e kontrollon veturën.',
    'What can repair shops see when I send a request?': 'Çfarë shohin serviset kur dërgoj një kërkesë?',
    'Nearby shops see the details you choose to share, such as photos, notes or an AI estimate. Shops see your name, but your phone number stays private until you accept an offer.': 'Serviset pranë teje shohin të dhënat që zgjedh të ndash, si fotot, shënimet ose vlerësimin me AI. Serviset e shohin emrin tënd, por numri i telefonit mbetet privat derisa ta pranosh një ofertë.',
    'What happens to the offers I don’t take?': 'Çfarë ndodh me ofertat që nuk i pranoj?',
    'Accepting one offer notifies that shop and declines the others automatically — you don’t have to turn anyone down yourself. Until you accept, nothing is committed, and there is a free window to withdraw a booking afterwards.':
      'Pranimi i një oferte njofton atë punëtori dhe i refuzon të tjerat automatikisht — nuk duhet t’i refuzosh vetë. Derisa të pranosh, asgjë nuk është e detyrueshme, dhe ka një afat pa pagesë për ta tërhequr rezervimin më pas.',
    'Where does CrashPricer work?': 'Ku funksionon CrashPricer?',
    'Across all 22 municipalities in Kosovo at launch, with estimates priced in euros. More regions follow.':
      'Në të 22 komunat e Kosovës në nisje, me vlerësime në euro. Rajone të tjera vijnë më pas.',

    /* — closing — */
    'Example rear bumper estimate': 'Shembull vlerësimi për parakolpin e pasmë',
    'The repair shop confirms the final price.': 'Servisi konfirmon çmimin përfundimtar.',
    'App availability': 'Disponueshmëria e aplikacionit',
    'Coming soon': 'Së shpejti',
    'Get the app': 'Shkarko aplikacionin',
    'Download CrashPricer, photograph the damage, and know what you’re dealing with before anyone quotes you a number.':
      'Shkarko CrashPricer, fotografo dëmtimin dhe mëso me çfarë ke të bësh para se dikush të të japë një shifër.',
    'Get started': 'Fillo tani',
    'Download on the': 'Shkarkoje në',
    'Get it on': 'Merre në',

    /* — footer — */
    'Repair estimates and offers from local shops.': 'Vlerësime për riparime dhe oferta nga serviset lokale.',
    'Product': 'Produkti',
    'Download': 'Shkarko',
    'Business': 'Biznes',
    'Company': 'Kompania',
    'Privacy': 'Privatësia',
    'Terms': 'Kushtet',
    'Legal': 'Dokumente ligjore',
    'Support': 'Ndihmë',
    'Company details': 'Të dhënat e kompanisë',
    'Delete account': 'Fshi llogarinë',
    'Prishtinë, Kosovo': 'Prishtinë, Kosovë',
  };

  /* Lines that carry inline markup translate whole, by id. */
  const SQ_HTML = {
    'why-h': 'Dëmtimi është stresues.<br />Por <em>procesi</em> nuk ka pse të jetë.',
    'final-2': 'është në <em>App Store</em>',
  };

  /* Curly and straight quotes have to compare equal — the markup uses one and
     a dictionary entry may well use the other, and a silent miss here looks
     exactly like a missing translation. */
  const norm = (s) => s.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
  const LOOKUP = Object.create(null);
  for (const k of Object.keys(SQ)) LOOKUP[norm(k)] = SQ[k];

  const SKIP = /(^|\s)(phone__screen|scr|fg|i18n-skip)(\s|$)/;
  const LETTER = /[A-Za-z]/;
  /* Albanian is the default; English only for someone who picked it.
     Only a tap on EN / SQ is remembered. The old key was written on every
     visit, so it holds 'en' for everyone who came while English was the
     default: it is dropped rather than read. The head of the page reads
     this same key to set the language and hide the English before this
     script runs (index.template.html). */
  const STORE = 'crashpricer-lang-choice';
  try { localStorage.removeItem('crashpricer-lang'); } catch (e) { /* ignore */ }
  /* the trust and legal pages exist in Albanian under sq/ */
  const LEGAL = /^(privacy|terms|support|company|delete-account)\.html$/;
  const originalHref = new Map();

  const original = new Map();      // text node  -> English
  const originalHtml = new Map();  // element    -> English innerHTML
  const originalAttrs = { 'aria-label': new Map(), alt: new Map() };
  const originalTitle = document.title;
  let lang = 'en';

  function skipped(node) {
    for (let el = node.parentElement; el; el = el.parentElement) {
      const tag = el.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE') return true;
      if (el.hasAttribute('data-i18n')) return true;      // handled whole
      if (SKIP.test(el.className || '')) return true;     // app interface
    }
    return false;
  }

  function apply(next) {
    lang = next;
    const sq = next === 'sq';

    for (const image of document.querySelectorAll('img[data-capture]')) {
      const stem = `assets/app/web/${sq ? 'sq/' : ''}${image.dataset.capture}`;
      const srcset = `${stem}-480.jpg 480w, ${stem}.jpg 780w`;
      if (image.getAttribute('srcset') !== srcset) {
        image.srcset = srcset;
        image.src = `${stem}.jpg`;
      }
    }

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const raw = node.nodeValue;
      if (!LETTER.test(raw) || skipped(node)) continue;
      if (!original.has(node)) original.set(node, raw);
      const source = original.get(node);
      const key = source.trim().replace(/\s+/g, ' ');
      const value = sq ? LOOKUP[norm(key)] : null;
      node.nodeValue = value
        ? source.slice(0, source.indexOf(source.trim()[0])) + value + source.match(/\s*$/)[0]
        : source;
    }

    for (const el of document.querySelectorAll('[data-i18n]')) {
      if (!originalHtml.has(el)) originalHtml.set(el, el.innerHTML);
      const value = sq ? SQ_HTML[el.getAttribute('data-i18n')] : null;
      el.innerHTML = value || originalHtml.get(el);
    }

    for (const [attr, originals] of Object.entries(originalAttrs)) {
      for (const el of document.querySelectorAll(`[${attr}]`)) {
        if (!originals.has(el)) originals.set(el, el.getAttribute(attr));
        const source = originals.get(el);
        el.setAttribute(attr, (sq && LOOKUP[norm(source)]) || source);
      }
    }

    for (const a of document.querySelectorAll('a[href]')) {
      if (!originalHref.has(a)) originalHref.set(a, a.getAttribute('href'));
      const href = originalHref.get(a);
      if (LEGAL.test(href)) a.setAttribute('href', sq ? 'sq/' + href : href);
    }

    document.title = (sq && LOOKUP[norm(originalTitle)]) || originalTitle;
    document.documentElement.lang = sq ? 'sq' : 'en';
    document.documentElement.classList.remove('i18n-wait');
    for (const b of document.querySelectorAll('.langtoggle button')) {
      const on = b.dataset.lang === next;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    }

    /* Labels that other scripts write themselves — the menu button's, which
       depends on whether the menu is open — cannot be restored from the
       snapshot taken here. Let them re-apply their own. */
    dispatchEvent(new CustomEvent('crashpricer:lang', { detail: next }));
  }

  /* site.js writes the burger label itself, so it needs the dictionary too */
  window.snapT = (text) => (lang === 'sq' && LOOKUP[norm(text)]) || text;

  let start = 'sq';
  try { if (localStorage.getItem(STORE) === 'en') start = 'en'; } catch (e) { /* ignore */ }

  addEventListener('click', (e) => {
    const b = e.target.closest('.langtoggle button');
    if (!b) return;
    try { localStorage.setItem(STORE, b.dataset.lang); } catch (err) { /* private mode */ }
    apply(b.dataset.lang);
  });

  apply(start);
})();
