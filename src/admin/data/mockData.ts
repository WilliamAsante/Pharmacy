export type RefillRequest = {
    id: number
    customer: string
    phone: string
    medication: string
    quantity: string
    status: string
    date: string
    prescription: boolean
}

export const initialRequests: RefillRequest[] = [
    { id: 1, customer: "John Doe", phone: "055 123 4567", medication: "Amoxicillin 500mg", quantity: "30 tabs", status: "Pending", date: "Oct 24, 2024", prescription: true },
    { id: 2, customer: "Sarah Smith", phone: "024 987 6543", medication: "Lisinopril 10mg", quantity: "90 tabs", status: "Ready", date: "Oct 23, 2024", prescription: false },
    { id: 3, customer: "Michael Brown", phone: "020 555 0192", medication: "Metformin 850mg", quantity: "60 tabs", status: "Completed", date: "Oct 22, 2024", prescription: true },
    { id: 4, customer: "Emily Davis", phone: "027 444 3322", medication: "Atorvastatin 20mg", quantity: "30 tabs", status: "Cancelled", date: "Oct 21, 2024", prescription: true },
    { id: 5, customer: "James Wilson", phone: "050 111 2233", medication: "Omeprazole 20mg", quantity: "28 caps", status: "Pending", date: "Oct 24, 2024", prescription: false },
    { id: 6, customer: "Patricia Moore", phone: "054 321 0987", medication: "Simvastatin 20mg", quantity: "30 tabs", status: "Pending", date: "Oct 24, 2024", prescription: true },
    { id: 7, customer: "Robert Taylor", phone: "023 456 7890", medication: "Losartan 50mg", quantity: "30 tabs", status: "Pending", date: "Oct 23, 2024", prescription: false },
    { id: 8, customer: "Linda Anderson", phone: "059 876 5432", medication: "Amlodipine 5mg", quantity: "60 tabs", status: "Ready", date: "Oct 23, 2024", prescription: true },
    { id: 9, customer: "David Thomas", phone: "027 111 2222", medication: "Gabapentin 300mg", quantity: "90 caps", status: "Completed", date: "Oct 22, 2024", prescription: false },
    { id: 10, customer: "Barbara Jackson", phone: "055 999 8888", medication: "Hydrochlorothiazide 25mg", quantity: "30 tabs", status: "Pending", date: "Oct 22, 2024", prescription: true },
    { id: 11, customer: "William White", phone: "024 444 5555", medication: "Furosemide 40mg", quantity: "30 tabs", status: "Cancelled", date: "Oct 21, 2024", prescription: false },
    { id: 12, customer: "Elizabeth Harris", phone: "020 777 6666", medication: "Levothyroxine 50mcg", quantity: "30 tabs", status: "Pending", date: "Oct 21, 2024", prescription: true },
    { id: 13, customer: "Thomas Martin", phone: "050 222 3333", medication: "Pantoprazole 40mg", quantity: "30 tabs", status: "Ready", date: "Oct 20, 2024", prescription: false },
    { id: 14, customer: "Jennifer Thompson", phone: "026 888 7777", medication: "Prednisone 10mg", quantity: "20 tabs", status: "Completed", date: "Oct 20, 2024", prescription: true },
    { id: 15, customer: "Charles Garcia", phone: "054 666 5555", medication: "Ibuprofen 800mg", quantity: "30 tabs", status: "Pending", date: "Oct 19, 2024", prescription: false },
    { id: 16, customer: "Susan Martinez", phone: "023 333 4444", medication: "Ciprofloxacin 500mg", quantity: "14 tabs", status: "Pending", date: "Oct 19, 2024", prescription: true },
    { id: 17, customer: "Joseph Robinson", phone: "059 555 4444", medication: "Tramadol 50mg", quantity: "20 tabs", status: "Cancelled", date: "Oct 18, 2024", prescription: false },
    { id: 18, customer: "Margaret Clark", phone: "027 222 1111", medication: "Cetirizine 10mg", quantity: "30 tabs", status: "Ready", date: "Oct 18, 2024", prescription: true },
    { id: 19, customer: "Christopher Rodriguez", phone: "055 000 9999", medication: "Albuterol Inhaler", quantity: "1 inhaler", status: "Pending", date: "Oct 17, 2024", prescription: false },

    { id: 20, customer: "Mary Lewis", phone: "024 123 9876", medication: "Fluticasone Spray", quantity: "1 bottle", status: "Completed", date: "Oct 17, 2024", prescription: true },
]

