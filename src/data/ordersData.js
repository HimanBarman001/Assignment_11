/**
 * Deterministic Order Management System dataset anchored to the current date
 * so date-range filters (7D / 30D / 90D / 6M / Custom) always show live-relevant windows.
 */

export const CATEGORIES = [
  'Home & Living',
  'Apparel',
  'Electronics',
  'Workspace Gear',
  'Accessories',
];

export const DATE_PRESETS = [
  { id: '7d', label: '7D', fullLabel: 'Last 7 Days', days: 7 },
  { id: '30d', label: '30D', fullLabel: 'Last 30 Days', days: 30 },
  { id: '90d', label: '90D', fullLabel: 'Last 90 Days', days: 90 },
  { id: '180d', label: '6M', fullLabel: 'Last 6 Months', days: 180 },
  { id: 'all', label: 'All', fullLabel: 'All Records', days: null },
  { id: 'custom', label: 'Custom', fullLabel: 'Custom Range', days: null },
];

const PRODUCT_CATALOG = {
  'Home & Living': [
    { sku: 'HL-104', name: 'Stoneware Pour-Over Kettle', price: 84 },
    { sku: 'HL-118', name: 'Woven Linen Throw Blanket', price: 112 },
    { sku: 'HL-129', name: 'Matte Ceramic Dinner Set (4pc)', price: 136 },
    { sku: 'HL-142', name: 'Brushed Brass Table Lamp', price: 168 },
    { sku: 'HL-155', name: 'Cedarwood Reed Diffuser Duo', price: 48 },
  ],
  Apparel: [
    { sku: 'AP-201', name: 'Merino Crewneck Knit', price: 118 },
    { sku: 'AP-214', name: 'Heavyweight Twill Chore Jacket', price: 175 },
    { sku: 'AP-228', name: 'Selvedge Tapered Trouser', price: 144 },
    { sku: 'AP-235', name: 'Organic Cotton Overshirt', price: 92 },
    { sku: 'AP-249', name: 'Ribbed Cashmere Beanie', price: 64 },
  ],
  Electronics: [
    { sku: 'EL-302', name: 'Studio Monitor Headphones', price: 229 },
    { sku: 'EL-319', name: '65W GaN Dual-Port Dock', price: 78 },
    { sku: 'EL-331', name: 'Portable Bluetooth DAC Speaker', price: 159 },
    { sku: 'EL-344', name: 'Anodized Aluminum Mechanical Keypad', price: 134 },
    { sku: 'EL-356', name: 'Precision Digital Kitchen Scale', price: 54 },
  ],
  'Workspace Gear': [
    { sku: 'WG-405', name: 'American Walnut Monitor Riser', price: 148 },
    { sku: 'WG-412', name: 'Full-Grain Leather Desk Mat', price: 86 },
    { sku: 'WG-427', name: 'Machined Brass Fountain Pen', price: 74 },
    { sku: 'WG-438', name: 'Archival Grid Hardbound Ledger', price: 32 },
    { sku: 'WG-451', name: 'Articulated Task Lamp', price: 192 },
  ],
  Accessories: [
    { sku: 'AC-503', name: 'Waxed Canvas Field Tote', price: 124 },
    { sku: 'AC-516', name: 'Vegetable-Tanned Card Wallet', price: 62 },
    { sku: 'AC-529', name: 'Insulated Steel Trail Flask', price: 42 },
    { sku: 'AC-540', name: 'Nylon Weekender Duffle', price: 165 },
    { sku: 'AC-552', name: 'Acetate Polarized Sunglasses', price: 108 },
  ],
};

