export type ProductCategory = 'Bags' | 'Belt' | 'Misc' | 'Wallet';

export type ProductStyle =
  | 'Backpack'
  | 'Coat Wallet'
  | 'Dufflebag'
  | 'Eyewear Case'
  | 'Office Bag'
  | 'Suede Belt'
  | 'Two Tone Wallet'
  | 'Utility Bag';

export type LeatherMaterial =
  | 'Nappa Leather'
  | 'Full-Grain Cowhide'
  | 'Saffiano Leather'
  | 'Pull-Up Cowhide'
  | 'Pebbled Cowhide'
  | 'Crazy Horse Leather'
  | 'Shaded Cowhide'
  | 'Suede Leather';

export type PriceTier =
  | 'Essential (Under €40)'
  | 'Signature (€40 – €80)'
  | 'Atelier (€80 – €115)'
  | 'Reserve (Above €115)';

export interface ProductAngle {
  label: string;
  src: string;
}

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  style: ProductStyle;
  material: LeatherMaterial;
  price: number;
  priceTier: PriceTier;
  available: boolean;
  sku: string;
  color: string;
  hardware: string;
  dimensions: string;
  description: string;
  angleNote: string;
  angles: ProductAngle[];
}

const baseUrl =
  typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL
    ? import.meta.env.BASE_URL
    : './';

