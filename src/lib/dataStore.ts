/**
 * dataStore.ts
 * 
 * A localStorage-based reactive data store.
 * Seeds from rich mock data on first load, then persists all CRUD operations.
 * Both the admin dashboard and the public site read from this same store.
 */

// ─── Types ───────────────────────────────────────────────────────────
export type Product = {
    id: number
    name: string
    category: string
    price: number
    stock: boolean
    description?: string
    image?: string | null
    created_at?: string
    updated_at?: string
}

export type Article = {
    id: number
    title: string
    slug: string
    category: string
    author: string
    snippet: string
    content?: string | null
    image?: string | null
    status: "Published" | "Draft"
    published_date: string
    created_at?: string
    updated_at?: string
}

export type RefillRequest = {
    id: number
    guest_name: string
    contact_info: string
    medication_name: string
    notes?: string
    status: "Pending" | "Ready" | "Completed" | "Cancelled"
    prescription_url?: string | null
    user_id?: string | null
    created_at: string
    updated_at?: string
}

export type Staff = {
    id: number
    name: string
    role: string
    credentials: string
    bio?: string | null
    image?: string | null
    display_order?: number
    created_at?: string
    updated_at?: string
}

export type Service = {
    id: number
    title: string
    category: "Prescriptions" | "Consultations" | "Wellness" | "Specialized"
    description: string
    icon: string
    created_at?: string
    updated_at?: string
}

export type SiteSettings = {
    id: number
    company_name: string
    email: string | null
    phone: string | null
    whatsapp: string | null
    weekdays_hours: string | null
    saturday_hours: string | null
    sunday_hours: string | null
    weekends_hours: string | null
    facebook_url: string | null
    instagram_url: string | null
    twitter_url: string | null
    updated_at?: string
}

export type PharmacistQuery = {
    id: number
    question: string
    guest_email: string | null
    guest_name?: string
    status: "New" | "Answered" | "Closed"
    admin_response: string | null
    responded_at: string | null
    user_id?: string | null
    created_at: string
}

// ─── Seed Data ───────────────────────────────────────────────────────

const seedProducts: Product[] = [
    { id: 1, name: "Multi-Vitamin Complex", category: "Vitamins", price: 45.00, stock: true, description: "Essential daily vitamins for optimal health and wellness support.", created_at: "2024-10-01T08:00:00Z" },
    { id: 2, name: "Digital Thermometer", category: "First Aid", price: 120.00, stock: true, description: "Accurate digital readings in 10 seconds. Easy to clean and use.", created_at: "2024-10-01T08:00:00Z" },
    { id: 3, name: "Sensitive Skin Lotion", category: "Skincare", price: 85.00, stock: true, description: "Dermatologist-recommended for dry and sensitive skin. Fragrance-free formula.", created_at: "2024-10-01T08:00:00Z" },
    { id: 4, name: "Baby Wipes (80ct)", category: "Baby Care", price: 25.00, stock: true, description: "Gentle, alcohol-free wipes safe for newborn skin.", created_at: "2024-10-01T08:00:00Z" },
    { id: 5, name: "Cough Syrup", category: "Cold & Flu", price: 35.00, stock: false, description: "Non-drowsy daytime cough relief for adults. Sugar-free.", created_at: "2024-10-01T08:00:00Z" },
    { id: 6, name: "Adhesive Bandages", category: "First Aid", price: 15.00, stock: true, description: "Waterproof bandages, assorted sizes. Box of 50.", created_at: "2024-10-01T08:00:00Z" },
    { id: 7, name: "Vitamin C 1000mg", category: "Vitamins", price: 38.00, stock: true, description: "High-potency Vitamin C for immune system support.", created_at: "2024-10-02T09:00:00Z" },
    { id: 8, name: "Hand Sanitizer (500ml)", category: "First Aid", price: 22.00, stock: true, description: "70% alcohol-based sanitizer. Kills 99.9% of germs.", created_at: "2024-10-02T09:00:00Z" },
    { id: 9, name: "Baby Formula (400g)", category: "Baby Care", price: 145.00, stock: true, description: "Stage 1 infant formula enriched with DHA and iron.", created_at: "2024-10-03T10:00:00Z" },
    { id: 10, name: "SPF 50 Sunscreen", category: "Skincare", price: 65.00, stock: true, description: "Broad spectrum UVA/UVB protection. Water resistant for 80 min.", created_at: "2024-10-03T10:00:00Z" },
    { id: 11, name: "Paracetamol 500mg", category: "Pain Relief", price: 8.00, stock: true, description: "Fast-acting pain and fever relief. Box of 20 tablets.", created_at: "2024-10-03T10:00:00Z" },
    { id: 12, name: "Ibuprofen 400mg", category: "Pain Relief", price: 12.00, stock: true, description: "Anti-inflammatory pain relief tablets. Box of 24.", created_at: "2024-10-04T11:00:00Z" },
    { id: 13, name: "Blood Pressure Monitor", category: "Medical Devices", price: 280.00, stock: true, description: "Automatic upper-arm blood pressure monitor with memory for 60 readings.", created_at: "2024-10-04T11:00:00Z" },
    { id: 14, name: "Glucose Test Strips (50ct)", category: "Medical Devices", price: 95.00, stock: true, description: "Compatible with leading glucose meters. Fast 5-second results.", created_at: "2024-10-05T08:00:00Z" },
    { id: 15, name: "Omega-3 Fish Oil", category: "Vitamins", price: 55.00, stock: true, description: "1000mg softgels for heart and brain health. 60 capsules.", created_at: "2024-10-05T08:00:00Z" },
    { id: 16, name: "Cold & Flu Relief Capsules", category: "Cold & Flu", price: 28.00, stock: true, description: "Day and night capsule combo for comprehensive cold symptom relief.", created_at: "2024-10-06T09:00:00Z" },
    { id: 17, name: "Diaper Rash Cream", category: "Baby Care", price: 32.00, stock: true, description: "Zinc oxide barrier cream for baby's delicate skin.", created_at: "2024-10-06T09:00:00Z" },
    { id: 18, name: "Antiseptic Wound Wash", category: "First Aid", price: 18.50, stock: true, description: "Gentle spray for cleaning cuts and scrapes. No-sting formula.", created_at: "2024-10-07T08:00:00Z" },
]