const CUSTOMERS = [
  { id: 'CUS-01', name: 'Rohan Mehta', email: 'r.mehta@kintralabs.in', city: 'Bengaluru, IN', segment: 'D2C' },
  { id: 'CUS-02', name: 'Claire Bennett', email: 'claire.bennett@oakstudio.co', city: 'Portland, OR', segment: 'Wholesale' },
  { id: 'CUS-03', name: 'Daniel Okafor', email: 'd.okafor@harborline.com', city: 'Chicago, IL', segment: 'D2C' },
  { id: 'CUS-04', name: 'Priya Nair', email: 'priya@nairdesign.in', city: 'Mumbai, IN', segment: 'Wholesale' },
  { id: 'CUS-05', name: 'Thomas Lindholm', email: 'tlindholm@nordichome.se', city: 'Minneapolis, MN', segment: 'D2C' },
  { id: 'CUS-06', name: 'Hannah Brooks', email: 'hannah@brooksware.com', city: 'Austin, TX', segment: 'D2C' },
  { id: 'CUS-07', name: 'Arjun Kulkarni', email: 'arjun.k@vervearch.in', city: 'Pune, IN', segment: 'Wholesale' },
  { id: 'CUS-08', name: 'Sofia Alvarez', email: 'sofia@alvarezretail.com', city: 'San Diego, CA', segment: 'D2C' },
  { id: 'CUS-09', name: 'David Chen', email: 'dchen@pacificsupply.io', city: 'Seattle, WA', segment: 'Wholesale' },
  { id: 'CUS-10', name: 'Meera Krishnan', email: 'meera.k@madrasgoods.com', city: 'Chennai, IN', segment: 'D2C' },
  { id: 'CUS-11', name: 'Samir Patel', email: 'samir@patelcommerce.com', city: 'Newark, NJ', segment: 'Wholesale' },
  { id: 'CUS-12', name: 'Rachel Foster', email: 'rfoster@fosterco.org', city: 'Boston, MA', segment: 'D2C' },
  { id: 'CUS-13', name: 'Vikram Joshi', email: 'vikram@joshistudios.in', city: 'Hyderabad, IN', segment: 'D2C' },
  { id: 'CUS-14', name: 'Nadia Kowalski', email: 'nadia@kowalskiliving.pl', city: 'Denver, CO', segment: 'D2C' },
  { id: 'CUS-15', name: 'Owen Gallagher', email: 'owen@gallaghertrade.ie', city: 'Philadelphia, PA', segment: 'Wholesale' },
  { id: 'CUS-16', name: 'Ananya Rao', email: 'ananya.rao@studio27.in', city: 'Delhi, IN', segment: 'D2C' },
  { id: 'CUS-17', name: 'Marcus Reed', email: 'mreed@reedhardware.com', city: 'Nashville, TN', segment: 'Wholesale' },
  { id: 'CUS-18', name: 'Tessa Lindqvist', email: 'tessa@lindqvist.dk', city: 'Brooklyn, NY', segment: 'D2C' },
  { id: 'CUS-19', name: 'Kabir Sharma', email: 'kabir@sharmacraft.in', city: 'Jaipur, IN', segment: 'D2C' },
  { id: 'CUS-20', name: 'Laura Morales', email: 'laura@moraleshq.com', city: 'Miami, FL', segment: 'D2C' },
  { id: 'CUS-21', name: 'Benny Takahashi', email: 'btakahashi@kurostudio.jp', city: 'San Francisco, CA', segment: 'Wholesale' },
  { id: 'CUS-22', name: 'Grace Whitaker', email: 'grace@whitakerhouse.uk', city: 'Richmond, VA', segment: 'D2C' },
  { id: 'CUS-23', name: 'Siddharth Verma', email: 'siddharth@vermaco.in', city: 'Kolkata, IN', segment: 'Wholesale' },
  { id: 'CUS-24', name: 'Emily Park', email: 'epark@seoulgoods.kr', city: 'Los Angeles, CA', segment: 'D2C' },
  { id: 'CUS-25', name: 'Jonas Weber', email: 'j.weber@weberarch.de', city: 'Madison, WI', segment: 'D2C' },
  { id: 'CUS-26', name: 'Neha Deshmukh', email: 'neha@deshmukhart.in', city: 'Ahmedabad, IN', segment: 'D2C' },
  { id: 'CUS-27', name: 'Graham Mercer', email: 'graham@merceroffice.com', city: 'Charlotte, NC', segment: 'Wholesale' },
  { id: 'CUS-28', name: 'Chloe Laurent', email: 'chloe@laurentstudio.fr', city: 'Montreal, CA', segment: 'D2C' },
  { id: 'CUS-29', name: 'Isaac Mensah', email: 'isaac@mensahimports.com', city: 'Atlanta, GA', segment: 'Wholesale' },
  { id: 'CUS-30', name: 'Kavya Iyer', email: 'kavya@iyeratelier.in', city: 'Kochi, IN', segment: 'D2C' },
  { id: 'CUS-31', name: 'Noah Feldman', email: 'noah@feldmanbook.com', city: 'Pittsburgh, PA', segment: 'D2C' },
  { id: 'CUS-32', name: 'Helena Novak', email: 'helena@novakgoods.cz', city: 'Columbus, OH', segment: 'D2C' },
  { id: 'CUS-33', name: 'Farhan Siddiqui', email: 'farhan@siddiquitrade.in', city: 'Lucknow, IN', segment: 'Wholesale' },
  { id: 'CUS-34', name: 'Maya Lin', email: 'maya@lincreative.com', city: 'Oakland, CA', segment: 'D2C' },
  { id: 'CUS-35', name: 'Peter Hoffman', email: 'phoffman@hoffmanmill.com', city: 'Milwaukee, WI', segment: 'Wholesale' },
  { id: 'CUS-36', name: 'Diya Menon', email: 'diya@menondesign.in', city: 'Thiruvananthapuram, IN', segment: 'D2C' },
];