export function productAssetUrl(filename: string): string {
  const normalized = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${normalized}assets/products/${filename}`;
}

export const COMPANY_LOGO_URL = `${
  baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`
}assets/aistudio/0d943084-481c-47f6-b62c-9e08f545a5fa_611b6fb7.png`;

function buildAngles(slug: string, labels: string[]): ProductAngle[] {
  return labels.map((label, index) => ({
    label,
    src: productAssetUrl(`${slug}-${index}.jpg`),
  }));
}

const BAG_ANGLES = ['Three-Quarter View', 'Side Profile', 'Hardware & Grain'];
const BELT_ANGLES = ['Full Coiled View', 'Keeper & Loop Detail', 'Buckle Macro'];
const EYEWEAR_ANGLES = ['Three-Quarter View', 'End Gusset Profile', 'Flap & Stitch Macro'];
const WALLET_ANGLES = ['Three-Quarter View', 'Edge & Slot Profile', 'Hide & Stitch Macro'];

export const CATEGORY_INFO: Record<
  ProductCategory,
  { label: string; subtitle: string; count: number; coverImage: string }
> = {
  Bags: {
    label: 'Bags',
    subtitle: 'Architectural silhouettes in full-grain, Nappa, Saffiano, and Crazy Horse hides.',
    count: 14,
    coverImage: productAssetUrl('mahogany-vanguard-ii-0.jpg'),
  },
  Belt: {
    label: 'Belt',
    subtitle: 'Velvet-nap Italian split suede waist belts with solid cast brass buckles.',
    count: 2,
    coverImage: productAssetUrl('belt-saddle-0.jpg'),
  },
  Misc: {
    label: 'Misc',
    subtitle: 'Structured protective leather cases and daily studio accessories.',
    count: 1,
    coverImage: productAssetUrl('eyewear-espresso-0.jpg'),
  },
  Wallet: {
    label: 'Wallet',
    subtitle: 'Slim bifold and tall coat wallets tailored with crisp contrast edges.',
    count: 17,
    coverImage: productAssetUrl('bifold-chestnut-0.jpg'),
  },
};

export const PRODUCTS: Product[] = [
  {
    id: 36,
    name: 'Harrow Utility Bag',
    category: 'Bags',
    style: 'Utility Bag',
    material: 'Nappa Leather',
    price: 25,
    priceTier: 'Essential (Under €40)',
    available: true,
    sku: 'ENC-0027',
    color: 'Obsidian Black',
    hardware: 'Matte Gunmetal',
    dimensions: '24 × 13 × 11 cm',
    description:
      'Crafted from supple Nappa leather, the Harrow Utility Bag keeps grooming items, cables, and smaller essentials neatly organised at home or in transit.',
    angleNote:
      'Three-quarter profile on honed limestone beside side-handle detail and double-zip macro shots.',
    angles: buildAngles('harrow-utility', BAG_ANGLES),
  },
  {
    id: 41,
    name: 'Marlowe Tote - Noir',
    category: 'Bags',
    style: 'Office Bag',
    material: 'Full-Grain Cowhide',
    price: 94,
    priceTier: 'Atelier (€80 – €115)',
    available: true,
    sku: 'ENC-0032',
    color: 'Noir Black',
    hardware: 'Dark Aged Brass',
    dimensions: '40 × 31 × 13 cm',
    description:
      'A familiar silhouette in its most understated form. The Marlowe Tote – Noir pairs a clean structured shape with a deep black finish, tailored for workdays and weekends.',
    angleNote:
      'Elevated upright studio framing on dark slate, paired with close-up views of the side cinch strap and center seam.',
    angles: buildAngles('marlowe-noir', BAG_ANGLES),
  },
  {
    id: 51,
    name: 'Duke Handbag',
    category: 'Bags',
    style: 'Office Bag',
    material: 'Saffiano Leather',
    price: 34,
    priceTier: 'Essential (Under €40)',
    available: true,
    sku: 'ENC-0042',
    color: 'Onyx Black',
    hardware: 'Brushed Gold',
    dimensions: '25 × 19 × 9 cm',
    description:
      'Your everyday structured companion, crafted in cross-hatch Saffiano leather with an architectural flap silhouette and refined brushed metal turn-lock.',
    angleNote:
      'Angled pedestal views on travertine highlighting cross-hatch leather texture and brushed clasp hardware.',
    angles: buildAngles('duke-handbag', BAG_ANGLES),
  },
  {
    id: 52,
    name: 'Mahagony Vanguard II',
    category: 'Bags',
    style: 'Backpack',
    material: 'Pebbled Cowhide',
    price: 58,
    priceTier: 'Signature (€40 – €80)',
    available: true,
    sku: 'ENC-0043',
    color: 'Deep Mahogany',
    hardware: 'Antique Brass',
    dimensions: '41 × 30 × 14 cm',
    description:
      'The signature Vanguard silhouette refined in upgraded pebbled cowhide leather with twin vertical strap closures, padded laptop sleeve, and reinforced brass hardware.',
    angleNote:
      'Oblique studio elevation beside fluted stone with side gusset and front pocket hardware close-ups.',
    angles: buildAngles('mahogany-vanguard-ii', BAG_ANGLES),
  },
  {
    id: 53,
    name: 'Transit Duffle - Sandstone',
    category: 'Bags',
    style: 'Dufflebag',
    material: 'Pebbled Cowhide',
    price: 99,
    priceTier: 'Atelier (€80 – €115)',
    available: true,
    sku: 'ENC-0044',
    color: 'Sandstone Cream',
    hardware: 'Brushed Champagne Brass',
    dimensions: '48 × 26 × 23 cm',
    description:
      'A refined expression of travel crafted in distinctive cream-beige pebbled cowhide. Designed with a spacious main compartment, twin exterior pockets, and a separate shoe compartment.',
    angleNote:
      'Elevated angle on brushed oak showing front zip pockets, side D-ring hardware, and coiled shoulder strap.',
    angles: buildAngles('transit-sandstone', BAG_ANGLES),
  },
  {
    id: 20,
    name: 'Rover Duffle',
    category: 'Bags',
    style: 'Dufflebag',
    material: 'Nappa Leather',
    price: 76,
    priceTier: 'Signature (€40 – €80)',
    available: true,
    sku: 'ENC-0011',
    color: 'Matte Noir',
    hardware: 'Satin Gunmetal',
    dimensions: '44 × 24 × 24 cm',
    description:
      'Crafted from smooth Nappa leather, the Rover Duffle offers a compact and refined barrel silhouette for gym sessions, short trips, and everyday movement.',
    angleNote:
      'Side-quarter views resting on travertine and brushed steel showing barrel seams and gunmetal hardware.',
    angles: buildAngles('rover-duffle', BAG_ANGLES),
  },
  {
    id: 16,
    name: 'Monarch Vanguard Backpack',
    category: 'Bags',
    style: 'Backpack',
    material: 'Pebbled Cowhide',
    price: 58,
    priceTier: 'Signature (€40 – €80)',
    available: true,
    sku: 'ENC-0007',
    color: 'Carbon Black',
    hardware: 'Blackened Steel',
    dimensions: '42 × 29 × 13 cm',
    description:
      'Defined by a commanding rectangular silhouette and architectural lines, the Monarch Vanguard Backpack balances executive presence with thoughtfully arranged interior storage.',
    angleNote:
      'Front-quarter studio perspective on matte limestone paired with strap anchor and pebbled grain detail.',
    angles: buildAngles('monarch-backpack', BAG_ANGLES),
  },
  {
    id: 42,
    name: 'Marlowe Tote - Deep Jade Green',
    category: 'Bags',
    style: 'Office Bag',
    material: 'Pull-Up Cowhide',
    price: 94,
    priceTier: 'Atelier (€80 – €115)',
    available: true,
    sku: 'ENC-0033',
    color: 'Deep Jade Green',
    hardware: 'Warm Brushed Brass',
    dimensions: '40 × 31 × 13 cm',
    description:
      'Crafted in rich Deep Jade Green leather with a structured silhouette and warm brass-toned hardware. Generously sized for work essentials with a detachable shoulder strap.',
    angleNote:
      'Three-quarter gallery frames on slate slab highlighting deep jade pull-up sheen and brass handle rings.',
    angles: buildAngles('marlowe-jade', BAG_ANGLES),
  },
  {
    id: 43,
    name: 'Envoy Messenger - Deep Jade Green',
    category: 'Bags',
    style: 'Office Bag',
    material: 'Full-Grain Cowhide',
    price: 63,
    priceTier: 'Signature (€40 – €80)',
    available: true,
    sku: 'ENC-0034',
    color: 'Deep Jade Green',
    hardware: 'Antique Brass',
    dimensions: '38 × 28 × 10 cm',
    description:
      'A rich evolution of our signature briefcase silhouette. Crafted in deep jade green leather with twin antique brass-toned buckles and dedicated padded laptop compartment.',
    angleNote:
      'Angled studio elevation on sandstone slab showcasing twin brass buckles and detachable strap clasps.',
    angles: buildAngles('envoy-jade', BAG_ANGLES),
  },
  {
    id: 39,
    name: 'Envoy Messenger - Crimson',
    category: 'Bags',
    style: 'Office Bag',
    material: 'Full-Grain Cowhide',
    price: 63,
    priceTier: 'Signature (€40 – €80)',
    available: true,
    sku: 'ENC-0030',
    color: 'Deep Crimson',
    hardware: 'Antique Brass',
    dimensions: '38 × 28 × 10 cm',
    description:
      'A classic structured work messenger finished in deep crimson full-grain leather with twin buckle straps, reinforced top handle, and antique brass hardware.',
    angleNote:
      'Mirrored studio stance on white plaster stone showcasing full-grain texture, buckles, and coiled strap.',
    angles: buildAngles('envoy-crimson', BAG_ANGLES),
  },
  {
    id: 17,
    name: 'Nomad Weekender',
    category: 'Bags',
    style: 'Dufflebag',
    material: 'Crazy Horse Leather',
    price: 135,
    priceTier: 'Reserve (Above €115)',
    available: true,
    sku: 'ENC-0008',
    color: 'Saddle Cognac',
    hardware: 'Aged Solid Brass',
    dimensions: '52 × 28 × 25 cm',
    description:
      'Built for short escapes and lasting character, the Nomad Weekender is crafted from oil-waxed Crazy Horse leather that develops a bespoke patina with every journey.',
    angleNote:
      'Four distinct studio angles highlighting cargo pocket buckles, rolled grip stitching, and side D-ring anchors.',
    angles: buildAngles('nomad-weekender', [
      'Three-Quarter View',
      'Cargo Pocket Profile',
      'Rolled Grip Detail',
      'Handle Anchor Macro',
    ]),
  },
  {
    id: 19,
    name: 'Transit Duffle – Voyager',
    category: 'Bags',
    style: 'Dufflebag',
    material: 'Shaded Cowhide',
    price: 99,
    priceTier: 'Atelier (€80 – €115)',
    available: false,
    sku: 'ENC-0010',
    color: 'Burnished Chestnut',
    hardware: 'Polished Nickel',
    dimensions: '48 × 26 × 23 cm',
    description:
      'Crafted in hand-shaded burnished cowhide leather, the Transit Duffle – Voyager brings a smoother, high-luster finish to a spacious travel-ready silhouette.',
    angleNote:
      'Three-quarter bench presentation with front zip pocket and rolled handle close-ups.',
    angles: buildAngles('transit-voyager', BAG_ANGLES),
  },
  {
    id: 38,
    name: 'Marlowe Tote - Crimson',
    category: 'Bags',
    style: 'Office Bag',
    material: 'Pull-Up Cowhide',
    price: 94,
    priceTier: 'Atelier (€80 – €115)',
    available: false,
    sku: 'ENC-0029',
    color: 'Oxblood Crimson',
    hardware: 'Antique Brass',
    dimensions: '40 × 31 × 13 cm',
    description:
      'A structured everyday tote finished in rich crimson pull-up leather. Spacious, poised, and tailored with a clean vertical seam that accentuates the Marlowe form.',
    angleNote:
      'Studio three-quarter angle on dark slate with detail views of side buckle cinch and top closure.',
    angles: buildAngles('marlowe-crimson', BAG_ANGLES),
  },
  {
    id: 14,
    name: 'Mahogany Vanguard Backpack',
    category: 'Bags',
    style: 'Backpack',
    material: 'Full-Grain Cowhide',
    price: 58,
    priceTier: 'Signature (€40 – €80)',
    available: false,
    sku: 'ENC-0005',
    color: 'Burnished Mahogany',
    hardware: 'Brushed Bronze',
    dimensions: '41 × 30 × 14 cm',
    description:
      'The Mahogany Vanguard Backpack combines a deep burnished brown tone with a clean practical flap silhouette engineered for polished daily transit.',
    angleNote:
      'Warm stone backdrop highlighting deep burnished mahogany tones, brass buckle tabs, and lower zip pocket.',
    angles: buildAngles('mahogany-vanguard', BAG_ANGLES),
  },

  {
    id: 34,
    name: 'Midnight Suede Belt',
    category: 'Belt',
    style: 'Suede Belt',
    material: 'Suede Leather',
    price: 15,
    priceTier: 'Essential (Under €40)',
    available: true,
    sku: 'ENC-0025',
    color: 'Midnight Navy',
    hardware: 'Brushed Nickel',
    dimensions: '3.5 cm width · S / M / L / XL',
    description:
      'Velvet-nap midnight suede belt lined with smooth vegetable-tanned backing and finished with a contoured solid metal keeper buckle.',
    angleNote:
      'Coiled studio views on travertine capturing velvet suede nap, twin keeper stitching, and brushed nickel buckle.',
    angles: buildAngles('belt-midnight', BELT_ANGLES),
  },
  {
    id: 35,
    name: 'Saddle Suede Belt',
    category: 'Belt',
    style: 'Suede Belt',
    material: 'Suede Leather',
    price: 15,
    priceTier: 'Essential (Under €40)',
    available: false,
    sku: 'ENC-0026',
    color: 'Warm Saddle',
    hardware: 'Warm Brass',
    dimensions: '3.5 cm width · S / M / L / XL',
    description:
      'Rich warm-saddle split suede belt featuring feathered edge paint, tonal perimeter stitching, and a hand-brushed brass buckle.',
    angleNote:
      'Diagonal coiled views on matte travertine emphasizing feathered edges and warm brushed brass pin.',
    angles: buildAngles('belt-saddle', BELT_ANGLES),
  },

  {
    id: 37,
    name: 'Lunette Eyewear Case',
    category: 'Misc',
    style: 'Eyewear Case',
    material: 'Full-Grain Cowhide',
    price: 13,
    priceTier: 'Essential (Under €40)',
    available: true,
    sku: 'ENC-0028',
    color: 'Espresso Brown',
    hardware: 'Concealed Snap',
    dimensions: '16.5 × 7 × 4 cm',
    description:
      'Sculpted hard-shell eyewear sleeve wrapped in full-grain espresso leather with a soft suede interior nose bridge to protect optical and sun frames.',
    angleNote:
      'Elevated three-quarter studio shots showing tapered triangular end gusset and fine saddle-stitched flap.',
    angles: buildAngles('eyewear-espresso', EYEWEAR_ANGLES),
  },

  {
    id: 31,
    name: 'Regent Coat Wallet – Mahogany II',
    category: 'Wallet',
    style: 'Coat Wallet',
    material: 'Pull-Up Cowhide',
    price: 14,
    priceTier: 'Essential (Under €40)',
    available: true,
    sku: 'ENC-0022',
    color: 'Mahogany',
    hardware: 'None (Minimalist Edge)',
    dimensions: '18 × 9 × 1.2 cm',
    description:
      'Tall breast-pocket coat wallet in burnished mahogany pull-up leather with twelve card slots and full-length bill compartments.',
    angleNote:
      'Standing three-quarter elevation on limestone paired with edge-burnish and hide grain close-ups.',
    angles: buildAngles('coat-mahogany-ii', WALLET_ANGLES),
  },
  {
    id: 46,
    name: 'Two-Tone Wallet – Espresso',
    category: 'Wallet',
    style: 'Two Tone Wallet',
    material: 'Nappa Leather',
    price: 10,
    priceTier: 'Essential (Under €40)',
    available: true,
    sku: 'ENC-0037',
    color: 'Espresso & Sand',
    hardware: 'None',
    dimensions: '11.2 × 9 × 1.5 cm',
    description:
      'Compact bifold wallet pairing supple espresso Nappa exterior with warm sand interior card divider.',
    angleNote:
      'Partially open three-quarter studio angles revealing dual-tone interior divider and fine Nappa grain.',
    angles: buildAngles('bifold-espresso', WALLET_ANGLES),
  },
  {
    id: 44,
    name: 'Regent Coat Wallet – Deep Jade Green',
    category: 'Wallet',
    style: 'Coat Wallet',
    material: 'Pull-Up Cowhide',
    price: 14,
    priceTier: 'Essential (Under €40)',
    available: true,
    sku: 'ENC-0035',
    color: 'Deep Jade Green',
    hardware: 'None',
    dimensions: '18 × 9 × 1.2 cm',
    description:
      'Slim jacket-pocket coat wallet tailored in deep jade green pull-up cowhide with hand-burnished edges.',
    angleNote:
      'Three-quarter stone composition paired with folded gusset and top-stitch macro views.',
    angles: buildAngles('coat-jade', WALLET_ANGLES),
  },
  {
    id: 45,
    name: 'Two-Tone Wallet – Chestnut',
    category: 'Wallet',
    style: 'Two Tone Wallet',
    material: 'Nappa Leather',
    price: 10,
    priceTier: 'Essential (Under €40)',
    available: true,
    sku: 'ENC-0036',
    color: 'Chestnut & Tan',
    hardware: 'None',
    dimensions: '11.2 × 9 × 1.5 cm',
    description:
      'Everyday two-tone bifold crafted in chestnut Nappa leather with warm tan interior accents.',
    angleNote:
      'Propped studio views highlighting warm tan card divider against rich chestnut exterior hide.',
    angles: buildAngles('bifold-chestnut', WALLET_ANGLES),
  },
  {
    id: 49,
    name: 'Two-Tone Light Blue',
    category: 'Wallet',
    style: 'Two Tone Wallet',
    material: 'Nappa Leather',
    price: 10,
    priceTier: 'Essential (Under €40)',
    available: true,
    sku: 'ENC-0040',
    color: 'Powder Slate & Navy',
    hardware: 'None',
    dimensions: '11.2 × 9 × 1.5 cm',
    description:
      'Refined Nappa leather bifold contrasting cool slate-blue grain with deep navy interior pockets.',
    angleNote:
      'Travertine plinth elevation showcasing slate-blue body, navy card tiers, and perimeter stitching.',
    angles: buildAngles('bifold-light-blue', WALLET_ANGLES),
  },
  {
    id: 50,
    name: 'Two-Tone Grey',
    category: 'Wallet',
    style: 'Two Tone Wallet',
    material: 'Nappa Leather',
    price: 10,
    priceTier: 'Essential (Under €40)',
    available: true,
    sku: 'ENC-0041',
    color: 'Stone Grey & Charcoal',
    hardware: 'None',
    dimensions: '11.2 × 9 × 1.5 cm',
    description:
      'Architectural neutral bifold pairing stone grey leather with charcoal card slots.',
    angleNote:
      'Three-quarter shadow-lit composition and macro views of fine tonal topstitching.',
    angles: buildAngles('bifold-grey', WALLET_ANGLES),
  },
  {
    id: 47,
    name: 'Two-Tone Wallet – Almond',
    category: 'Wallet',
    style: 'Two Tone Wallet',
    material: 'Nappa Leather',
    price: 10,
    priceTier: 'Essential (Under €40)',
    available: true,
    sku: 'ENC-0038',
    color: 'Almond & Espresso',
    hardware: 'None',
    dimensions: '11.2 × 9 × 1.5 cm',
    description:
      'Soft almond Nappa leather bifold with rich espresso contrast trim and hand-turned seams.',
    angleNote:
      'Studio stone pedestal series showing soft almond grain contrasted against deep espresso interior slots.',
    angles: buildAngles('bifold-almond', WALLET_ANGLES),
  },
  {
    id: 48,
    name: 'Two-Tone Wallet Red',
    category: 'Wallet',
    style: 'Two Tone Wallet',
    material: 'Nappa Leather',
    price: 10,
    priceTier: 'Essential (Under €40)',
    available: true,
    sku: 'ENC-0039',
    color: 'Crimson & Noir',
    hardware: 'None',
    dimensions: '11.2 × 9 × 1.5 cm',
    description:
      'Bold crimson Nappa bifold anchored by a dark noir interior lining.',
    angleNote:
      'Three-quarter upright framing with detailed inner slot and grain close-up crops.',
    angles: buildAngles('bifold-red', WALLET_ANGLES),
  },
  {
    id: 32,
    name: 'Regent Coat Wallet – Crimson Noir',
    category: 'Wallet',
    style: 'Coat Wallet',
    material: 'Pull-Up Cowhide',
    price: 14,
    priceTier: 'Essential (Under €40)',
    available: false,
    sku: 'ENC-0023',
    color: 'Crimson & Noir',
    hardware: 'None',
    dimensions: '18 × 9 × 1.2 cm',
    description:
      'Dual-finished coat wallet combining deep noir exterior leather with crimson interior billfold panels.',
    angleNote:
      'Standing limestone gallery views isolating slim coat-pocket proportions and edge burnishing.',
    angles: buildAngles('coat-crimson-noir', WALLET_ANGLES),
  },
  {
    id: 29,
    name: 'Regent Coat Wallet – Burnished Tan',
    category: 'Wallet',
    style: 'Coat Wallet',
    material: 'Pull-Up Cowhide',
    price: 14,
    priceTier: 'Essential (Under €40)',
    available: false,
    sku: 'ENC-0020',
    color: 'Burnished Tan',
    hardware: 'None',
    dimensions: '18 × 9 × 1.2 cm',
    description:
      'Hand-burnished tan tall wallet crafted for crisp breast-pocket carry without bulk.',
    angleNote:
      'Three-quarter stone plinth presentation paired with corner stitch and natural grain close-ups.',
    angles: buildAngles('coat-burnished-tan', WALLET_ANGLES),
  },
  {
    id: 30,
    name: 'Regent Coat Wallet – Saddle Tan',
    category: 'Wallet',
    style: 'Coat Wallet',
    material: 'Full-Grain Cowhide',
    price: 14,
    priceTier: 'Essential (Under €40)',
    available: false,
    sku: 'ENC-0021',
    color: 'Saddle Tan',
    hardware: 'None',
    dimensions: '18 × 9 × 1.2 cm',
    description:
      'Warm saddle tan full-grain coat wallet with fine contrast saddle stitching.',
    angleNote:
      'Warm sunlit studio angles on travertine stone revealing pull-up variations and crisp edges.',
    angles: buildAngles('coat-saddle-tan', WALLET_ANGLES),
  },
  {
    id: 40,
    name: 'Regent Coat Wallet - Crimson',
    category: 'Wallet',
    style: 'Coat Wallet',
    material: 'Full-Grain Cowhide',
    price: 14,
    priceTier: 'Essential (Under €40)',
    available: false,
    sku: 'ENC-0031',
    color: 'Deep Crimson',
    hardware: 'None',
    dimensions: '18 × 9 × 1.2 cm',
    description:
      'Monochrome deep crimson full-grain coat wallet with twelve sculpted card slots.',
    angleNote:
      'Standing three-quarter profile and macro stitch detail against muted warm plaster.',
    angles: buildAngles('coat-crimson', WALLET_ANGLES),
  },
  {
    id: 25,
    name: 'Two Tone Wallet – Dark Blue',
    category: 'Wallet',
    style: 'Two Tone Wallet',
    material: 'Nappa Leather',
    price: 8,
    priceTier: 'Essential (Under €40)',
    available: false,
    sku: 'ENC-0016',
    color: 'Dark Navy & Slate',
    hardware: 'None',
    dimensions: '11 × 8.8 × 1.4 cm',
    description:
      'Slim archive-edition bifold wallet in deep navy Nappa leather with slate interior.',
    angleNote:
      'Open-fold travertine composition contrasting navy hide with slate inner dividers.',
    angles: buildAngles('bifold-dark-blue', WALLET_ANGLES),
  },
  {
    id: 26,
    name: 'Two Tone Wallet – Light Blue',
    category: 'Wallet',
    style: 'Two Tone Wallet',
    material: 'Nappa Leather',
    price: 8,
    priceTier: 'Essential (Under €40)',
    available: false,
    sku: 'ENC-0017',
    color: 'Ice Blue & Navy',
    hardware: 'None',
    dimensions: '11 × 8.8 × 1.4 cm',
    description:
      'Archive-edition bifold in soft mineral blue paired with deep navy trim.',
    angleNote:
      'Three-quarter stone plinth elevation and slot edge detail crops.',
    angles: buildAngles('bifold-archive-blue', WALLET_ANGLES),
  },
  {
    id: 27,
    name: 'Two Tone Wallet – Red',
    category: 'Wallet',
    style: 'Two Tone Wallet',
    material: 'Nappa Leather',
    price: 8,
    priceTier: 'Essential (Under €40)',
    available: false,
    sku: 'ENC-0018',
    color: 'Garnet Red & Charcoal',
    hardware: 'None',
    dimensions: '11 × 8.8 × 1.4 cm',
    description:
      'Archive-edition garnet red Nappa wallet with dark charcoal card sleeve.',
    angleNote:
      'Angled stone studio frames emphasizing garnet tones against dark charcoal lining.',
    angles: buildAngles('bifold-archive-red', WALLET_ANGLES),
  },
  {
    id: 28,
    name: 'Two Tone Wallet – Grey',
    category: 'Wallet',
    style: 'Two Tone Wallet',
    material: 'Nappa Leather',
    price: 8,
    priceTier: 'Essential (Under €40)',
    available: false,
    sku: 'ENC-0019',
    color: 'Pewter Grey & Black',
    hardware: 'None',
    dimensions: '11 × 8.8 × 1.4 cm',
    description:
      'Archive-edition pewter grey bifold with matte black inner pocket.',
    angleNote:
      'Three-quarter studio stance with detail crops along spine fold and inner card slots.',
    angles: buildAngles('bifold-archive-grey', WALLET_ANGLES),
  },
  {
    id: 33,
    name: 'Regent Coat Wallet – Cobalt Noir',
    category: 'Wallet',
    style: 'Coat Wallet',
    material: 'Pull-Up Cowhide',
    price: 10,
    priceTier: 'Essential (Under €40)',
    available: false,
    sku: 'ENC-0024',
    color: 'Cobalt & Noir',
    hardware: 'None',
    dimensions: '18 × 9 × 1.2 cm',
    description:
      'Cobalt-trimmed noir coat wallet with slim tailored edge profile.',
    angleNote:
      'Standing limestone studio views showcasing deep cobalt tone and tight perimeter stitching.',
    angles: buildAngles('coat-cobalt-noir', WALLET_ANGLES),
  },
];

export const ALL_STYLES: ProductStyle[] = [
  'Backpack',
  'Coat Wallet',
  'Dufflebag',
  'Eyewear Case',
  'Office Bag',
  'Suede Belt',
  'Two Tone Wallet',
  'Utility Bag',
];

export const ALL_MATERIALS: LeatherMaterial[] = [
  'Nappa Leather',
  'Full-Grain Cowhide',
  'Saffiano Leather',
  'Pull-Up Cowhide',
  'Pebbled Cowhide',
  'Crazy Horse Leather',
  'Shaded Cowhide',
  'Suede Leather',
];

export const ALL_PRICE_TIERS: PriceTier[] = [
  'Essential (Under €40)',
  'Signature (€40 – €80)',
  'Atelier (€80 – €115)',
  'Reserve (Above €115)',
];