const seedArticles: Article[] = [
    {
        id: 1,
        title: "Understanding Type 2 Diabetes",
        slug: "understanding-type-2-diabetes",
        category: "Diabetes",
        author: "Dr. William Asante",
        snippet: "Learn about the causes, symptoms, and management strategies for Type 2 Diabetes. Early detection can make all the difference.",
        content: "## What is Type 2 Diabetes?\n\nType 2 diabetes is a chronic condition that affects the way your body metabolizes sugar (glucose). With type 2 diabetes, your body either resists the effects of insulin — a hormone that regulates the movement of sugar into your cells — or doesn't produce enough insulin to maintain normal glucose levels.\n\n## Symptoms to Watch For\n\n- Increased thirst and frequent urination\n- Increased hunger\n- Unintended weight loss\n- Fatigue\n- Blurred vision\n- Slow-healing sores\n- Frequent infections\n\n## Management Strategies\n\n1. **Healthy Eating**: Focus on fruits, vegetables, lean proteins, and whole grains\n2. **Regular Exercise**: Aim for at least 150 minutes of moderate activity per week\n3. **Blood Sugar Monitoring**: Regular testing helps you stay on track\n4. **Medication**: Take prescribed medications as directed\n5. **Regular Check-ups**: Visit your pharmacist and doctor regularly\n\n## When to Seek Help\n\nIf you experience symptoms of high blood sugar—excessive thirst, frequent urination, or sudden weight loss—visit your healthcare provider immediately.\n\n*At ASM Pharmacy, our certified diabetes educators are available to help you manage your condition effectively.*",
        status: "Published",
        published_date: "2024-10-15",
        created_at: "2024-10-15T08:00:00Z"
    },
    {
        id: 2,
        title: "Managing High Blood Pressure Naturally",
        slug: "managing-high-blood-pressure",
        category: "Hypertension",
        author: "Sarah Johnson",
        snippet: "Simple lifestyle changes that can help you lower and control your blood pressure without relying solely on medication.",
        content: "## Understanding Blood Pressure\n\nBlood pressure is the force of blood pushing against your artery walls. High blood pressure (hypertension) means this force is consistently too high, which can damage your arteries and lead to heart disease or stroke.\n\n## Natural Ways to Lower Blood Pressure\n\n### 1. Reduce Sodium Intake\nAim for less than 2,300mg per day. Read food labels and choose low-sodium alternatives.\n\n### 2. Exercise Regularly\n30 minutes of brisk walking most days can lower your blood pressure by 5-8 mmHg.\n\n### 3. Eat a DASH Diet\n- Fruits and vegetables\n- Whole grains\n- Low-fat dairy\n- Lean proteins\n\n### 4. Manage Stress\n- Practice deep breathing\n- Try meditation or yoga\n- Get adequate sleep (7-9 hours)\n\n### 5. Limit Alcohol\nDrinking in moderation — no more than one drink per day for women or two for men.\n\n## Monitor at Home\n\nHome blood pressure monitoring helps you track your progress. Visit ASM Pharmacy for a free blood pressure check anytime during business hours.\n\n*Consult your pharmacist before making changes to your medication regimen.*",
        status: "Published",
        published_date: "2024-10-10",
        created_at: "2024-10-10T08:00:00Z"
    },
    {
        id: 3,
        title: "Malaria Prevention: Protecting Your Family",
        slug: "malaria-prevention-tips",
        category: "Malaria",
        author: "Dr. William Asante",
        snippet: "Essential advice on how to protect yourself and your family from malaria during the rainy season and beyond.",
        content: "## Malaria in Ghana\n\nMalaria remains one of the leading causes of illness in Ghana. It is transmitted through the bite of infected female Anopheles mosquitoes, which are most active between dusk and dawn.\n\n## Prevention Methods\n\n### Sleep Under a Treated Net\nInsecticide-treated nets (ITNs) are one of the most effective prevention tools. Ensure nets are properly tucked in and free of holes.\n\n### Use Insect Repellent\nApply DEET-based repellent to exposed skin, especially during evening hours.\n\n### Eliminate Breeding Sites\n- Remove stagnant water around your home\n- Keep gutters clean\n- Cover water storage containers\n\n### Indoor Residual Spraying\nSupport community spraying programs to reduce mosquito populations.\n\n## Recognize the Symptoms\n\n- High fever and chills\n- Headache\n- Body aches\n- Nausea and vomiting\n- Fatigue\n\n## What to Do\n\nIf you suspect malaria, get tested immediately. Rapid diagnostic tests are available at ASM Pharmacy. Early treatment with ACT (Artemisinin-based Combination Therapy) is crucial.\n\n*Don't self-medicate. Visit us for proper diagnosis and treatment.*",
        status: "Published",
        published_date: "2024-09-28",
        created_at: "2024-09-28T08:00:00Z"
    },
    {
        id: 4,
        title: "Living Well with Asthma",
        slug: "living-well-with-asthma",
        category: "Asthma",
        author: "Michael Osei",
        snippet: "Tips for managing asthma triggers and maintaining an active, healthy lifestyle without letting asthma control you.",
        content: "## Understanding Your Asthma\n\nAsthma is a chronic condition that causes airways to become inflamed and narrow, making breathing difficult. While there is no cure, asthma can be effectively managed.\n\n## Common Triggers\n\n- Dust mites and pollen\n- Smoke and air pollution\n- Cold air and weather changes\n- Exercise (in some people)\n- Strong emotions or stress\n- Certain medications\n\n## Management Tips\n\n1. **Know Your Triggers**: Keep a diary to identify what worsens your symptoms\n2. **Use Your Inhaler Correctly**: Proper technique is crucial for medication effectiveness\n3. **Follow Your Action Plan**: Work with your doctor to create a personalized asthma action plan\n4. **Keep Medications Handy**: Always carry your reliever inhaler\n5. **Regular Check-ups**: Review your asthma control every 3-6 months\n\n## Inhaler Technique\n\nStudies show that up to 90% of inhaler users don't use their device correctly. Visit ASM Pharmacy for a free inhaler technique review.\n\n*Our pharmacists are trained to demonstrate proper inhaler use and help you choose the right spacer device.*",
        status: "Draft",
        published_date: "2024-09-20",
        created_at: "2024-09-20T08:00:00Z"
    },
    {
        id: 5,
        title: "The Benefits of Regular Exercise",
        slug: "benefits-of-regular-exercise",
        category: "Wellness",
        author: "Dr. William Asante",
        snippet: "How just 30 minutes of daily activity can transform your heart health, mental well-being, and overall quality of life.",
        content: "## Why Exercise Matters\n\nRegular physical activity is one of the most important things you can do for your health. It can help control your weight, reduce your risk of heart disease, and strengthen your bones and muscles.\n\n## Recommended Activity Levels\n\n- **Adults**: At least 150 minutes of moderate-intensity activity per week\n- **Children**: At least 60 minutes of activity per day\n\n## Types of Exercise\n\n### Aerobic Exercise\nWalking, jogging, cycling, swimming — anything that gets your heart pumping.\n\n### Strength Training\nLifting weights, resistance bands, or bodyweight exercises at least 2 days per week.\n\n### Flexibility\nStretching, yoga, or tai chi to keep your joints mobile.\n\n## Health Benefits\n\n1. Reduces risk of heart disease by up to 35%\n2. Lowers risk of Type 2 diabetes by 50%\n3. Reduces risk of colon cancer by 50%\n4. Improves mood and reduces anxiety\n5. Helps with weight management\n6. Strengthens bones and prevents falls\n\n## Getting Started\n\nStart small. A 10-minute walk after lunch is a great beginning. Gradually increase duration and intensity.\n\n*Ask our pharmacists about supplements that support an active lifestyle.*",
        status: "Published",
        published_date: "2024-09-15",
        created_at: "2024-09-15T08:00:00Z"
    },
    {
        id: 6,
        title: "Nutrition for a Stronger Immune System",
        slug: "nutrition-stronger-immune-system",
        category: "Wellness",
        author: "Sarah Johnson",
        snippet: "Discover the key vitamins, minerals, and foods that naturally boost your body's defense against infections.",
        content: "## Your Immune System and Nutrition\n\nYour immune system depends on a steady supply of nutrients to function properly. A balanced diet rich in specific vitamins and minerals can help your body fight off infections.\n\n## Key Nutrients\n\n### Vitamin C\n- Found in: Citrus fruits, peppers, broccoli\n- Benefit: Supports white blood cell production\n\n### Vitamin D\n- Found in: Sunlight, fatty fish, fortified foods\n- Benefit: Regulates immune response\n\n### Zinc\n- Found in: Meat, nuts, seeds, legumes\n- Benefit: Helps immune cells function properly\n\n### Vitamin E\n- Found in: Nuts, seeds, spinach\n- Benefit: Powerful antioxidant that protects cells\n\n## Immune-Boosting Foods\n\n1. Garlic — natural antimicrobial properties\n2. Ginger — anti-inflammatory benefits\n3. Turmeric — contains curcumin for immune support\n4. Green tea — rich in antioxidants\n5. Yogurt — probiotics for gut health\n\n## Lifestyle Factors\n\n- Get 7-9 hours of sleep\n- Manage stress effectively\n- Stay hydrated\n- Exercise regularly\n\n*Visit ASM Pharmacy for quality immune-support supplements and personalized nutrition advice.*",
        status: "Published",
        published_date: "2024-09-05",
        created_at: "2024-09-05T08:00:00Z"
    },
]

