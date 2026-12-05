/* Idempotent demo data. Run: pnpm seed  (or automatically on first deploy when the catalogue is empty). */
import config from './payload.config'
import { getPayload } from 'payload'

const categories: Array<[string, string]> = [
  ['Groceries & Pantry', 'Everyday staples from South African supermarkets.'],
  ['Beverages', 'Juices, coffee, tea and soft drinks.'],
  ['Snacks & Sweets', 'Biltong, chips, chocolate and treats.'],
  ['Health & Beauty', 'Skincare, haircare and personal care.'],
  ['Household & Cleaning', 'Cleaning products and home essentials.'],
  ['Baby & Kids', 'Nappies, formula and kids’ essentials.'],
  ['Electronics', 'Phones accessories, power banks and small appliances.'],
  ['Hardware & Tools', 'Tools, paint and building supplies.'],
]

// [name, brand, category index, price ZAR, cost ZAR, qty, description, weightKg, featured]
const products: Array<[string, string, number, number, number, number, string, number, boolean]> = [
  ['Long Grain White Rice 2kg', 'Tastic', 0, 54, 42, 80, 'Fluffy long grain white rice — a pantry staple that cooks perfectly every time.', 2, true],
  ['Maize Meal Super 5kg', 'Iwisa', 0, 78, 62, 120, 'Finely milled super maize meal for smooth sadza and pap.', 5, true],
  ['Sunflower Cooking Oil 2L', 'Excella', 0, 96, 78, 60, 'Pure sunflower oil for frying, baking and everyday cooking.', 2, false],
  ['Baked Beans in Tomato Sauce 410g', 'Koo', 0, 21, 15, 200, 'Classic baked beans in rich tomato sauce.', 0.41, false],
  ['Peanut Butter Smooth 800g', 'Black Cat', 0, 79, 63, 70, 'Smooth, creamy peanut butter made from roasted peanuts.', 0.8, false],
  ['Rooibos Tea 80 bags', 'Freshpak', 1, 49, 38, 90, 'South Africa’s favourite caffeine-free rooibos tea.', 0.2, true],
  ['Instant Coffee 750g', 'Ricoffy', 1, 169, 140, 45, 'Smooth coffee-and-chicory blend for a quick morning cup.', 0.75, false],
  ['Fruit Juice Concentrate 2L', 'Oros', 1, 72, 58, 55, 'Orange squash concentrate that makes up to 10 litres.', 2, false],
  ['Original Biltong 250g', 'Flat Rock', 2, 119, 92, 40, 'Air-dried beef biltong, lightly spiced and sliced.', 0.25, true],
  ['Chocolate Slab 150g', 'Cadbury', 2, 32, 24, 150, 'Dairy Milk chocolate slab for sharing — or not.', 0.15, false],
  ['Flings Cheese Curls 160g', 'Simba', 2, 24, 17, 120, 'Crunchy cheese-flavoured snack. Beloved across the border.', 0.16, false],
  ['Petroleum Jelly 250ml', 'Vaseline', 3, 52, 40, 100, 'Pure petroleum jelly for dry skin and everyday care.', 0.25, false],
  ['Body Lotion 400ml', 'Nivea', 3, 79, 62, 75, 'Deeply moisturising body lotion with 48-hour care.', 0.4, true],
  ['Shampoo & Conditioner 400ml', 'Dove', 3, 69, 53, 65, 'Nourishing shampoo for soft, manageable hair.', 0.4, false],
  ['Washing Powder 2kg', 'OMO', 4, 109, 88, 85, 'Tough-on-stains washing powder for machine or hand wash.', 2, true],
  ['Multi-Surface Cleaner 750ml', 'Handy Andy', 4, 36, 27, 110, 'Cuts through grease and grime on every surface.', 0.75, false],
  ['Dishwashing Liquid 750ml', 'Sunlight', 4, 39, 30, 100, 'Lemon-fresh liquid that lifts grease fast.', 0.75, false],
  ['Disposable Nappies Size 3 (68 pack)', 'Pampers', 5, 289, 240, 35, 'Up to 12 hours of dryness with soft, breathable layers.', 3.2, true],
  ['Infant Formula Stage 1 900g', 'Nan', 5, 389, 330, 25, 'Infant milk formula for babies from birth.', 0.9, false],
  ['20000mAh Power Bank', 'Ellies', 6, 499, 395, 30, 'High-capacity power bank with fast-charge USB-C.', 0.45, true],
  ['LED Rechargeable Lantern', 'Ellies', 6, 259, 195, 40, 'Bright rechargeable lantern — load-shedding ready.', 0.5, true],
  ['Claw Hammer 450g', 'Stanley', 7, 189, 145, 25, 'Forged steel claw hammer with a comfortable grip.', 0.6, false],
  ['Interior Wall Paint 5L (White)', 'Plascon', 7, 489, 400, 20, 'Smooth, durable white interior paint for walls and ceilings.', 7, false],
  ['Cordless Drill 18V', 'Bosch', 7, 1299, 1050, 4, 'Compact 18V cordless drill with two speeds.', 1.6, false],
]