// Products
export type Product = { id: number; name: string; category: string; price: string; stock: boolean; image?: string; }

export const initialProducts: Product[] = [
    { id: 1, name: "Multi-Vitamin Complex", category: "Vitamins", price: "GH₵ 45.00", stock: true },
    { id: 2, name: "Digital Thermometer", category: "First Aid", price: "GH₵ 120.00", stock: true },
    { id: 3, name: "Sensitive Skin Lotion", category: "Skincare", price: "GH₵ 85.00", stock: true },
    { id: 4, name: "Baby Wipes (80ct)", category: "Baby Care", price: "GH₵ 25.00", stock: true },
    { id: 5, name: "Cough Syrup", category: "Cold & Flu", price: "GH₵ 35.00", stock: false },
    { id: 6, name: "Adhesive Bandages", category: "First Aid", price: "GH₵ 15.00", stock: true },
]

// Articles
// Articles
export type Article = {
    id: number;
    title: string;
    category: string;
    date: string;
    status: "Published" | "Draft";
    image?: string;
    author: string;
    snippet: string;
    content?: string;
}

export const initialArticles: Article[] = [
    {
        id: 1,
        title: "Understanding Type 2 Diabetes",
        category: "Diabetes",
        date: "Oct 15, 2024",
        status: "Published",
        author: "Dr. William Asante",
        snippet: "Learn about the causes, symptoms, and management strategies for Type 2 Diabetes.",
        content: "Full article content would go here..."
    },
    {
        id: 2,
        title: "Managing High Blood Pressure",
        category: "Hypertension",
        date: "Oct 10, 2024",
        status: "Published",
        author: "Sarah Johnson",
        snippet: "Simple lifestyle changes that can help you lower and control your blood pressure.",
    },
    {
        id: 3,
        title: "Malaria Prevention Tips",
        category: "Malaria",
        date: "Sep 28, 2024",
        status: "Published",
        author: "Dr. William Asante",
        snippet: "Essential advice on how to protect yourself and your family from malaria this season.",
    },
    {
        id: 4,
        title: "Living Well with Asthma",
        category: "Asthma",
        date: "Sep 20, 2024",
        status: "Draft",
        author: "Michael Osei",
        snippet: "Tips for managing asthma triggers and maintaining an active, healthy lifestyle.",
    },
    {
        id: 5,
        title: "Benefits of Regular Exercise",
        category: "Wellness",
        date: "Sep 15, 2024",
        status: "Published",
        author: "Dr. William Asante",
        snippet: "How 30 minutes of daily activity can improve your heart health and overall well-being.",
    },
]

// Staff
export type Staff = { id: number; name: string; role: string; credentials: string; }

export const initialStaff: Staff[] = [
    { id: 1, name: "Dr. William Asante", role: "Head Pharmacist", credentials: "PharmD, CDE" },
    { id: 2, name: "Sarah Johnson", role: "Senior Pharmacist", credentials: "BPharm, MBA" },
    { id: 4, name: "Ama Boateng", role: "Pharmacy Assistant", credentials: "MCA" },
]

// Services
export type Service = {
    id: number
    title: string
    category: "Prescriptions" | "Consultations" | "Wellness" | "Specialized"
    description: string
    icon: string
}

export const initialServices: Service[] = [
    { id: 1, title: "Prescription Refills", category: "Prescriptions", description: "Fast and convenient prescription filling service with online request options.", icon: "Pill" },
    { id: 2, title: "Health Screenings", category: "Wellness", description: "Blood pressure, glucose, and cholesterol monitoring services.", icon: "Activity" },
    { id: 3, title: "Vaccinations", category: "Prescriptions", description: "Routine immunizations and travel vaccines administered by certified pharmacists.", icon: "Syringe" },
    { id: 4, title: "Mother & Baby Care", category: "Specialized", description: "Expert advice and products for pregnancy, breastfeeding, and infant care.", icon: "Baby" },
    { id: 5, title: "Chronic Disease Mgmt", category: "Consultations", description: "Ongoing support for diabetes, hypertension, and asthma management.", icon: "Heart" },
    { id: 6, title: "Nutrition & Lifestyle", category: "Wellness", description: "Personalized advice on diet, supplements, and healthy living.", icon: "Apple" },
]