const seedRefillRequests: RefillRequest[] = [
    { id: 1, guest_name: "John Doe", contact_info: "055 123 4567 | john@email.com", medication_name: "Amoxicillin 500mg", notes: "Quantity: 30 tabs | Dosage: 500mg | Notes: Urgent", status: "Pending", created_at: "2024-10-24T09:00:00Z" },
    { id: 2, guest_name: "Sarah Smith", contact_info: "024 987 6543", medication_name: "Lisinopril 10mg", notes: "Quantity: 90 tabs | Monthly refill", status: "Ready", created_at: "2024-10-23T14:00:00Z" },
    { id: 3, guest_name: "Michael Brown", contact_info: "020 555 0192", medication_name: "Metformin 850mg", notes: "Quantity: 60 tabs | Dosage: 850mg", status: "Completed", created_at: "2024-10-22T10:00:00Z" },
    { id: 4, guest_name: "Emily Davis", contact_info: "027 444 3322", medication_name: "Atorvastatin 20mg", notes: "Quantity: 30 tabs", status: "Cancelled", created_at: "2024-10-21T11:00:00Z" },
    { id: 5, guest_name: "James Wilson", contact_info: "050 111 2233", medication_name: "Omeprazole 20mg", notes: "Quantity: 28 caps | Stomach issues", status: "Pending", created_at: "2024-10-24T08:00:00Z" },
    { id: 6, guest_name: "Patricia Moore", contact_info: "054 321 0987", medication_name: "Simvastatin 20mg", notes: "Quantity: 30 tabs", status: "Pending", created_at: "2024-10-24T07:30:00Z" },
    { id: 7, guest_name: "Robert Taylor", contact_info: "023 456 7890", medication_name: "Losartan 50mg", notes: "Quantity: 30 tabs", status: "Pending", created_at: "2024-10-23T16:00:00Z" },
    { id: 8, guest_name: "Linda Anderson", contact_info: "059 876 5432", medication_name: "Amlodipine 5mg", notes: "Quantity: 60 tabs", status: "Ready", created_at: "2024-10-23T12:00:00Z" },
    { id: 9, guest_name: "David Thomas", contact_info: "027 111 2222", medication_name: "Gabapentin 300mg", notes: "Quantity: 90 caps", status: "Completed", created_at: "2024-10-22T09:00:00Z" },
    { id: 10, guest_name: "Barbara Jackson", contact_info: "055 999 8888", medication_name: "Hydrochlorothiazide 25mg", notes: "Quantity: 30 tabs", status: "Pending", created_at: "2024-10-22T08:00:00Z" },
    { id: 11, guest_name: "William White", contact_info: "024 444 5555", medication_name: "Furosemide 40mg", notes: "Quantity: 30 tabs", status: "Cancelled", created_at: "2024-10-21T15:00:00Z" },
    { id: 12, guest_name: "Elizabeth Harris", contact_info: "020 777 6666", medication_name: "Levothyroxine 50mcg", notes: "Quantity: 30 tabs | Thyroid medication", status: "Pending", created_at: "2024-10-21T10:00:00Z" },
]