const cities: Array<[string, string, number, number]> = [
  ['Harare', 'Harare', 120, 3], ['Chitungwiza', 'Harare', 135, 3], ['Bulawayo', 'Bulawayo', 150, 4],
  ['Gweru', 'Midlands', 160, 4], ['Kwekwe', 'Midlands', 165, 4], ['Mutare', 'Manicaland', 175, 5], ['Masvingo', 'Masvingo', 180, 5],
]

// [name, tagline, discount %, popular, items as [sku index, quantity]]
const bundles: Array<[string, string, number, boolean, Array<[number, number]>]> = [
  ['Small Family', 'Essentials for 2–3 people', 3, false, [[1, 1], [2, 1], [3, 1], [4, 2], [6, 1], [17, 1]]],
  ['Medium Family', 'Our most popular package', 5, true, [[1, 2], [2, 2], [3, 2], [4, 4], [5, 1], [6, 1], [7, 1], [15, 1], [16, 1], [17, 1]]],
  ['Large Family', 'Maximum value for 6+ people', 7, false, [[1, 4], [2, 4], [3, 3], [4, 6], [5, 2], [6, 2], [7, 1], [15, 2], [16, 1], [17, 2], [14, 1], [9, 1]]],
]

async function seedBundles(payload: Awaited<ReturnType<typeof getPayload>>) {
  const marker = 'seed:bundles:v1'
  if (await payload.kv.get(marker)) return
  const count = await payload.count({ overrideAccess: true, collection: 'bundles' })
  if (count.totalDocs === 0) {
    let order = 0
    for (const [name, tagline, discountPercent, popular, lines] of bundles) {
      const items: Array<{ product: string | number; quantity: number }> = []
      for (const [n, quantity] of lines) {
        const found = await payload.find({ overrideAccess: true, collection: 'products', where: { sku: { equals: `SA2-${String(n).padStart(4, '0')}` } }, limit: 1, depth: 0 })
        if (found.docs[0]) items.push({ product: found.docs[0].id, quantity })
      }
      if (items.length) await payload.create({ overrideAccess: true, collection: 'bundles', data: { name, tagline, discountPercent, popular, sortOrder: order++, active: true, items } as never })
    }
  }
  await payload.kv.set(marker, true)
}

async function main() {
  const payload = await getPayload({ config })
  await seedProductsAndLocations(payload)
  await seedBundles(payload)
}

async function seedProductsAndLocations(payload: Awaited<ReturnType<typeof getPayload>>) {
  const existing = await payload.count({ overrideAccess: true, collection: 'products' })
  if (existing.totalDocs > 0 && process.env.FORCE_SEED !== 'true') {
    payload.logger.info(`Seed skipped: ${existing.totalDocs} products already exist.`)
    return
  }
  const catIds: Array<string | number> = []
  for (const [name, description] of categories) {
    const found = await payload.find({ overrideAccess: true, collection: 'categories', where: { name: { equals: name } }, limit: 1 })
    catIds.push(found.docs[0]?.id ?? (await payload.create({ overrideAccess: true, collection: 'categories', data: { name, description, active: true } as never })).id)
  }
  let i = 0
  for (const [name, brand, cat, price, cost, qty, description, weightKg, featured] of products) {
    i++
    const sku = `SA2-${String(i).padStart(4, '0')}`
    const found = await payload.find({ overrideAccess: true, collection: 'products', where: { sku: { equals: sku } }, limit: 1 })
    if (found.docs[0]) continue
    await payload.create({
      overrideAccess: true,
      collection: 'products',
      data: {
        name, brand, sku, description, weightKg, featured,
        category: catIds[cat], sellingPrice: price, purchasePrice: cost,
        compareAtPrice: i % 5 === 0 ? Math.round(price * 1.15) : undefined,
        discountPercent: i % 5 === 0 ? 13 : undefined,
        availableQuantity: qty, stockStatus: qty <= 5 ? 'low-stock' : 'available',
        fulfilmentModel: 'held-stock', importEligibility: 'eligible', active: true, popularity: 100 - i * 3,
      } as never,
    })
  }
  for (const [name, province, fee, days] of cities) {
    const found = await payload.find({ overrideAccess: true, collection: 'delivery-locations', where: { name: { equals: name } }, limit: 1 })
    if (!found.docs[0]) await payload.create({ overrideAccess: true, collection: 'delivery-locations', data: { name, province, deliveryFeeZAR: fee, estimatedDays: days, methods: ['home-delivery', 'collection-point'], active: true } })
  }
  const promo = await payload.find({ overrideAccess: true, collection: 'promotions', where: { code: { equals: 'WELCOME10' } }, limit: 1 })
  if (!promo.docs[0]) {
    await payload.create({ overrideAccess: true, collection: 'promotions', data: { name: 'Welcome 10% off', code: 'WELCOME10', type: 'percentage', value: 10, minimumOrderValue: 300, startsAt: new Date().toISOString(), endsAt: new Date(Date.now() + 365 * 86400000).toISOString(), active: true } })
  }
  payload.logger.info('Sample catalogue seeded.')
}

// Top-level await: `payload run` only waits for the module to finish evaluating.
await main()
