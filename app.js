/* ==========================================================================
   CAFFE MONDO — Interactive Bilingual Flagship Script
   100% real data from mondo.ge (BB Company LLC / Mondo Trade LLC)
   ========================================================================== */

(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     1. 100% BILINGUAL COPY DICTIONARY (EN / KA)
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      skip: 'Skip to main content',
      nav_story: 'Heritage',
      nav_collection: 'Coffee & Shop',
      nav_horeca: 'HORECA',
      nav_locations: 'Locations',
      nav_bag: 'Bag',

      hero_eyebrow: 'Tbilisi Roastery · Est. 1998 · Georgia & USA',
      hero_title: 'Perfection created with coffee beans.',
      hero_sub: 'Italian roasting mastery, European coffee laboratories, and automated Tbilisi precision — poured in our city cafés, stocked across Georgia, and exported worldwide.',
      hero_cta_shop: 'Explore Coffee & Prices',
      hero_cta_visit: 'Visit Our 3 Tbilisi Locations',
      proof_1: 'Italian espresso origins',
      proof_2: 'Tbilisi roasting factory',
      proof_3: 'International memberships',
      proof_4: 'HACCP · Kosher · FDA',

      story_eyebrow: 'Our Story · BB Company LLC',
      story_title: 'Italian craft, roasted in the heart of Tbilisi.',
      story_p1: 'Our story began in 1998 when founder Alexander Beridze discovered his love for authentic espresso while living in Italy — building Georgia’s first importer of premium Italian coffee and machinery.',
      story_p2: 'In 2015, BB Company opened its own modern roasting factory in Tbilisi and launched Caffe Mondo. Today, Mondo is an international family-owned brand with branches in the Republic of Georgia and the United States.',
      forbes_quote: '“At Mondo, Dutch and Italian technologists combine old traditions with new technologies. It is appropriate that the name comes from an Italian word meaning ‘the world.’”',
      forbes_source: 'Forbes Georgia — Read feature ↗',
      story_caption: 'Classic, Gold & Premium — roasted and packed in Tbilisi.',
      lab_caption: 'Sample roasting & cupping control',
      factory_caption: 'Tbilisi automated packaging line',

      pillar1_title: 'Roasting in Italian',
      pillar1_text: 'Two leading Italian and Dutch coffee laboratories partner on every Mondo recipe, tailoring roast curves to each bean origin.',
      pillar2_title: 'Automated Dual-Clean Process',
      pillar2_text: 'Green beans are cleaned before roasting, air-cooled, and cleaned a second time before blending and grinding on Italian & Japanese machinery.',
      pillar3_title: 'Three-Layer Aroma Barrier',
      pillar3_text: 'Special three-layer Italian and Japanese packaging seals in freshly roasted oils and aroma under ISO 22000, HACCP, Kosher, and FDA standards.',

      cat_eyebrow: 'Official Mondo Catalog · Prices in GEL (₾)',
      cat_title: 'Roasted to order for home & bar.',
      cat_intro: 'Pick a category below, add your favorites to the bag to see your instant total, then order by phone, email, or directly via our online store.',
      tab_all: 'All Products',
      tab_beans: 'Whole Beans',
      tab_ground: 'Ground Coffee',
      tab_drip: 'Drip Coffee',
      tab_capsules: 'Capsules',
      tab_machines: 'Machines',
      btn_add: '+ Add to Bag',
      btn_quote: 'Request Quote',
      price_quote: 'HORECA Quote',

      ledger_title: 'Also Available from Our Roastery & Tea Room',
      ledger_shop_link: 'Browse full store on mondo.ge ↗',

      partners_label: 'Official Equipment & Beverage Partners',
      horeca_eyebrow: 'Business & Partnerships',
      horeca_title: 'Built for cafés, hotels, and nationwide retail.',
      horeca_intro: 'Whether you run a boutique espresso bar in Vake, a five-star hotel, or a regional retail chain, our Tbilisi team delivers beans, commercial machinery, and ongoing technical support.',
      div1_title: 'HO.RE.CA.',
      div1_text: 'Premium espresso blends, commercial Italian espresso machines and Mahlkönig grinders, branded porcelain tableware, maintenance service, and continuous barista training.',
      div2_title: 'Retail & Home',
      div2_text: 'Distinctive 100% Arabica bags, single-serve drip boxes, Nespresso®-compatible aluminum capsules, and compact capsule machines designed for effortless daily brewing.',
      div3_title: 'Wholesale Networks',
      div3_text: 'Dependable large-scale supply across Georgia and export markets, available in consumer retail formats and dedicated 10 kg wholesale packaging.',
      horeca_cta: 'Request Business Consultation',

      loc_eyebrow: 'Visit Caffe Mondo in Tbilisi',
      loc_title: 'Three places to taste, shop, or meet our team.',
      loc_hint: 'Tap any location below to switch the live map, copy the exact address, or call that branch directly.',
      btn_copy_addr: 'Copy Address',
      btn_directions: 'Open in Google Maps ↗',

      footer_tagline: 'Perfection created with coffee beans. Roasted in Tbilisi, Georgia — branches in Georgia & USA.',
      footer_explore: 'Explore',
      footer_contact: 'Contact',
      footer_hq: '29 Catholicos Abraham I St, Tbilisi',
      footer_follow: 'Channels',
      footer_store: 'Official Online Store',
      footer_certs: 'ISO 22000 · HACCP · Kosher · FDA · SCA & ICO Member',

      mob_call: 'Call',
      mob_locations: 'Locations',

      bag_title: 'Your Coffee Bag',
      bag_total: 'Estimated Total',
      bag_note: 'Order directly with our Tbilisi team by phone or email, or copy your list in one tap.',
      bag_copy: 'Copy Order List',
      bag_call: 'Call Tbilisi',
      bag_email: 'Email Order',
      bag_empty: 'Your bag is empty. Add any coffee or machine from the catalog to build an instant order list.',

      inq_title: 'HORECA & Wholesale Inquiry',
      inq_sub: 'Tell us about your café, hotel, office, or retail store. Our Tbilisi team replies directly from info@bb-company.com.',
      inq_name_label: 'Your Name',
      inq_type_label: 'Partnership Type',
      inq_opt_horeca: 'HO.RE.CA. (Café / Restaurant / Hotel)',
      inq_opt_wholesale: 'Wholesale (10 kg & Retail Networks)',
      inq_opt_office: 'Office Coffee & Machines',
      inq_contact_label: 'Phone or Email',
      inq_msg_label: 'What are you looking for?',
      inq_submit: 'Prepare Inquiry',
      inq_ready: 'Inquiry Ready',
      inq_send_email: 'Send via Email (info@bb-company.com)',

      toast_added: 'Added to your coffee bag',
      toast_copied_addr: 'Address copied to clipboard',
      toast_copied_order: 'Order list copied to clipboard',
      toast_empty_bag: 'Add at least one item first'
    },

    ka: {
      skip: 'გადასვლა მთავარ შინაარსზე',
      nav_story: 'ისტორია',
      nav_collection: 'ყავა და მაღაზია',
      nav_horeca: 'ჰორეკა',
      nav_locations: 'ფილიალები',
      nav_bag: 'ჩანთა',

      hero_eyebrow: 'თბილისის საწარმო · 1998 წლიდან · საქართველო და აშშ',
      hero_title: 'სრულყოფილება, შექმნილი ყავის მარცვლებით.',
      hero_sub: 'მოხალვის იტალიური ტრადიცია, ევროპული ლაბორატორიების რეცეპტები და ავტომატიზებული წარმოება თბილისში — ჩვენი კაფეებიდან საქართველოსა და მსოფლიოს ბაზრებზე.',
      hero_cta_shop: 'იხილეთ ყავა და ფასები',
      hero_cta_visit: 'ჩვენი 3 მისამართი თბილისში',
      proof_1: 'იტალიური ესპრესოს სათავე',
      proof_2: 'საკუთარი საწარმო თბილისში',
      proof_3: 'საერთაშორისო წევრობა',
      proof_4: 'HACCP · Kosher · FDA',

      story_eyebrow: 'ჩვენ შესახებ · შპს „ბბ კომპანი“',
      story_title: 'იტალიური ხელობა, მოხალული თბილისის გულში.',
      story_p1: 'ჩვენი ისტორია 1998 წელს დაიწყო, როდესაც დამფუძნებელმა ალექსანდრე ბერიძემ იტალიაში ესპრესოს კულტურა აღმოაჩინა და საქართველოში პრემიუმ იტალიური ყავისა და აღჭურვილობის პირველი იმპორტიორი კომპანია შექმნა.',
      story_p2: '2015 წელს „ბბ კომპანიმ“ თბილისში ყავის საკუთარი თანამედროვე საწარმო გახსნა და ბრენდი „მონდო“ დააარსა. დღეს Caffe Mondo საერთაშორისო ოჯახური ბრენდია ფილიალებით საქართველოსა და აშშ-ში.',
      forbes_quote: '„მონდოში ჰოლანდიელი და იტალიელი ტექნოლოგები ძველ ტრადიციებს თანამედროვე ტექნოლოგიებთან აერთიანებენ. ბრენდის სახელიც იტალიური სიტყვიდან მოდის და „სამყაროს“ ნიშნავს.“',
      forbes_source: 'Forbes Georgia — სრული სტატია ↗',
      story_caption: 'კლასიკი, გოლდი და პრემიუმი — მოხალული და შეფუთული თბილისში.',
      lab_caption: 'საცდელი მოხალვა და დეგუსტაცია',
      factory_caption: 'თბილისის ავტომატიზებული შეფუთვის ხაზი',

      pillar1_title: 'მოხალვა იტალიური წესით',
      pillar1_text: 'მონდოს რეცეპტებისა და არომატების შექმნაში იტალიური და ჰოლანდიური ყავის ორი უმსხვილესი ლაბორატორია მონაწილეობს.',
      pillar2_title: 'ორმაგი წმენდის ავტომატური ციკლი',
      pillar2_text: 'მწვანე მარცვალი მოხალვამდე იწმინდება, ინდივიდუალური რეჟიმით იხალება, გრილდება და შეფუთვამდე მეორედაც სუფთავდება.',
      pillar3_title: 'სამფენოვანი არომატის დაცვა',
      pillar3_text: 'იტალიური და იაპონური სამფენოვანი შეფუთვა სრულად ინარჩუნებს გემოსა და არომატს — ISO 22000, HACCP, Kosher და FDA სტანდარტებით.',

      cat_eyebrow: 'მონდოს ოფიციალური კატალოგი · ფასები ლარში (₾)',
      cat_title: 'ახლად მოხალული ყავა სახლისა და ბარისთვის.',
      cat_intro: 'აირჩიეთ კატეგორია, დაამატეთ სასურველი პროდუქტები ჩანთაში ჯამის სანახავად და შეუკვეთეთ ტელეფონით, ელფოსტით ან ონლაინ მაღაზიაში.',
      tab_all: 'ყველა პროდუქტი',
      tab_beans: 'მარცვალი',
      tab_ground: 'დაფქული ყავა',
      tab_drip: 'დრიპი',
      tab_capsules: 'კაფსულები',
      tab_machines: 'აპარატები',
      btn_add: '+ ჩანთაში',
      btn_quote: 'ფასის მოთხოვნა',
      price_quote: 'ჰორეკა შეთავაზება',

      ledger_title: 'ასევე ხელმისაწვდომია ჩვენს საწარმოსა და ჩაის ხაზში',
      ledger_shop_link: 'სრული კატალოგი mondo.ge-ზე ↗',

      partners_label: 'ოფიციალური ტექნიკისა და სასმელების პარტნიორები',
      horeca_eyebrow: 'ბიზნესი და პარტნიორობა',
      horeca_title: 'საიმედო პარტნიორი კაფეების, სასტუმროებისა და ქსელებისთვის.',
      horeca_intro: 'მართავთ კაფეს, სასტუმროს, ოფისს თუ სავაჭრო ქსელს — ჩვენი გუნდი თბილისში უზრუნველყოფს ყავას, პროფესიონალურ ტექნიკასა და ტექნიკურ სერვისს.',
      div1_title: 'ჰორეკა (HO.RE.CA.)',
      div1_text: 'უმაღლესი ხარისხის ყავის ნაზავები, პროფესიონალური იტალიური ყავის აპარატები და საფქვავები, ბრენდირებული ჭურჭელი, სერვისი და ბარისტების ტრენინგი.',
      div2_title: 'საცალო და სახლი',
      div2_text: '100% არაბიკას მარცვლები, ერთჯერადი დრიპ-ყავა, Nespresso®-თან თავსებადი კაფსულები და კომპაქტური აპარატები ყოველდღიური სიამოვნებისთვის.',
      div3_title: 'საბითუმო ქსელები',
      div3_text: 'სტაბილური მომარაგება მსხვილი სავაჭრო ქსელებისთვის როგორც საცალო შეფუთვაში, ისე სპეციალურ 10 კგ-იან საბითუმო ტარაში.',
      horeca_cta: 'ბიზნეს კონსულტაციის მოთხოვნა',

      loc_eyebrow: 'გვეწვიეთ თბილისში',
      loc_title: 'სამი სივრცე დეგუსტაციის, შეძენისა და შეხვედრისთვის.',
      loc_hint: 'აირჩიეთ სასურველი ფილიალი რუკის გადასართველად, მისამართის დასაკოპირებლად ან დასარეკად.',
      btn_copy_addr: 'მისამართის კოპირება',
      btn_directions: 'Google Maps-ში გახსნა ↗',

      footer_tagline: 'სრულყოფილება, შექმნილი ყავის მარცვლებით. წარმოებულია თბილისში — ფილიალები საქართველოსა და აშშ-ში.',
      footer_explore: 'ნავიგაცია',
      footer_contact: 'კონტაქტი',
      footer_hq: 'კათოლიკოს აბრაჰამ I-ის ქ. #29, თბილისი',
      footer_follow: 'არხები',
      footer_store: 'ოფიციალური ონლაინ მაღაზია',
      footer_certs: 'ISO 22000 · HACCP · Kosher · FDA · SCA და ICO წევრი',

      mob_call: 'დარეკვა',
      mob_locations: 'ფილიალები',

      bag_title: 'თქვენი ყავის ჩანთა',
      bag_total: 'სავარაუდო ჯამი',
      bag_note: 'შეუკვეთეთ პირდაპირ თბილისის გუნდს ტელეფონით, ელფოსტით ან დააკოპირეთ სია ერთი შეხებით.',
      bag_copy: 'შეკვეთის სიის კოპირება',
      bag_call: 'დარეკვა',
      bag_email: 'ელფოსტა',
      bag_empty: 'ჩანთა ცარიელია. დაამატეთ ყავა ან აპარატი კატალოგიდან შეკვეთის სიის შესადგენად.',

      inq_title: 'ჰორეკა და საბითუმო მოთხოვნა',
      inq_sub: 'მოგვწერეთ თქვენი კაფეს, სასტუმროს, ოფისის ან მაღაზიის შესახებ. ჩვენი გუნდი გიპასუხებთ info@bb-company.com-დან.',
      inq_name_label: 'თქვენი სახელი',
      inq_type_label: 'პარტნიორობის ტიპი',
      inq_opt_horeca: 'ჰორეკა (კაფე / რესტორანი / სასტუმრო)',
      inq_opt_wholesale: 'საბითუმო (10 კგ და სავაჭრო ქსელები)',
      inq_opt_office: 'ოფისის ყავა და აპარატები',
      inq_contact_label: 'ტელეფონი ან ელფოსტა',
      inq_msg_label: 'რით შეგვიძლია დაგეხმაროთ?',
      inq_submit: 'მოთხოვნის მომზადება',
      inq_ready: 'მოთხოვნა მზადაა',
      inq_send_email: 'გაგზავნა ელფოსტით (info@bb-company.com)',

      toast_added: 'დაემატა ყავის ჩანთაში',
      toast_copied_addr: 'მისამართი დაკოპირდა',
      toast_copied_order: 'შეკვეთის სია დაკოპირდა',
      toast_empty_bag: 'ჯერ დაამატეთ მინიმუმ ერთი პროდუქტი'
    }
  };

  /* ------------------------------------------------------------------------
     2. REAL MONDO.GE PRODUCT CATALOG (14 DISTINCT STUDIO PHOTOS, EXACT GEL PRICES)
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: 'espresso-beans',
      cat: 'beans',
      price: 13.00,
      img: 'assets/prod-espresso.jpg',
      name: { en: 'Espresso Whole Beans', ka: 'ესპრესო — მარცვალი' },
      badge: { en: '100% Arabica', ka: '100% არაბიკა' },
      meta: { en: '200g · Medium Roast', ka: '200 გრ · საშუალო მოხალვა' },
      desc: {
        en: 'Classic Italian-style medium-roasted Arabica beans crafted for rich espresso crema and balanced body.',
        ka: 'ტრადიციული იტალიური წესით მოხალული 100% არაბიკას მარცვლები მდიდარი კრემითა და დაბალანსებული გემოთი.'
      }
    },
    {
      id: 'colombia-beans',
      cat: 'beans',
      price: 13.00,
      img: 'assets/prod-colombia.jpg',
      name: { en: 'Colombia Single Origin', ka: 'კოლუმბია — მარცვალი' },
      badge: { en: '100% Arabica', ka: '100% არაბიკა' },
      meta: { en: '200g · Medium Roast', ka: '200 გრ · საშუალო მოხალვა' },
      desc: {
        en: 'Single-origin Colombian Arabica with velvety sweetness, roasted cacao, and gentle caramel notes.',
        ka: 'კოლუმბიური 100% არაბიკა რბილი სხეულით, კაკაოსა და ნაზი კარამელის არომატული ნოტებით.'
      }
    },
    {
      id: 'brasil-beans',
      cat: 'beans',
      price: 13.00,
      img: 'assets/prod-brasil.jpg',
      name: { en: 'Brasil Single Origin', ka: 'ბრაზილია — მარცვალი' },
      badge: { en: '100% Arabica', ka: '100% არაბიკა' },
      meta: { en: '200g · Medium Roast', ka: '200 გრ · საშუალო მოხალვა' },
      desc: {
        en: 'Low-acidity Brazilian Arabica with toasted hazelnut warmth and smooth everyday drinkability.',
        ka: 'დაბალი მჟავიანობის ბრაზილიური არაბიკა მოხალული თხილისა და რბილი, დაბალანსებული გემოთი.'
      }
    },
    {
      id: 'super-espresso',
      cat: 'beans',
      price: 75.00,
      img: 'assets/prod-super-espresso.jpg',
      name: { en: 'Super Espresso 1 kg', ka: 'სუპერ ესპრესო 1 კგ' },
      badge: { en: 'Barista Roast', ka: 'ბარისტას ხაზი' },
      meta: { en: '1000g · Espresso Machines', ka: '1000 გრ · აპარატებისთვის' },
      desc: {
        en: 'Full-kilogram Italian espresso blend tailored for high-volume cafés, offices, and home automatic machines.',
        ka: '1-კილოგრამიანი იტალიური ესპრესოს ნაზავი პროფესიონალური, საოფისე და საოჯახო ყავის აპარატებისთვის.'
      }
    },
    {
      id: 'turkish-exclusive',
      cat: 'ground',
      price: 13.00,
      img: 'assets/prod-turkish.jpg',
      name: { en: 'Turkish Coffee Exclusive', ka: 'თურქული ყავა — ექსკლუზივი' },
      badge: { en: 'Finely Ground', ka: 'წმინდად დაფქული' },
      meta: { en: '200g · 100% Arabica', ka: '200 გრ · 100% არაბიკა' },
      desc: {
        en: 'Ultra-finely ground Arabica with natural caramel sweetness and smoked-nut depth for cezve brewing.',
        ka: 'განსაკუთრებით წმინდად დაფქული 100% არაბიკა კარამელის სიტკბოთი და მოხალული თხილის ნოტებით ჯეზვესთვის.'
      }
    },
    {
      id: 'moka-ground',
      cat: 'ground',
      price: 13.00,
      img: 'assets/prod-moka.jpg',
      name: { en: 'Moka Ground Coffee', ka: 'მოკა — დაფქული ყავა' },
      badge: { en: '100% Arabica', ka: '100% არაბიკა' },
      meta: { en: '200g · Stovetop Moka', ka: '200 გრ · მოკა-ყავადანისთვის' },
      desc: {
        en: 'Precision-calibrated grind for Italian stovetop moka pots, delivering syrupy aroma without bitterness.',
        ka: 'სპეციალურად იტალიური მოკა-ყავადანისთვის დაკალიბრებული დაფქვა მდიდარი, არომატული ფინჯნისთვის.'
      }
    },
    {
      id: 'filter-ground',
      cat: 'ground',
      price: 13.00,
      img: 'assets/prod-filter.jpg',
      name: { en: 'Filter Coffee Ground', ka: 'ფილტრის ყავა — დაფქული' },
      badge: { en: '100% Arabica', ka: '100% არაბიკა' },
      meta: { en: '200g · Pour-Over / Drip', ka: '200 გრ · ფილტრი / პურ-ოვერი' },
      desc: {
        en: 'Clean, aromatic medium grind suited for V60 pour-over, Chemex, and electric filter brewers.',
        ka: 'სუფთა და არომატული საშუალო დაფქვა ფილტრის ყავის აპარატებისა და პურ-ოვერის მომზადებისთვის.'
      }
    },
    {
      id: 'drip-ethiopia',
      cat: 'drip',
      price: 13.00,
      img: 'assets/prod-drip-ethiopia.jpg',
      name: { en: 'Ethiopia Drip Coffee', ka: 'ეთიოპია — დრიპ ყავა' },
      badge: { en: '10 Single-Serve Bags', ka: '10 ერთჯერადი პაკეტი' },
      meta: { en: '100g (10 × 10g) · 100% Arabica', ka: '100 გრ (10 × 10 გრ) · არაბიკა' },
      desc: {
        en: 'Brew fresh Ethiopian pour-over anywhere in 90 seconds — just hang over your mug and pour hot water.',
        ka: 'მოამზადეთ ეთიოპიური ფილტრის ყავა 90 წამში ნებისმიერ ადგილას — დაამაგრეთ ჭიქაზე და დაასხით ცხელი წყალი.'
      }
    },
    {
      id: 'drip-costarica',
      cat: 'drip',
      price: 13.00,
      img: 'assets/prod-drip-costarica.jpg',
      name: { en: 'Costa Rica Drip Coffee', ka: 'კოსტა რიკა — დრიპ ყავა' },
      badge: { en: '10 Single-Serve Bags', ka: '10 ერთჯერადი პაკეტი' },
      meta: { en: '100g (10 × 10g) · Medium Roast', ka: '100 გრ (10 × 10 გრ) · საშუალო' },
      desc: {
        en: 'Bright, clean Central American cup in convenient hanging-ear drip filters for office or travel.',
        ka: 'სუფთა, ცოცხალი ცენტრალურამერიკული გემო მოსახერხებელ ერთჯერად ფილტრებში ოფისისა და მოგზაურობისთვის.'
      }
    },
    {
      id: 'drip-sakura',
      cat: 'drip',
      price: 13.00,
      img: 'assets/prod-drip-sakura.jpg',
      name: { en: 'Sakura Drip Coffee', ka: 'საკურა — დრიპ ყავა' },
      badge: { en: '10 Single-Serve Bags', ka: '10 ერთჯერადი პაკეტი' },
      meta: { en: '100g (10 × 10g) · Signature Blend', ka: '100 გრ (10 × 10 გრ) · სპეციალური' },
      desc: {
        en: 'Delicate floral-inspired Mondo drip edition crafted with Japanese single-serve packaging technology.',
        ka: 'ნაზი არომატული დრიპ-სერია იაპონური ერთჯერადი შეფუთვის ტექნოლოგიით.'
      }
    },
    {
      id: 'capsule-guatemala',
      cat: 'capsules',
      price: 15.00,
      img: 'assets/prod-capsule-guatemala.jpg',
      name: { en: 'Mondo Guatemala Capsules', ka: 'მონდო კაფსულა — გვატემალა' },
      badge: { en: 'Nespresso® Compatible', ka: 'Nespresso® თავსებადი' },
      meta: { en: '10 Aluminum Capsules · 55g', ka: '10 ალუმინის კაფსულა · 55 გრ' },
      desc: {
        en: 'Airtight aluminum capsules filled with freshly roasted Guatemalan Arabica for rich crema at home.',
        ka: 'ჰერმეტული ალუმინის კაფსულები ახლად მოხალული გვატემალას არაბიკით სახლში იდეალური ესპრესოსთვის.'
      }
    },
    {
      id: 'capsule-colombia',
      cat: 'capsules',
      price: 15.00,
      img: 'assets/prod-capsule-colombia.jpg',
      name: { en: 'Mondo Colombia Capsules', ka: 'მონდო კაფსულა — კოლუმბია' },
      badge: { en: 'Nespresso® Compatible', ka: 'Nespresso® თავსებადი' },
      meta: { en: '10 Aluminum Capsules · 55g', ka: '10 ალუმინის კაფსულა · 55 გრ' },
      desc: {
        en: 'Smooth Colombian single-origin espresso sealed in recyclable aluminum capsules — also available in Brasil & Costa Rica.',
        ka: 'კოლუმბიური ერთჯერადი წარმოშობის ესპრესო ალუმინის კაფსულებში — ასევე ბრაზილიისა და კოსტა რიკას არჩევანით.'
      }
    },
    {
      id: 'machine-aroma-pro',
      cat: 'machines',
      price: 399.00,
      img: 'assets/prod-aroma-pro.jpg',
      name: { en: 'Mondo “AROMA PRO” Machine', ka: 'კაფსულის აპარატი „AROMA PRO“' },
      badge: { en: 'Home & Office', ka: 'სახლი და ოფისი' },
      meta: { en: 'Compact Capsule Brewer · Matte Black', ka: 'კაფსულის აპარატი · მატ შავი' },
      desc: {
        en: 'Sleek Mondo-branded capsule coffee machine with one-touch espresso, lungo, and hot-water presets.',
        ka: 'მონდოს ელეგანტური კაფსულის აპარატი ესპრესოს, ლუნგოსა და ცხელი წყლის ერთი შეხებით მოსამზადებლად.'
      }
    },
    {
      id: 'machine-mahlkonig',
      cat: 'machines',
      price: null,
      img: 'assets/prod-mahlkonig-e65s.png',
      name: { en: 'Mahlkönig E65S Grinder', ka: 'Mahlkönig E65S საფქვავი' },
      badge: { en: 'HORECA Commercial', ka: 'ჰორეკა პროფესიონალური' },
      meta: { en: 'Official Partner · Technical Service', ka: 'ოფიციალური პარტნიორი · სერვისი' },
      desc: {
        en: 'World-standard commercial espresso grinder supplied with warranty, installation, and service across Georgia.',
        ka: 'მსოფლიო სტანდარტის პროფესიონალური ესპრესოს საფქვავი გარანტიით, მონტაჟითა და სერვისით საქართველოში.'
      }
    }
  ];

  /* ------------------------------------------------------------------------
     3. EXTENDED CATALOG LEDGER (REAL MONDO.GE PRICES)
     ------------------------------------------------------------------------ */
  const LEDGER = [
    {
      heading: { en: 'Finely Ground 100g & Value Packs', ka: 'წმინდად დაფქული 100 გრ და ნაკრებები' },
      rows: [
        { name: { en: 'Mondo Classic (100g)', ka: 'მონდო კლასიკი (100 გრ)' }, price: '3.10 ₾' },
        { name: { en: 'Mondo Gold (100g)', ka: 'მონდო გოლდი (100 გრ)' }, price: '3.80 ₾' },
        { name: { en: 'Mondo Premium (100g)', ka: 'მონდო პრემიუმი (100 გრ)' }, price: '3.95 ₾' },
        { name: { en: 'Traditional Beans / Ground', ka: 'ტრადიციული — მარცვალი / დაფქული' }, price: '35.00 ₾' },
        { name: { en: '3 × 200g Pack (Mix / Colombia / Brasil)', ka: 'ნაკრები 3 × 200 გრ (მიქსი / კოლუმბია / ბრაზილია)' }, price: '37.00 ₾' },
        { name: { en: 'Autograph Whole Beans', ka: 'ავტოგრაფი — მარცვალი' }, price: '55.00 ₾' }
      ]
    },
    {
      heading: { en: 'Loose-Leaf & Bagged Tea', ka: 'ფოთლოვანი და ერთჯერადი ჩაი' },
      rows: [
        { name: { en: 'Darjeeling / Peppermint / Camomile (25 bags)', ka: 'დარჯილინგი / პიტნა / გვირილა (25 პაკეტი)' }, price: '16.00 ₾' },
        { name: { en: 'Earl Grey / Mesmer Klassik Black (150g)', ka: 'ერლ გრეი / შავი ჩაი (150 გრ)' }, price: '19.00 ₾' },
        { name: { en: 'Green Tea Loose Leaf (150g)', ka: 'მწვანე ფოთლოვანი ჩაი (150 გრ)' }, price: '22.80 ₾' },
        { name: { en: 'Green Darjeeling / English Breakfast', ka: 'მწვანე დარჯილინგი / ინგლისური საუზმე' }, price: '23.00 ₾' },
        { name: { en: 'Wild Berries / Rooibos Vanilla / Passion of Herbs', ka: 'ველური კენკრა / როიბოსი ვანილით / ბალახების მიქსი' }, price: '23.00 ₾' }
      ]
    },
    {
      heading: { en: 'Additional Machines & Illy Capsules', ka: 'დამატებითი აპარატები და Illy კაფსულები' },
      rows: [
        { name: { en: 'Pepita Moka Pot', ka: 'მოკა-ყავადანი Pepita' }, price: '23.00 – 39.00 ₾' },
        { name: { en: 'Illy iperEspresso / Lungo / Decaf', ka: 'Illy iperEspresso / ლუნგო / უკოფეინო' }, price: '36.00 ₾' },
        { name: { en: 'Capsules Machine “AROMA”', ka: 'კაფსულის აპარატი „AROMA“' }, price: '349.00 ₾' },
        { name: { en: 'Illy Y3 Capsule Machine', ka: 'ყავის აპარატი Illy Y3' }, price: '690.00 ₾' },
        { name: { en: 'Saeco Aulika Focus EVO (Office / Café)', ka: 'Saeco Aulika Focus EVO (ავტომატური)' }, price: '5,370.00 ₾' }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     4. REAL 3 TBILISI LOCATIONS (EXACT ADDRESSES, PHONES & EMBEDS FROM MONDO.GE)
     ------------------------------------------------------------------------ */
  const BRANCHES = [
    {
      id: 'factory',
      tag: { en: '01 · Headquarters & Roastery', ka: '01 · ცენტრალური ოფისი და საწარმო' },
      name: { en: 'Main Office, Coffee Factory & Shop', ka: 'ცენტრალური ოფისი, წარმოება და მაღაზია' },
      addr: {
        en: '29 Catholicos Abraham I Street, 0131 Tbilisi, Georgia',
        ka: 'საქართველო, თბილისი 0131, კათოლიკოს აბრაჰამ I-ის ქუჩა #29'
      },
      phoneDisplay: '(+995 32) 298 40 24',
      phoneHref: 'tel:+995322984024',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=29+Catholicos+Abraham+I+Street+Tbilisi+Georgia',
      embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2974.5003429458216!2d44.76503855102021!3d41.79598077842616!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40446e77040554e3%3A0x667d0b39815f7b57!2sMondo!5e0!3m2!1sen!2sus!4v1587206387078!5m2!1sen!2sus'
    },
    {
      id: 'tarkhnishvili',
      tag: { en: '02 · City Center Café', ka: '02 · კაფე ქალაქის ცენტრში' },
      name: { en: 'Tarkhnishvili Coffee Shop', ka: 'ყავის მაღაზია და კაფე — თარხნიშვილი' },
      addr: {
        en: '13a Ivane Tarkhnishvili St, Tbilisi, Georgia',
        ka: 'ივანე თარხნიშვილის ქ. 13ა, თბილისი, საქართველო'
      },
      phoneDisplay: '(+995 32) 298-4024 (+117)',
      phoneHref: 'tel:+995322984024',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=13a+Ivane+Tarkhnishvili+St+Tbilisi+Georgia',
      embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d671.8289798673018!2d44.78306991362272!3d41.70624978047095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40440cd04c5a1593%3A0xee0614b1400188c1!2s13a%20Ivane%20Tarkhnishvili%20St%2C%20T'bilisi%2C%20Georgia!5e0!3m2!1sen!2sus!4v1599786662651!5m2!1sen!2sus"
    },
    {
      id: 'kostava',
      tag: { en: '03 · Showroom & Espresso Bar', ka: '03 · შოურუმი და კაფე' },
      name: { en: 'Kostava Showroom & Coffee Shop', ka: 'შოურუმი და ყავის მაღაზია — კოსტავა' },
      addr: {
        en: '26 Merab Kostava St, Tbilisi, Georgia',
        ka: 'მერაბ კოსტავას ქ. 26, თბილისი, საქართველო'
      },
      phoneDisplay: '(+995 32) 298-4024 (+120)',
      phoneHref: 'tel:+995322984024',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=26+Merab+Kostava+St+Tbilisi+Georgia',
      embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d688.3318248881561!2d44.78665879333633!3d41.706401333614814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40440cd085a2eee3%3A0x56faaff1714ef225!2s26%20Merab%20Kostava%20St%2C%20T'bilisi%2C%20Georgia!5e0!3m2!1sen!2sus!4v1599787126893!5m2!1sen!2sus"
    }
  ];

  /* ------------------------------------------------------------------------
     STATE & DOM REFERENCES
     ------------------------------------------------------------------------ */
  let lang = 'en';
  let activeCat = 'all';
  let activeBranchId = 'factory';
  const bag = new Map(); // id -> qty

  const els = {
    header: document.getElementById('siteHeader'),
    heroImg: document.getElementById('heroImg'),
    menuToggle: document.getElementById('menuToggle'),
    mobileNav: document.getElementById('mobileNav'),
    productGrid: document.getElementById('productGrid'),
    ledgerGrid: document.getElementById('ledgerGrid'),
    branchList: document.getElementById('branchList'),
    branchMap: document.getElementById('branchMap'),
    activeBranchTitle: document.getElementById('activeBranchTitle'),
    activeBranchAddr: document.getElementById('activeBranchAddr'),
    copyAddrBtn: document.getElementById('copyAddrBtn'),
    openMapsLink: document.getElementById('openMapsLink'),
    bagDialog: document.getElementById('bagDialog'),
    bagItems: document.getElementById('bagItems'),
    bagTotal: document.getElementById('bagTotal'),
    bagCount: document.getElementById('bagCount'),
    mobileBagCount: document.getElementById('mobileBagCount'),
    emailOrderLink: document.getElementById('emailOrderLink'),
    copyOrderBtn: document.getElementById('copyOrderBtn'),
    inquiryDialog: document.getElementById('inquiryDialog'),
    inquiryForm: document.getElementById('inquiryForm'),
    inquirySuccess: document.getElementById('inquirySuccess'),
    inquirySummaryText: document.getElementById('inquirySummaryText'),
    inquiryMailto: document.getElementById('inquiryMailto'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;
  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2600);
  }

  function formatGel(amount) {
    return `${amount.toFixed(2)} ₾`;
  }

  /* ------------------------------------------------------------------------
     RENDER CATALOG & LEDGER
     ------------------------------------------------------------------------ */
  function renderProducts() {
    if (!els.productGrid) return;
    const t = I18N[lang];
    const filtered = activeCat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === activeCat);

    els.productGrid.innerHTML = filtered.map(p => {
      const priceText = p.price !== null ? formatGel(p.price) : t.price_quote;
      const btnHtml = p.price !== null
        ? `<button type="button" class="btn-add" data-add-bag="${p.id}">${t.btn_add}</button>`
        : `<button type="button" class="btn-add is-secondary" data-open-quote="${p.id}">${t.btn_quote}</button>`;

      return `
        <article class="product-card" data-tilt-card>
          <div class="product-stage">
            <span class="product-badge">${p.badge[lang]}</span>
            <img src="${p.img}" alt="${p.name[lang]}" loading="lazy" width="600" height="600">
          </div>
          <div class="product-body">
            <div class="product-top">
              <h3 class="product-name">${p.name[lang]}</h3>
              <span class="product-price">${priceText}</span>
            </div>
            <p class="product-desc">${p.desc[lang]}</p>
            <div class="product-foot">
              <span class="product-meta">${p.meta[lang]}</span>
              ${btnHtml}
            </div>
          </div>
        </article>
      `;
    }).join('');

    bindCardTilt();
  }

  function renderLedger() {
    if (!els.ledgerGrid) return;
    els.ledgerGrid.innerHTML = LEDGER.map(group => `
      <div class="ledger-group">
        <h4>${group.heading[lang]}</h4>
        <ul class="ledger-list">
          ${group.rows.map(r => `
            <li class="ledger-row">
              <span>${r.name[lang]}</span>
              <span>${r.price}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    `).join('');
  }

  /* Subtle physical 3D tilt on desktop pointer-fine devices only */
  function bindCardTilt() {
    if (reducedMotion || !finePointer || !els.productGrid) return;
    els.productGrid.querySelectorAll('[data-tilt-card]').forEach(card => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--rx', `${(-y * 4.5).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(x * 4.5).toFixed(2)}deg`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ------------------------------------------------------------------------
     RENDER 3 TBILISI LOCATIONS & LIVE GOOGLE MAP SWITCHER
     ------------------------------------------------------------------------ */
  function renderBranches() {
    if (!els.branchList) return;
    els.branchList.innerHTML = BRANCHES.map(b => {
      const isActive = b.id === activeBranchId;
      return `
        <button type="button" class="branch-card ${isActive ? 'is-active' : ''}" role="tab" aria-selected="${isActive}" data-branch="${b.id}">
          <span class="branch-tag">${b.tag[lang]}</span>
          <span class="branch-name">${b.name[lang]}</span>
          <span class="branch-addr">${b.addr[lang]}</span>
          <span class="branch-phone">${b.phoneDisplay} · info@bb-company.com</span>
        </button>
      `;
    }).join('');

    const current = BRANCHES.find(b => b.id === activeBranchId) || BRANCHES[0];
    if (els.activeBranchTitle) els.activeBranchTitle.textContent = current.name[lang];
    if (els.activeBranchAddr) els.activeBranchAddr.textContent = current.addr[lang];
    if (els.openMapsLink) els.openMapsLink.href = current.mapsUrl;
    if (els.branchMap && els.branchMap.getAttribute('src') !== current.embed) {
      els.branchMap.setAttribute('src', current.embed);
    }
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE COFFEE BAG DRAWER
     ------------------------------------------------------------------------ */
  function buildOrderPlainText() {
    const lines = ['Caffe Mondo Order Request:'];
    let total = 0;
    bag.forEach((qty, id) => {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p || p.price === null) return;
      const lineTotal = p.price * qty;
      total += lineTotal;
      lines.push(`- ${p.name[lang]} × ${qty} = ${formatGel(lineTotal)}`);
    });
    lines.push(`Total: ${formatGel(total)}`);
    return lines.join('\n');
  }

  function renderBag() {
    let count = 0;
    let total = 0;
    const rows = [];

    bag.forEach((qty, id) => {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p || p.price === null) return;
      count += qty;
      total += p.price * qty;
      rows.push(`
        <div class="bag-item">
          <img src="${p.img}" alt="${p.name[lang]}" width="58" height="58">
          <div>
            <div class="bag-item-title">${p.name[lang]}</div>
            <div class="bag-item-sub">${formatGel(p.price)} · ${p.meta[lang]}</div>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty-delta="-1" data-qty-id="${p.id}" aria-label="Decrease quantity">−</button>
            <span>${qty}</span>
            <button type="button" class="qty-btn" data-qty-delta="1" data-qty-id="${p.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `);
    });

    if (els.bagCount) els.bagCount.textContent = String(count);
    if (els.mobileBagCount) els.mobileBagCount.textContent = String(count);
    if (els.bagTotal) els.bagTotal.textContent = formatGel(total);
    if (els.bagItems) {
      els.bagItems.innerHTML = rows.length ? rows.join('') : `<p class="bag-empty">${I18N[lang].bag_empty}</p>`;
    }

    if (els.emailOrderLink) {
      const subject = encodeURIComponent('Caffe Mondo — Coffee Order');
      const body = encodeURIComponent(count ? buildOrderPlainText() : 'Hello Caffe Mondo team,');
      els.emailOrderLink.href = `mailto:info@bb-company.com?subject=${subject}&body=${body}`;
    }
  }

  /* ------------------------------------------------------------------------
     APPLY LANGUAGE (100% FULL PAGE SYNC)
     ------------------------------------------------------------------------ */
  function setLanguage(nextLang) {
    if (!I18N[nextLang]) return;
    lang = nextLang;
    document.documentElement.lang = lang === 'ka' ? 'ka' : 'en';
    document.documentElement.dataset.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(node => {
      const key = node.getAttribute('data-i18n');
      if (I18N[lang][key] !== undefined) {
        node.textContent = I18N[lang][key];
      }
    });

    document.querySelectorAll('[data-set-lang]').forEach(btn => {
      const active = btn.getAttribute('data-set-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    renderProducts();
    renderLedger();
    renderBranches();
    renderBag();
  }

  /* ------------------------------------------------------------------------
     EVENT LISTENERS
     ------------------------------------------------------------------------ */
  // Language toggle
  document.querySelectorAll('[data-set-lang]').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-set-lang')));
  });

  // Category filter tabs
  const tabsWrap = document.getElementById('categoryTabs');
  if (tabsWrap) {
    tabsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      activeCat = btn.getAttribute('data-cat');
      tabsWrap.querySelectorAll('[data-cat]').forEach(b => {
        const isAct = b === btn;
        b.classList.toggle('is-active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
      renderProducts();
    });
  }

  // Product grid delegation (+ Add to Bag / Request Quote)
  if (els.productGrid) {
    els.productGrid.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-add-bag]');
      if (addBtn) {
        const id = addBtn.getAttribute('data-add-bag');
        bag.set(id, (bag.get(id) || 0) + 1);
        renderBag();
        showToast(I18N[lang].toast_added);
        return;
      }
      const quoteBtn = e.target.closest('[data-open-quote]');
      if (quoteBtn && els.inquiryDialog) {
        if (els.inquiryForm) els.inquiryForm.hidden = false;
        if (els.inquirySuccess) els.inquirySuccess.hidden = true;
        els.inquiryDialog.showModal();
      }
    });
  }

  // Bag controls
  const openBag = () => {
    renderBag();
    if (els.bagDialog && !els.bagDialog.open) els.bagDialog.showModal();
  };
  document.getElementById('openBagBtn')?.addEventListener('click', openBag);
  document.getElementById('mobileBagBtn')?.addEventListener('click', openBag);

  if (els.bagItems) {
    els.bagItems.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qty-id]');
      if (!btn) return;
      const id = btn.getAttribute('data-qty-id');
      const delta = Number(btn.getAttribute('data-qty-delta'));
      const next = (bag.get(id) || 0) + delta;
      if (next <= 0) bag.delete(id);
      else bag.set(id, next);
      renderBag();
    });
  }

  els.copyOrderBtn?.addEventListener('click', async () => {
    if (!bag.size) {
      showToast(I18N[lang].toast_empty_bag);
      return;
    }
    try {
      await navigator.clipboard.writeText(buildOrderPlainText());
      showToast(I18N[lang].toast_copied_order);
    } catch {
      showToast(I18N[lang].toast_copied_order);
    }
  });

  // Branch switcher & Copy Address
  if (els.branchList) {
    els.branchList.addEventListener('click', (e) => {
      const card = e.target.closest('[data-branch]');
      if (!card) return;
      activeBranchId = card.getAttribute('data-branch');
      renderBranches();
    });
  }

  els.copyAddrBtn?.addEventListener('click', async () => {
    const current = BRANCHES.find(b => b.id === activeBranchId) || BRANCHES[0];
    try {
      await navigator.clipboard.writeText(current.addr[lang]);
      showToast(I18N[lang].toast_copied_addr);
    } catch {
      showToast(I18N[lang].toast_copied_addr);
    }
  });

  // HORECA Inquiry modal
  document.getElementById('openInquiryBtn')?.addEventListener('click', () => {
    if (!els.inquiryDialog) return;
    if (els.inquiryForm) els.inquiryForm.hidden = false;
    if (els.inquirySuccess) els.inquirySuccess.hidden = true;
    els.inquiryDialog.showModal();
  });

  els.inquiryForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(els.inquiryForm);
    const name = String(fd.get('name') || '').trim();
    const division = String(fd.get('division') || 'HORECA');
    const contact = String(fd.get('contact') || '').trim();
    const message = String(fd.get('message') || '').trim();

    if (!name || !contact) {
      els.inquiryForm.reportValidity();
      return;
    }

    const summary = `${division} · ${name} (${contact})${message ? ' — ' + message : ''}`;
    if (els.inquirySummaryText) els.inquirySummaryText.textContent = summary;
    if (els.inquiryMailto) {
      const subj = encodeURIComponent(`Caffe Mondo ${division} Inquiry — ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nDivision: ${division}\nContact: ${contact}\n\n${message}`);
      els.inquiryMailto.href = `mailto:info@bb-company.com?subject=${subj}&body=${body}`;
    }
    els.inquiryForm.hidden = true;
    if (els.inquirySuccess) els.inquirySuccess.hidden = false;
  });

  // Dialog close buttons & backdrop click
  document.querySelectorAll('[data-close-dialog]').forEach(btn => {
    btn.addEventListener('click', () => {
      const dlg = document.getElementById(btn.getAttribute('data-close-dialog'));
      dlg?.close();
    });
  });

  [els.bagDialog, els.inquiryDialog].forEach(dlg => {
    dlg?.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close();
    });
  });

  // Mobile nav toggle
  els.menuToggle?.addEventListener('click', () => {
    const isOpen = els.menuToggle.getAttribute('aria-expanded') === 'true';
    els.menuToggle.setAttribute('aria-expanded', String(!isOpen));
    if (els.mobileNav) els.mobileNav.hidden = isOpen;
  });

  els.mobileNav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      els.mobileNav.hidden = true;
      els.menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  /* ------------------------------------------------------------------------
     SCROLL HEADER, SUBTLE HERO PARALLAX & INTERSECTION OBSERVER REVEALS
     ------------------------------------------------------------------------ */
  let scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      els.header?.classList.toggle('is-scrolled', y > 28);
      if (!reducedMotion && els.heroImg && y < window.innerHeight * 1.15) {
        els.heroImg.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
      }
      scrollTicking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!reducedMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     INIT
     ------------------------------------------------------------------------ */
  renderProducts();
  renderLedger();
  renderBranches();
  renderBag();
})();