const seedStaff: Staff[] = [
    { id: 1, name: "Dr. William Asante", role: "Head Pharmacist", credentials: "PharmD, CDE", bio: "With over 15 years of experience in pharmaceutical care, Dr. Asante leads our team with a passion for patient education and community health. He specialises in diabetes management and chronic disease counselling.", display_order: 1, created_at: "2024-01-01T00:00:00Z" },
    { id: 2, name: "Sarah Johnson", role: "Senior Pharmacist", credentials: "BPharm, MBA", bio: "Sarah brings a unique blend of clinical expertise and business acumen to ASM Pharmacy. She oversees our hypertension management program and focuses on preventive care.", display_order: 2, created_at: "2024-01-01T00:00:00Z" },
    { id: 3, name: "Michael Osei", role: "Clinical Pharmacist", credentials: "PharmD", bio: "Michael specialises in respiratory conditions and medication therapy management. He leads our inhaler technique workshops and asthma education programs.", display_order: 3, created_at: "2024-03-15T00:00:00Z" },
    { id: 4, name: "Ama Boateng", role: "Pharmacy Technician", credentials: "MCA", bio: "Ama is our friendly front-line team member who ensures every customer receives prompt and caring service. She manages our inventory and prescription processing.", display_order: 4, created_at: "2024-01-01T00:00:00Z" },
]