const PAYMENT_METHODS = [
  'Visa •••• 4821',
  'Mastercard •••• 9104',
  'ACH Bank Transfer',
  'Apple Pay',
  'Net-30 Invoice',
];

const WAREHOUSES = ['Chicago Hub', 'Newark Depot', 'Austin Fulfill', 'Seattle North'];
const CHANNELS = ['Direct Web', 'Wholesale Portal', 'Mobile Store'];

function createSeededRng(seed) {
  let t = seed >>> 0;
  return function next() {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function toLocalDateISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getOffsetDateISO(daysAgo, baseDate = new Date()) {
  const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
  d.setDate(d.getDate() - daysAgo);
  return toLocalDateISO(d);
}

function pickStatus(daysAgo, rng) {
  const roll = rng();
  // Realistic operational pipeline: very recent orders have more Pending/Processing
  if (daysAgo <= 3) {
    if (roll < 0.28) return 'Pending';
    if (roll < 0.62) return 'Processing';
    if (roll < 0.91) return 'Completed';
    return 'Cancelled';
  }
  if (daysAgo <= 14) {
    if (roll < 0.14) return 'Pending';
    if (roll < 0.42) return 'Processing';
    if (roll < 0.90) return 'Completed';
    return 'Cancelled';
  }
  if (daysAgo <= 40) {
    if (roll < 0.06) return 'Pending';
    if (roll < 0.18) return 'Processing';
    if (roll < 0.89) return 'Completed';
    return 'Cancelled';
  }
  // Older orders are predominantly Completed or occasionally Cancelled
  if (roll < 0.87) return 'Completed';
  if (roll < 0.91) return 'Processing';
  return 'Cancelled';
}

export function generateInitialOrders(baseDate = new Date()) {
  const rng = createSeededRng(20261214);
  const rawOrders = [];

  // Create organic density across 180 days (more recent daily cadence + gradual growth)
  for (let daysAgo = 179; daysAgo >= 0; daysAgo -= 1) {
    const dateObj = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() - daysAgo);
    const weekday = dateObj.getDay(); // 0 = Sun .. 6 = Sat
    const isWeekend = weekday === 0 || weekday === 6;

    // Gradual upward commercial growth from 6 months ago toward today
    const growthFactor = 1 + ((179 - daysAgo) / 180) * 0.55;
    let countForDay = Math.floor(rng() * 1.9 * growthFactor);
    if (daysAgo <= 30) {
      countForDay = Math.max(1, Math.floor((1.1 + rng() * 2.2) * (isWeekend ? 0.82 : 1.08)));
    } else if (isWeekend && countForDay > 1) {
      countForDay -= 1;
    }

    // Guarantee active orders today and yesterday
    if (daysAgo === 0) countForDay = Math.max(countForDay, 3);
    if (daysAgo === 1) countForDay = Math.max(countForDay, 3);

    for (let i = 0; i < countForDay; i += 1) {
      const categoryRoll = rng();
      let category;
      if (categoryRoll < 0.25) category = 'Home & Living';
      else if (categoryRoll < 0.48) category = 'Electronics';
      else if (categoryRoll < 0.69) category = 'Apparel';
      else if (categoryRoll < 0.86) category = 'Workspace Gear';
      else category = 'Accessories';

      const customer = CUSTOMERS[Math.floor(rng() * CUSTOMERS.length)];
      const catalog = PRODUCT_CATALOG[category];
      const lineCount = rng() < 0.58 ? 1 : rng() < 0.88 ? 2 : 3;

      const items = [];
      const usedSkus = new Set();
      for (let li = 0; li < lineCount; li += 1) {
        let product = catalog[Math.floor(rng() * catalog.length)];
        if (usedSkus.has(product.sku)) {
          product = catalog[(catalog.indexOf(product) + 1) % catalog.length];
        }
        usedSkus.add(product.sku);
        const qty = customer.segment === 'Wholesale'
          ? 2 + Math.floor(rng() * 4)
          : 1 + (rng() < 0.25 ? 1 : 0);
        items.push({
          sku: product.sku,
          name: product.name,
          unitPrice: product.price,
          qty,
          lineTotal: product.price * qty,
        });
      }

      const itemsCount = items.reduce((sum, item) => sum + item.qty, 0);
      const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
      const shipping = subtotal >= 200 ? 0 : 14;
      const totalAmount = subtotal + shipping;
      const status = pickStatus(daysAgo, rng);

      const hour = 8 + Math.floor(rng() * 12);
      const minute = Math.floor(rng() * 60);
      const dateISO = toLocalDateISO(dateObj);
      const timeLabel = `${String(hour > 12 ? hour - 12 : hour).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${hour >= 12 ? 'PM' : 'AM'}`;

      const paymentMethod =
        customer.segment === 'Wholesale'
          ? PAYMENT_METHODS[rng() < 0.55 ? 4 : 2]
          : PAYMENT_METHODS[Math.floor(rng() * 4)];

      rawOrders.push({
        sortKey: new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate(), hour, minute).getTime(),
        dateISO,
        timeLabel,
        customerId: customer.id,
        customerName: customer.name,
        customerEmail: customer.email,
        city: customer.city,
        segment: customer.segment,
        category,
        items,
        itemsCount,
        subtotal,
        shipping,
        totalAmount,
        status,
        paymentMethod,
        warehouse: WAREHOUSES[Math.floor(rng() * WAREHOUSES.length)],
        channel:
          customer.segment === 'Wholesale'
            ? 'Wholesale Portal'
            : CHANNELS[rng() < 0.72 ? 0 : 2],
      });
    }
  }

  // Sort chronologically ascending to assign sequential order IDs, then return newest-first
  rawOrders.sort((a, b) => a.sortKey - b.sortKey);

  const numbered = rawOrders.map((order, idx) => ({
    ...order,
    id: `MV-${2100 + idx}`,
  }));

  return numbered.reverse();
}
