/* Luma — product catalogue
   Images: royalty-free photography from Unsplash (unsplash.com/license). */
(function () {
  const img = (id) => 'https://images.unsplash.com/photo-' + id;

  const SIZES = {
    apparel: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    waist: ['28', '30', '32', '34', '36', '38'],
    shoes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    socks: ['S (UK 3–5)', 'M (UK 6–8)', 'L (UK 9–12)'],
    one: ['One Size'],
  };

  const C = {
    white: { name: 'White', hex: '#FFFFFF' },
    offwhite: { name: 'Off-White', hex: '#F2EFE8' },
    black: { name: 'Black', hex: '#0A0A0A' },
    grey: { name: 'Grey Marl', hex: '#9B9B9B' },
    charcoal: { name: 'Charcoal', hex: '#3A3A3A' },
    navy: { name: 'Navy', hex: '#1F2A44' },
    blue: { name: 'Blue', hex: '#3E6FB5' },
    sky: { name: 'Sky Blue', hex: '#9CC3E6' },
    indigo: { name: 'Indigo', hex: '#2C3E66' },
    lightwash: { name: 'Light Wash', hex: '#A9BED6' },
    lilac: { name: 'Lilac', hex: '#B9A5F3' },
    sage: { name: 'Sage', hex: '#A8B89A' },
    olive: { name: 'Olive', hex: '#6B6B3A' },
    pink: { name: 'Pink', hex: '#F2B8C6' },
    red: { name: 'Red', hex: '#C8352E' },
    orange: { name: 'Orange', hex: '#E8743B' },
    yellow: { name: 'Yellow', hex: '#F2CB3A' },
    brown: { name: 'Mocha', hex: '#7A5A44' },
    tan: { name: 'Tan', hex: '#C49A6C' },
    green: { name: 'Forest', hex: '#2F5D46' },
    maroon: { name: 'Maroon', hex: '#6E2333' },
  };

  const CATEGORIES = [
    { slug: 't-shirts', name: 'T-Shirts', blurb: 'Everyday essentials, cut clean.' },
    { slug: 'shirts', name: 'Shirts', blurb: 'Smart enough for the city, easy enough for the weekend.' },
    { slug: 'pants', name: 'Pants', blurb: 'Joggers, track pants and cargos that move with you.' },
    { slug: 'jeans', name: 'Jeans', blurb: 'Denim with a little stretch where it counts.' },
    { slug: 'shoes', name: 'Shoes', blurb: 'Runners, trainers and everyday sneakers.' },
    { slug: 'socks', name: 'Socks', blurb: 'Cushioned, breathable, built to last.' },
    { slug: 'hoodies', name: 'Hoodies & Sweatshirts', blurb: 'Heavyweight fleece for warm-ups and wind-downs.' },
    { slug: 'jackets', name: 'Jackets', blurb: 'Shells, puffers and windbreakers for every forecast.' },
    { slug: 'shorts', name: 'Shorts', blurb: 'Run, train, play — in comfort.' },
    { slug: 'activewear', name: 'Activewear', blurb: 'Leggings, bras and tops for the studio.' },
    { slug: 'bags', name: 'Bags', blurb: 'Duffels, totes and packs for the daily carry.' },
    { slug: 'caps', name: 'Caps', blurb: 'Lightweight caps for sun, sweat and style.' },
  ];

  const CARE = {
    cotton: 'Machine wash cold with similar colours. Do not bleach. Tumble dry low. Warm iron inside out.',
    tech: 'Machine wash cold on gentle. Do not use fabric softener. Line dry. Do not iron or dry clean.',
    denim: 'Wash inside out in cold water. Wash sparingly to keep the colour. Line dry. Warm iron if needed.',
    linen: 'Machine wash cold on gentle. Line dry in shade. Iron while slightly damp.',
    shoes: 'Wipe clean with a damp cloth and mild soap. Air dry away from direct heat. Do not machine wash.',
    socks: 'Machine wash warm, inside out. Tumble dry low. Do not iron.',
    fleece: 'Machine wash cold, inside out. Tumble dry low. Do not iron prints.',
    shell: 'Machine wash cold, close all zips. Line dry. Do not dry clean or iron.',
    bag: 'Spot clean with a damp cloth. Air dry. Do not machine wash.',
    cap: 'Hand wash cold. Reshape and air dry. Do not tumble dry.',
  };

  // price = MRP, sale = discounted price (or null)
  const P = [
    // ---------- T-SHIRTS ----------
    { id: 'core-crew-tee', name: 'Core Crew Tee', cat: 't-shirts', price: 1499, sale: null,
      images: [img('1581655353564-df123a1eb820'), img('1521572163474-6864f9cf17ab')],
      desc: 'Our everyday crew neck in soft, mid-weight combed cotton. A clean, structured shape that keeps its form wash after wash.',
      sizes: SIZES.apparel, colors: [C.white, C.black, C.grey], material: '100% combed cotton, 180 GSM', fit: 'Regular fit', care: CARE.cotton, stock: true, tags: ['best'] },
    { id: 'pace-dri-tech-tee', name: 'Pace Dri-Tech Tee', cat: 't-shirts', price: 1799, sale: 1439,
      images: [img('1618354691373-d851c5c3a990'), img('1618453292459-53424b66bb6a')],
      desc: 'A quick-dry training tee that wicks sweat and dries fast. Flatlock seams stop chafing on long runs.',
      sizes: SIZES.apparel, colors: [C.black, C.navy, C.lilac], material: '88% recycled polyester, 12% elastane', fit: 'Slim fit', care: CARE.tech, stock: true, tags: ['best'] },
    { id: 'studio-heavyweight-tee', name: 'Studio Heavyweight Tee', cat: 't-shirts', price: 1999, sale: null,
      images: [img('1778671394516-8270eac13c42'), img('1622445275463-afa2ab738c34')],
      desc: 'A boxy, heavyweight tee with a dropped shoulder and a ribbed neck that holds its shape. Made for layering.',
      sizes: SIZES.apparel, colors: [C.offwhite, C.black, C.sage], material: '100% organic cotton, 240 GSM', fit: 'Relaxed fit', care: CARE.cotton, stock: true, tags: ['new'] },
    { id: 'organic-tee-two-pack', name: 'Organic Tee Two-Pack', cat: 't-shirts', price: 2499, sale: 1999,
      images: [img('1759572095384-1a7e646d0d4f'), img('1759572095317-3a96f9a98e2b')],
      desc: 'Two everyday tees in GOTS-certified organic cotton: one black, one sage. Soft from day one.',
      sizes: SIZES.apparel, colors: [{ name: 'Black + Sage', hex: '#55604D' }], material: '100% GOTS organic cotton, 170 GSM', fit: 'Regular fit', care: CARE.cotton, stock: true, tags: ['new'] },
    { id: 'base-long-sleeve-tee', name: 'Base Long Sleeve Tee', cat: 't-shirts', price: 1899, sale: null,
      images: [img('1620799140408-edc6dcb6d633'), img('1622445275576-721325763afe')],
      desc: 'A long-sleeve base layer with thumb-loop cuffs and a brushed inside for cool morning runs.',
      sizes: SIZES.apparel, colors: [C.white, C.charcoal], material: '60% cotton, 40% recycled polyester', fit: 'Slim fit', care: CARE.cotton, stock: false, tags: [] },

    // ---------- SHIRTS ----------
    { id: 'oxford-button-down', name: 'Oxford Button-Down Shirt', cat: 'shirts', price: 2799, sale: null,
      images: [img('1602810316693-3667c854239a'), img('1620012253295-c15cc3e65df4')],
      desc: 'A classic Oxford with a soft-roll button-down collar. Garment-washed so it feels lived-in from the first wear.',
      sizes: SIZES.apparel, colors: [C.sky, C.white], material: '100% cotton Oxford weave', fit: 'Regular fit', care: CARE.cotton, stock: true, tags: ['best'] },
    { id: 'linen-resort-shirt', name: 'Linen Resort Shirt', cat: 'shirts', price: 3299, sale: 2639,
      images: [img('1602810318383-e386cc2a3ccf'), img('1621072156002-e2fccdc0b176')],
      desc: 'An airy camp-collar shirt in European linen. Light and breathable for humid days.',
      sizes: SIZES.apparel, colors: [C.white, C.sage], material: '100% European linen', fit: 'Relaxed fit', care: CARE.linen, stock: true, tags: ['new'] },
    { id: 'check-flannel-overshirt', name: 'Check Flannel Overshirt', cat: 'shirts', price: 3499, sale: null,
      images: [img('1611312449412-6cefac5dc3e4'), img('1642764873654-9eef0467b342')],
      desc: 'A brushed-flannel overshirt with two chest pockets. Wear it buttoned up or open over a tee.',
      sizes: SIZES.apparel, colors: [{ name: 'Black / Grey Check', hex: '#4A4A4A' }], material: '100% brushed cotton flannel', fit: 'Relaxed fit', care: CARE.cotton, stock: true, tags: [] },
    { id: 'stripe-poplin-shirt', name: 'Stripe Poplin Shirt', cat: 'shirts', price: 2599, sale: null,
      images: [img('1594938291221-94f18cbb5660'), img('1603252110481-7ba873bf42ab')],
      desc: 'A crisp poplin shirt with a fine stripe and a little stretch, so it moves with you from desk to dinner.',
      sizes: SIZES.apparel, colors: [{ name: 'Blue Stripe', hex: '#7D9CC9' }, { name: 'Lilac Stripe', hex: '#C8B8F0' }], material: '97% cotton, 3% elastane poplin', fit: 'Slim fit', care: CARE.cotton, stock: true, tags: [] },

    // ---------- PANTS ----------
    { id: 'cloud-fleece-jogger', name: 'Cloud Fleece Jogger', cat: 'pants', price: 2799, sale: 2239,
      images: [img('1588117260148-b47818741c74'), img('1789110520164-2389992e5d0f')],
      desc: 'Our softest jogger in brushed-back fleece, with a tapered leg, ribbed cuffs and deep zip pockets.',
      sizes: SIZES.apparel, colors: [C.grey, C.black, C.navy], material: '80% cotton, 20% recycled polyester fleece, 320 GSM', fit: 'Tapered fit', care: CARE.fleece, stock: true, tags: ['best'] },
    { id: 'aero-track-pant', name: 'Aero Track Pant', cat: 'pants', price: 2999, sale: null,
      images: [img('1775836214303-416ff5ce9f81'), img('1602573991155-21f0143bb45c')],
      desc: 'A light, swishy track pant with ankle zips and a retro piped side seam. Pairs with the Aero track jacket.',
      sizes: SIZES.apparel, colors: [C.blue, C.black], material: '100% recycled polyester tricot', fit: 'Regular fit', care: CARE.tech, stock: true, tags: ['new'] },
    { id: 'lounge-sweatpant', name: 'Lounge Sweatpant', cat: 'pants', price: 2499, sale: null,
      images: [img('1779675789410-85a43261a172'), img('1779676086590-b003acb94c7b')],
      desc: 'A relaxed, wide-leg sweatpant in loopback terry for rest days and travel days.',
      sizes: SIZES.apparel, colors: [C.pink, C.grey, C.lilac], material: '100% cotton loopback terry, 300 GSM', fit: 'Relaxed fit', care: CARE.fleece, stock: true, tags: ['new'] },
    { id: 'tech-cargo-pant', name: 'Tech Cargo Pant', cat: 'pants', price: 3499, sale: 2799,
      images: [img('1552902875-9ac1f9fe0c07'), img('1580906853305-5702e648164e')],
      desc: 'A water-repellent cargo with articulated knees and six pockets, built for commuting and the outdoors.',
      sizes: SIZES.waist, colors: [C.black, C.olive], material: '94% nylon, 6% elastane ripstop with DWR finish', fit: 'Regular fit', care: CARE.shell, stock: true, tags: [] },
    { id: 'everyday-sweatpant', name: 'Everyday Sweatpant', cat: 'pants', price: 2299, sale: null,
      images: [img('1779676086744-a83b1f0e00bd'), img('1779675789087-ca737ecf175a')],
      desc: 'A straight-leg sweatpant with a flat waistband and clean finish. Smart enough to wear out.',
      sizes: SIZES.apparel, colors: [C.grey, C.charcoal], material: '70% cotton, 30% polyester fleece', fit: 'Straight fit', care: CARE.fleece, stock: false, tags: [] },

    // ---------- JEANS ----------
    { id: 'slim-taper-jean', name: 'Slim Taper Jean', cat: 'jeans', price: 3499, sale: null,
      images: [img('1714143136372-ddaf8b606da7'), img('1602293589930-45aad59ba3ab')],
      desc: 'A slim taper in mid-blue stretch denim. Slim through the thigh, narrowing to the ankle.',
      sizes: SIZES.waist, colors: [C.blue, C.indigo], material: '98% cotton, 2% elastane, 11.5 oz denim', fit: 'Slim fit', care: CARE.denim, stock: true, tags: ['best'] },
    { id: 'rigid-straight-jean', name: 'Rigid Straight Jean', cat: 'jeans', price: 3999, sale: 3199,
      images: [img('1770795945883-96c07ae379dc'), img('1637069585336-827b298fe84a')],
      desc: 'A straight leg in raw indigo selvedge denim. It fades with you over time.',
      sizes: SIZES.waist, colors: [C.indigo], material: '100% cotton selvedge denim, 13.5 oz', fit: 'Straight fit', care: CARE.denim, stock: true, tags: [] },
    { id: 'relaxed-light-wash-jean', name: 'Relaxed Light Wash Jean', cat: 'jeans', price: 3299, sale: null,
      images: [img('1777572551322-fc28510c25c9'), img('1598554747436-c9293d6a588f')],
      desc: 'A roomy, vintage-inspired jean in a sunny light wash, with a higher rise and an easy leg.',
      sizes: SIZES.waist, colors: [C.lightwash], material: '100% cotton denim, 12 oz', fit: 'Relaxed fit', care: CARE.denim, stock: true, tags: ['new'] },
    { id: 'flex-black-jean', name: 'Flex Black Jean', cat: 'jeans', price: 3499, sale: 2799,
      images: [img('1608585617748-d55938680e85'), img('1542272604-787c3835535d')],
      desc: 'A comfortable slim jean in jet-black performance denim that holds its colour.',
      sizes: SIZES.waist, colors: [C.black, C.charcoal], material: '92% cotton, 6% polyester, 2% elastane', fit: 'Slim fit', care: CARE.denim, stock: true, tags: [] },

    // ---------- SHOES ----------
    { id: 'stride-runner', name: 'Stride Runner', cat: 'shoes', price: 7999, sale: 6399,
      images: [img('1560769629-975ec94e6a86'), img('1758506971683-c080e6f16ce9')],
      desc: 'A daily trainer with responsive foam and an engineered mesh upper. Light enough for tempo runs, cushioned enough for long ones.',
      sizes: SIZES.shoes, colors: [{ name: 'White / Orange', hex: '#F0E6DC' }, C.black], material: 'Engineered mesh upper, EVA foam midsole, rubber outsole', fit: 'True to size', care: CARE.shoes, stock: true, tags: ['best'] },
    { id: 'court-classic', name: 'Court Classic', cat: 'shoes', price: 6499, sale: null,
      images: [img('1608379743498-ac08f6d022ba'), img('1625860191460-10a66c7384fb')],
      desc: 'A clean, low-top court shoe in full-grain leather with a perforated side panel and a cushioned insole.',
      sizes: SIZES.shoes, colors: [C.white], material: 'Full-grain leather upper, rubber cupsole', fit: 'True to size', care: CARE.shoes, stock: true, tags: ['best'] },
    { id: 'tempo-trainer', name: 'Tempo Trainer', cat: 'shoes', price: 8999, sale: null,
      images: [img('1562183241-b937e95585b6'), img('1590333748338-d629e4564ad9')],
      desc: 'A stable, supportive trainer for gym sessions and treadmill runs, with a wide base and a grippy outsole.',
      sizes: SIZES.shoes, colors: [C.grey, C.black], material: 'Knit upper, dual-density foam, rubber outsole', fit: 'True to size, roomy toe box', care: CARE.shoes, stock: true, tags: ['new'] },
    { id: 'pulse-pastel-sneaker', name: 'Pulse Pastel Sneaker', cat: 'shoes', price: 5999, sale: 4799,
      images: [img('1595950653106-6c9ebd614d3a'), img('1581889470536-467bdbe30cd0')],
      desc: 'A soft-toned lifestyle sneaker with a chunky sole. It adds a little colour to any outfit.',
      sizes: SIZES.shoes, colors: [{ name: 'Pastel Mix', hex: '#C9D7F2' }], material: 'Suede and mesh upper, rubber sole', fit: 'Runs slightly small — size up', care: CARE.shoes, stock: true, tags: ['new'] },
    { id: 'mono-low-sneaker', name: 'Mono Low Sneaker', cat: 'shoes', price: 4999, sale: null,
      images: [img('1632497775901-50ba4637399f'), img('1600054904350-1d493ae5f922')],
      desc: 'A minimal low-top in smooth leather with tonal stitching and a cushioned footbed. Goes with everything.',
      sizes: SIZES.shoes, colors: [C.black, C.white], material: 'Smooth leather upper, rubber cupsole, OrthoLite insole', fit: 'True to size', care: CARE.shoes, stock: false, tags: [] },

    // ---------- SOCKS ----------
    { id: 'crew-sport-sock-3pk', name: 'Crew Sport Sock 3-Pack', cat: 'socks', price: 899, sale: null,
      images: [img('1773837463640-e615246f7fa4'), img('1589895869111-cab6bf8354c8')],
      desc: 'Cushioned crew socks with arch support and a ribbed cuff that stays up. Three pairs per pack.',
      sizes: SIZES.socks, colors: [C.white, C.black], material: '78% combed cotton, 20% nylon, 2% elastane', fit: 'Crew length', care: CARE.socks, stock: true, tags: ['best'] },
    { id: 'colour-block-crew-sock', name: 'Colour Block Crew Sock', cat: 'socks', price: 599, sale: 479,
      images: [img('1585499583264-491df5142e83'), img('1582966772680-860e372bb558')],
      desc: 'A playful colour-block crew with a reinforced heel and toe.',
      sizes: SIZES.socks, colors: [{ name: 'Blue / Yellow', hex: '#4A7BC4' }, { name: 'Red / Blue', hex: '#C8352E' }], material: '80% cotton, 18% nylon, 2% elastane', fit: 'Crew length', care: CARE.socks, stock: true, tags: [] },
    { id: 'merino-trail-sock', name: 'Merino Trail Sock', cat: 'socks', price: 799, sale: null,
      images: [img('1613151848917-80e67f421fff'), img('1597843797221-e34b4a320b97')],
      desc: 'A merino-blend trail sock that controls odour and regulates temperature on long hikes.',
      sizes: SIZES.socks, colors: [C.grey, C.charcoal], material: '55% merino wool, 43% nylon, 2% elastane', fit: 'Quarter length', care: CARE.socks, stock: true, tags: ['new'] },
    { id: 'bright-ankle-sock-2pk', name: 'Bright Ankle Sock 2-Pack', cat: 'socks', price: 499, sale: null,
      images: [img('1640026199235-c24aa417b552'), img('1640025867572-f6b3a8410c81')],
      desc: 'Low-cut ankle socks in bright shades, with a grip tab at the heel so they never slip.',
      sizes: SIZES.socks, colors: [C.green, C.yellow], material: '75% cotton, 23% polyamide, 2% elastane', fit: 'Ankle length', care: CARE.socks, stock: true, tags: [] },
    { id: 'stripe-crew-sock', name: 'Stripe Crew Sock', cat: 'socks', price: 549, sale: null,
      images: [img('1778953762278-10c8a42ded85'), img('1564379976409-79bd0786fff1')],
      desc: 'A retro stripe crew in soft combed cotton, with a seamless toe.',
      sizes: SIZES.socks, colors: [{ name: 'Multi Stripe', hex: '#E59A6B' }], material: '80% combed cotton, 18% nylon, 2% elastane', fit: 'Crew length', care: CARE.socks, stock: false, tags: [] },

    // ---------- HOODIES ----------
    { id: 'heavyweight-pullover-hoodie', name: 'Heavyweight Pullover Hoodie', cat: 'hoodies', price: 3499, sale: null,
      images: [img('1556821840-3a63f95609a7'), img('1564557287817-3785e38ec1f5')],
      desc: 'A substantial 400 GSM fleece hoodie with a double-layer hood and a kangaroo pocket. Built to last for years.',
      sizes: SIZES.apparel, colors: [C.grey, C.black, C.navy], material: '80% cotton, 20% polyester brushed fleece, 400 GSM', fit: 'Regular fit', care: CARE.fleece, stock: true, tags: ['best'] },
    { id: 'cloud-white-hoodie', name: 'Cloud White Hoodie', cat: 'hoodies', price: 3299, sale: 2639,
      images: [img('1601063476271-a159c71ab0b3'), img('1620799140188-3b2a02fd9a77')],
      desc: 'A clean, ivory-white hoodie in soft loopback cotton, with tonal embroidery at the chest.',
      sizes: SIZES.apparel, colors: [C.offwhite], material: '100% cotton loopback terry, 360 GSM', fit: 'Relaxed fit', care: CARE.fleece, stock: true, tags: ['new'] },
    { id: 'transit-zip-hoodie', name: 'Transit Zip Hoodie', cat: 'hoodies', price: 3799, sale: null,
      images: [img('1579572331145-5e53b299c64e'), img('1761792579442-bd9eb607c62f')],
      desc: 'A full-zip hoodie with a two-way zip and a hidden phone pocket. Great for travel and post-run layering.',
      sizes: SIZES.apparel, colors: [C.black, C.charcoal], material: '70% cotton, 30% recycled polyester', fit: 'Regular fit', care: CARE.fleece, stock: true, tags: [] },
    { id: 'mocha-studio-hoodie', name: 'Mocha Studio Hoodie', cat: 'hoodies', price: 3499, sale: null,
      images: [img('1578768079052-aa76e52ff62e'), img('1759521204368-689ee7651db8')],
      desc: 'An oversized hoodie in a warm mocha tone, garment-dyed for a soft, slightly vintage finish.',
      sizes: SIZES.apparel, colors: [C.brown, C.sage], material: '100% cotton fleece, garment-dyed', fit: 'Oversized fit', care: CARE.fleece, stock: true, tags: ['new'] },

    // ---------- JACKETS ----------
    { id: 'aero-windbreaker', name: 'Aero Windbreaker', cat: 'jackets', price: 4999, sale: 3999,
      images: [img('1571867424485-369464ed33cc'), img('1773293470322-91290aef42a9')],
      desc: 'A packable, colour-block windbreaker with a stowaway hood. It folds into its own chest pocket.',
      sizes: SIZES.apparel, colors: [{ name: 'Lilac / Orange', hex: '#9C7FE0' }], material: '100% recycled nylon ripstop, mesh lining', fit: 'Relaxed fit', care: CARE.shell, stock: true, tags: ['best'] },
    { id: 'summit-puffer', name: 'Summit Puffer Jacket', cat: 'jackets', price: 7999, sale: null,
      images: [img('1578964046312-69d266a3e739'), img('1610942385275-35c39d9af2cd')],
      desc: 'A warm, lightweight puffer with recycled synthetic down. Water-resistant, with a high collar that blocks the wind.',
      sizes: SIZES.apparel, colors: [C.black], material: 'Recycled nylon shell, recycled polyester insulation', fit: 'Regular fit', care: CARE.shell, stock: true, tags: ['new'] },
    { id: 'field-utility-jacket', name: 'Field Utility Jacket', cat: 'jackets', price: 5999, sale: null,
      images: [img('1553632786-0cfb0ce7dacb'), img('1551537482-f2075a1d41f2')],
      desc: 'A rugged cotton-canvas utility jacket with four patch pockets and a corduroy collar.',
      sizes: SIZES.apparel, colors: [C.tan, C.olive], material: '100% cotton canvas, 10 oz', fit: 'Regular fit', care: CARE.cotton, stock: true, tags: [] },
    { id: 'trail-rain-shell', name: 'Trail Rain Shell', cat: 'jackets', price: 6999, sale: 5599,
      images: [img('1543274747-e969ff86c466'), img('1548126032-079a0fb0099d')],
      desc: 'A fully seam-sealed 2.5-layer waterproof shell with pit zips and an adjustable hood.',
      sizes: SIZES.apparel, colors: [C.black, C.green], material: '2.5-layer recycled polyester, 10K/10K waterproof membrane', fit: 'Regular fit', care: CARE.shell, stock: true, tags: [] },

    // ---------- SHORTS ----------
    { id: 'stride-run-short', name: 'Stride 5" Run Short', cat: 'shorts', price: 1799, sale: null,
      images: [img('1789110519888-758d7ab3908e'), img('1785355146214-271c6b6eba58')],
      desc: 'A featherweight run short with a built-in liner, a back zip pocket and reflective details.',
      sizes: SIZES.apparel, colors: [C.black, C.navy], material: '100% recycled polyester woven, polyester mesh liner', fit: 'Regular fit, 5" inseam', care: CARE.tech, stock: true, tags: ['best'] },
    { id: 'training-short', name: 'Training Short', cat: 'shorts', price: 1599, sale: 1279,
      images: [img('1695918425489-6c56df5eff9b'), img('1744551472743-efc22070ec1a')],
      desc: 'A four-way stretch gym short with a flat drawcord waistband and deep side pockets.',
      sizes: SIZES.apparel, colors: [C.grey, C.black], material: '88% polyester, 12% elastane', fit: 'Regular fit, 7" inseam', care: CARE.tech, stock: true, tags: [] },
    { id: 'court-pleated-skort', name: 'Court Pleated Skort', cat: 'shorts', price: 1999, sale: null,
      images: [img('1789110853613-4ace8d4041e3'), img('1774414489677-dd0cccee02b7')],
      desc: 'A pleated tennis skort with built-in shorts and a ball pocket. Made for court and coffee alike.',
      sizes: SIZES.apparel, colors: [C.white, C.black], material: '86% recycled polyester, 14% elastane', fit: 'Regular fit', care: CARE.tech, stock: true, tags: ['new'] },
    { id: 'denim-everyday-short', name: 'Denim Everyday Short', cat: 'shorts', price: 1899, sale: null,
      images: [img('1789110520350-db58d2271c63'), img('1789110519919-ac034e2a0986')],
      desc: 'A dark-wash denim short with a clean hem and a little stretch, for long summer weekends.',
      sizes: SIZES.waist, colors: [C.indigo], material: '98% cotton, 2% elastane denim', fit: 'Regular fit, 8" inseam', care: CARE.denim, stock: true, tags: [] },
    { id: 'sprint-colour-short', name: 'Sprint Colour Short', cat: 'shorts', price: 1499, sale: null,
      images: [img('1789110519868-a11366e894ca'), img('1789110519851-2c2ceaa1bc6e')],
      desc: 'A bright, lightweight short with a split hem for a full range of motion.',
      sizes: SIZES.apparel, colors: [C.pink, C.red], material: '100% recycled polyester', fit: 'Regular fit, 4" inseam', care: CARE.tech, stock: true, tags: ['new'] },

    // ---------- ACTIVEWEAR ----------
    { id: 'sculpt-high-rise-legging', name: 'Sculpt High-Rise Legging', cat: 'activewear', price: 2999, sale: null,
      images: [img('1584863495140-a320b13a11a8'), img('1706029831374-e236f69cbe8b')],
      desc: 'A buttery, squat-proof legging with a high, supportive waistband and a hidden key pocket.',
      sizes: SIZES.apparel, colors: [C.black, C.navy, C.lilac], material: '75% recycled nylon, 25% elastane', fit: 'Second-skin fit, 7/8 length', care: CARE.tech, stock: true, tags: ['best'] },
    { id: 'flow-sports-bra', name: 'Flow Sports Bra', cat: 'activewear', price: 1999, sale: 1599,
      images: [img('1606902965551-dce093cda6e7'), img('1626026397008-3316047db4fc')],
      desc: 'A medium-support bra with removable pads and a racerback, for yoga, pilates and gym days.',
      sizes: SIZES.apparel, colors: [C.pink, C.black, C.white], material: '78% recycled nylon, 22% elastane', fit: 'Medium support', care: CARE.tech, stock: true, tags: [] },
    { id: 'studio-long-sleeve-top', name: 'Studio Long Sleeve Top', cat: 'activewear', price: 2299, sale: null,
      images: [img('1618355281951-a174b87198e2'), img('1784924176793-7fe9f8cd96e7')],
      desc: 'A fitted long-sleeve top in a ribbed, breathable knit with thumbholes and a cropped hem.',
      sizes: SIZES.apparel, colors: [C.grey, C.black], material: '64% nylon, 28% polyester, 8% elastane', fit: 'Slim fit', care: CARE.tech, stock: true, tags: ['new'] },
    { id: 'move-training-set', name: 'Move Training Set', cat: 'activewear', price: 4499, sale: 3599,
      images: [img('1768853990312-0e20e64cf87f'), img('1650461970708-7bf32499516d')],
      desc: 'A matching bra and legging set in a sculpting knit. Sold as a set at a better price.',
      sizes: SIZES.apparel, colors: [C.black, C.sage], material: '72% recycled nylon, 28% elastane', fit: 'Second-skin fit', care: CARE.tech, stock: true, tags: [] },

    // ---------- BAGS ----------
    { id: 'weekender-duffel', name: 'Weekender Duffel', cat: 'bags', price: 4999, sale: null,
      images: [img('1448582649076-3981753123b5'), img('1781514041306-489a8d346265')],
      desc: 'A 40L duffel in waxed canvas with leather handles and a separate shoe compartment.',
      sizes: SIZES.one, colors: [C.tan], material: 'Waxed cotton canvas, full-grain leather trims', fit: '40L · 55 × 28 × 28 cm', care: CARE.bag, stock: true, tags: ['best'] },
    { id: 'commuter-messenger', name: 'Commuter Messenger', cat: 'bags', price: 5499, sale: 4399,
      images: [img('1657603738389-951c374b740c'), img('1657603719375-8ffdacaac790')],
      desc: 'A structured messenger in vegetable-tanned leather, with a padded 14-inch laptop sleeve and two front pockets.',
      sizes: SIZES.one, colors: [{ name: 'Cognac', hex: '#9A5A2E' }], material: 'Vegetable-tanned leather, cotton twill lining', fit: '14L · 38 × 28 × 12 cm', care: CARE.bag, stock: true, tags: [] },
    { id: 'studio-crossbody', name: 'Studio Crossbody', cat: 'bags', price: 2999, sale: null,
      images: [img('1620786514684-ff35b5aae55e'), img('1709898838174-83c3e155654c')],
      desc: 'A compact crossbody with an adjustable strap, a zip front pocket and room for your phone, wallet and keys.',
      sizes: SIZES.one, colors: [C.black], material: 'Pebbled vegan leather, recycled polyester lining', fit: '3L · 24 × 16 × 7 cm', care: CARE.bag, stock: true, tags: ['new'] },
    { id: 'utility-sling-pack', name: 'Utility Sling Pack', cat: 'bags', price: 2499, sale: null,
      images: [img('1620786514669-06e2340fce71'), img('1709899098146-378a8057a441')],
      desc: 'A slim everyday sling with quick-access zips and a hidden back pocket for cards and passes.',
      sizes: SIZES.one, colors: [C.black], material: 'Recycled nylon ripstop, YKK zips', fit: '4L · 30 × 18 × 8 cm', care: CARE.bag, stock: false, tags: [] },

    // ---------- CAPS ----------
    { id: 'classic-six-panel-cap', name: 'Classic Six-Panel Cap', cat: 'caps', price: 1199, sale: null,
      images: [img('1588850561407-ed78c282e89b'), img('1773880302973-e79c1c4f7342')],
      desc: 'A structured six-panel cap in brushed cotton twill, with an adjustable metal buckle.',
      sizes: SIZES.one, colors: [C.white, C.black], material: '100% cotton twill', fit: 'Adjustable, 56–60 cm', care: CARE.cap, stock: true, tags: ['best'] },
    { id: 'washed-dad-cap', name: 'Washed Dad Cap', cat: 'caps', price: 999, sale: null,
      images: [img('1521369909029-2afed882baee'), img('1534215754734-18e55d13e346')],
      desc: 'An unstructured, garment-washed cap with a curved brim for a worn-in look.',
      sizes: SIZES.one, colors: [C.grey, C.navy], material: '100% washed cotton', fit: 'Adjustable strap-back', care: CARE.cap, stock: true, tags: [] },
    { id: 'lilac-performance-cap', name: 'Lilac Performance Cap', cat: 'caps', price: 1299, sale: 1039,
      images: [img('1758219457575-7c08a658c59f'), img('1777455163879-92852416eb36')],
      desc: 'A lightweight running cap with laser-cut vents and a sweat-wicking band, in our signature lilac.',
      sizes: SIZES.one, colors: [C.lilac, C.black], material: '100% recycled polyester', fit: 'Adjustable, 54–60 cm', care: CARE.cap, stock: true, tags: ['new'] },
    { id: 'sunrise-cap', name: 'Sunrise Cap', cat: 'caps', price: 1099, sale: null,
      images: [img('1645266729222-17cd32e06fd0'), img('1720534490358-bc2ad29d51d5')],
      desc: 'A bright, soft-crown cap in sunny yellow. Easy to spot at sunrise and sunset.',
      sizes: SIZES.one, colors: [C.yellow], material: '100% cotton canvas', fit: 'Adjustable strap-back', care: CARE.cap, stock: true, tags: [] },
  ];

  // Products that have studio photos in assets/img/products/<id>-1.webp / -2.webp (900x1125, plus -sm 450x563)
  // All 53 products now have studio photos (generated in ChatGPT, backdrop normalised to #ECEBE8).
  const STUDIO = P.map((p) => p.id);

  // Colour variants with their own studio photos: assets/img/products/<id>--<colour>-1.webp / -2.webp
  const VARIANTS = [
    'aero-track-pant--black',
    'base-long-sleeve-tee--charcoal',
    'bright-ankle-sock-2pk--yellow',
    'classic-six-panel-cap--black',
    'cloud-fleece-jogger--black',
    'cloud-fleece-jogger--navy',
    'colour-block-crew-sock--red-blue',
    'core-crew-tee--black',
    'core-crew-tee--grey-marl',
    'court-pleated-skort--black',
    'crew-sport-sock-3pk--black',
    'everyday-sweatpant--charcoal',
    'field-utility-jacket--olive',
    'flex-black-jean--charcoal',
    'flow-sports-bra--black',
    'flow-sports-bra--white',
    'heavyweight-pullover-hoodie--black',
    'heavyweight-pullover-hoodie--navy',
    'lilac-performance-cap--black',
    'linen-resort-shirt--sage',
    'lounge-sweatpant--grey-marl',
    'lounge-sweatpant--lilac',
    'merino-trail-sock--charcoal',
    'mocha-studio-hoodie--sage',
    'mono-low-sneaker--white',
    'move-training-set--sage',
    'oxford-button-down--white',
    'pace-dri-tech-tee--lilac',
    'pace-dri-tech-tee--navy',
    'sculpt-high-rise-legging--lilac',
    'sculpt-high-rise-legging--navy',
    'slim-taper-jean--indigo',
    'sprint-colour-short--red',
    'stride-run-short--navy',
    'stride-runner--black',
    'stripe-poplin-shirt--lilac-stripe',
    'studio-heavyweight-tee--black',
    'studio-heavyweight-tee--sage',
    'studio-long-sleeve-top--black',
    'tech-cargo-pant--olive',
    'tempo-trainer--black',
    'trail-rain-shell--forest',
    'training-short--black',
    'transit-zip-hoodie--charcoal',
    'washed-dad-cap--navy',
  ];
  // photos replaced after launch get a new file name, so nobody keeps seeing the old one from their browser's memory
  const PHOTO_V2 = ['weekender-duffel', 'commuter-messenger'];
  const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  // SKU: LM-<CAT>-<NNN>
  const catCode = { 't-shirts': 'TS', shirts: 'SH', pants: 'PT', jeans: 'JN', shoes: 'FW', socks: 'SK', hoodies: 'HD', jackets: 'JK', shorts: 'SR', activewear: 'AW', bags: 'BG', caps: 'CP' };
  const counters = {};
  P.forEach((p, i) => {
    counters[p.cat] = (counters[p.cat] || 0) + 1;
    p.sku = 'LM-' + catCode[p.cat] + '-' + String(100 + counters[p.cat] * 7).padStart(3, '0');
    p.order = i; // used for "newest" sort (higher = newer)
    // studio photos (generated, identical backdrop) replace the stock photos where available
    if (STUDIO.includes(p.id)) p.images = [1, 2].map((n) => 'assets/img/products/' + p.id + (PHOTO_V2.includes(p.id) ? '-v2' : '') + '-' + n + '.webp');
    // photos per colour (first colour = the main photos; others when a variant photo exists)
    p.colorImages = {};
    p.colors.forEach((c, i) => {
      const key = p.id + '--' + slugify(c.name);
      p.colorImages[c.name] = i > 0 && VARIANTS.includes(key) ? [1, 2].map((n) => 'assets/img/products/' + key + '-' + n + '.webp') : p.images;
    });
  });

  window.LUMA_DATA = {
    categories: CATEGORIES,
    products: P,
    imagesFor: (p, color) => (p.colorImages && p.colorImages[color]) || p.images,
    imageUrl: (src, w = 800, h) => {
      if (!src.startsWith('http')) return w <= 300 ? src.replace(/\.webp$/, '-sm.webp') : src; // local studio photo
      return src + '?auto=format&fit=crop&q=85&w=' + w + (h ? '&h=' + h : '');
    },
    // src + srcset + sizes so every screen (incl. retina / 4K) gets a crisp image of the right size
    imgAttrs(src, w, h, sizes) {
      if (!src.startsWith('http')) {
        const sm = src.replace(/\.webp$/, '-sm.webp');
        return 'src="' + (w <= 300 ? sm : src) + '" srcset="' + sm + ' 450w, ' + src + ' 900w" sizes="' + sizes + '"';
      }
      const steps = [1, 1.5, 2, 2.5];
      const set = steps.map((m) => { const W = Math.round(w * m); const H = h ? Math.round(h * m) : 0; return this.imageUrl(src, W, H || undefined) + ' ' + W + 'w'; }).join(', ');
      return 'src="' + this.imageUrl(src, w, h) + '" srcset="' + set + '" sizes="' + sizes + '"';
    },
    setImg(el, src, w, h, sizes) {
      const tmp = document.createElement('div');
      tmp.innerHTML = '<img ' + this.imgAttrs(src, w, h, sizes) + '>';
      const i = tmp.firstChild;
      el.sizes = i.sizes; el.srcset = i.srcset; el.src = i.src;
    },
    // editorial images generated in ChatGPT (on-brand, no third-party logos)
    story: ['assets/img/story-atelier.webp', 'assets/img/story-detail.webp'],
    about: ['assets/img/about-store.webp', 'assets/img/about-team.webp'],
  };
})();