const seedServices: Service[] = [
    { id: 1, title: "Prescription Refills", category: "Prescriptions", description: "Fast and convenient prescription filling service with online request options. Submit your refill request online and pick up at your convenience.", icon: "Pill", created_at: "2024-01-01T00:00:00Z" },
    { id: 2, title: "Health Screenings", category: "Wellness", description: "Comprehensive blood pressure, glucose, and cholesterol monitoring services. Walk in anytime during business hours — no appointment needed.", icon: "Activity", created_at: "2024-01-01T00:00:00Z" },
    { id: 3, title: "Vaccinations", category: "Prescriptions", description: "Routine immunizations and travel vaccines administered by certified pharmacists. Stay protected with our up-to-date vaccine programs.", icon: "Syringe", created_at: "2024-01-01T00:00:00Z" },
    { id: 4, title: "Mother & Baby Care", category: "Specialized", description: "Expert advice and products for pregnancy, breastfeeding, and infant care. Our team provides compassionate guidance for new parents.", icon: "Baby", created_at: "2024-01-01T00:00:00Z" },
    { id: 5, title: "Chronic Disease Management", category: "Consultations", description: "Ongoing support for diabetes, hypertension, and asthma management. Personalized care plans and regular medication reviews.", icon: "Heart", created_at: "2024-01-01T00:00:00Z" },
    { id: 6, title: "Nutrition & Lifestyle", category: "Wellness", description: "Personalized advice on diet, supplements, and healthy living. Let our pharmacists help you build a healthier routine.", icon: "Apple", created_at: "2024-01-01T00:00:00Z" },
]

const seedSiteSettings: SiteSettings = {
    id: 1,
    company_name: "ASM Pharmacy",
    email: "info@asmpharmacy.com",
    phone: "+233 55 123 4567",
    whatsapp: "+233 55 123 4567",
    weekdays_hours: "8:00 AM - 9:00 PM",
    saturday_hours: "9:00 AM - 6:00 PM",
    sunday_hours: "Closed",
    weekends_hours: "9:00 AM - 6:00 PM",
    facebook_url: "https://facebook.com/asmpharmacy",
    instagram_url: "https://instagram.com/asmpharmacy",
    twitter_url: "https://twitter.com/asmpharmacy",
}

// ─── Store Implementation ────────────────────────────────────────────

const STORE_PREFIX = "asm_store_"

type StoreCollection = "products" | "articles" | "refill_requests" | "staff" | "services" | "site_settings" | "pharmacist_queries"

const seedMap: Record<StoreCollection, any> = {
    products: seedProducts,
    articles: seedArticles,
    refill_requests: seedRefillRequests,
    staff: seedStaff,
    services: seedServices,
    site_settings: seedSiteSettings,
    pharmacist_queries: [],
}

// Listeners for reactivity
type Listener = () => void
const listeners: Record<string, Set<Listener>> = {}

function getKey(collection: StoreCollection): string {
    return STORE_PREFIX + collection
}

function initCollection(collection: StoreCollection): void {
    const key = getKey(collection)
    if (localStorage.getItem(key) === null) {
        localStorage.setItem(key, JSON.stringify(seedMap[collection]))
    }
}

/** Get all items from a collection */
export function getAll<T>(collection: StoreCollection): T[] {
    initCollection(collection)
    const raw = localStorage.getItem(getKey(collection))
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : [parsed]
}

/** Get a single item (for singleton like site_settings) */
export function getSingle<T>(collection: StoreCollection): T | null {
    initCollection(collection)
    const raw = localStorage.getItem(getKey(collection))
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed[0] : parsed
}

/** Save all items to a collection */
function saveAll(collection: StoreCollection, data: any): void {
    localStorage.setItem(getKey(collection), JSON.stringify(data))
    notify(collection)
}

/** Insert a new item */
export function insert<T extends { id?: number }>(collection: StoreCollection, item: Omit<T, "id">): T {
    const items = getAll<T>(collection)
    const maxId = items.reduce((max, i: any) => Math.max(max, i.id || 0), 0)
    const newItem = {
        ...item,
        id: maxId + 1,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    } as unknown as T
    items.push(newItem)
    saveAll(collection, items)
    return newItem
}

/** Update an item by ID */
export function updateById<T extends { id: number }>(collection: StoreCollection, id: number, updates: Partial<T>): T | null {
    const items = getAll<T>(collection)
    const index = items.findIndex((i: any) => i.id === id)
    if (index === -1) return null
    items[index] = { ...items[index], ...updates, updated_at: new Date().toISOString() }
    saveAll(collection, items)
    return items[index]
}

/** Update a singleton */
export function updateSingleton<T>(collection: StoreCollection, updates: Partial<T>): T {
    const current = getSingle<T>(collection) || {} as T
    const updated = { ...current, ...updates, updated_at: new Date().toISOString() }
    saveAll(collection, updated)
    return updated
}

/** Remove an item by ID */
export function removeById(collection: StoreCollection, id: number): boolean {
    const items = getAll<any>(collection)
    const filtered = items.filter((i: any) => i.id !== id)
    if (filtered.length === items.length) return false
    saveAll(collection, filtered)
    return true
}

// ─── Subscription System ─────────────────────────────────────────────

function notify(collection: string): void {
    const subs = listeners[collection]
    if (subs) {
        subs.forEach(fn => fn())
    }
}

export function subscribe(collection: StoreCollection, listener: Listener): () => void {
    if (!listeners[collection]) {
        listeners[collection] = new Set()
    }
    listeners[collection].add(listener)
    return () => {
        listeners[collection].delete(listener)
    }
}

/** Reset a collection back to seed data */
export function resetCollection(collection: StoreCollection): void {
    localStorage.setItem(getKey(collection), JSON.stringify(seedMap[collection]))
    notify(collection)
}

/** Reset ALL collections */
export function resetAll(): void {
    Object.keys(seedMap).forEach(key => {
        resetCollection(key as StoreCollection)
    })
}
