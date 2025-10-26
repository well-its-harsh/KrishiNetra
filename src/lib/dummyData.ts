// Comprehensive dummy data for Shree Anna Platform

export interface FPO {
  id: string;
  name: string;
  region: string;
  state: string;
  established: string;
  totalFarmers: number;
  totalArea: number;
  contact: string;
  email: string;
}

export interface Farmer {
  id: string;
  name: string;
  fpoId: string;
  gender: "Male" | "Female";
  region: string;
  state: string;
  farmArea: number;
  contact: string;
  photo: string;
  joinedDate: string;
}

export interface Batch {
  id: string;
  farmerId: string;
  fpoId: string;
  milletType: string;
  weight: number;
  moisture: number;
  impurity: boolean;
  grade: "A" | "B" | "C";
  pricePerKg: number;
  createdAt: string;
  status: "Available" | "Sold" | "Processing" | "pending" | "approved" | "rejected" | "delivered";
  qrCode: string;
  traceabilityLevel?: 0 | 1 | 2;
  photos?: string[];
  auditorVerified?: boolean;
  iotEnabled?: boolean;
  blockchainHash?: string;
}

export interface Buyer {
  id: string;
  name: string;
  type: "Processor" | "Startup" | "Wholesaler";
  region: string;
  email: string;
  phone: string;
}

export interface Order {
  id: string;
  batchId: string;
  buyerId: string;
  quantity: number;
  totalPrice: number;
  status: "Placed" | "Dispatched" | "Delivered" | "Payment Released";
  createdAt: string;
  deliveredAt?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  milletType: string;
  farmerId: string;
  fpoId: string;
  image: string;
  rating: number;
  story: string;
}

// FPOs Data
export const fpos: FPO[] = [
  {
    id: "fpo-001",
    name: "Sindhu Millet FPO",
    region: "Koraput",
    state: "Odisha",
    established: "2019",
    totalFarmers: 142,
    totalArea: 320,
    contact: "+91 98765 43210",
    email: "contact@sindhufpo.org"
  },
  {
    id: "fpo-002",
    name: "Telangana Organic Millets FPO",
    region: "Warangal",
    state: "Telangana",
    established: "2018",
    totalFarmers: 218,
    totalArea: 480,
    contact: "+91 98765 43211",
    email: "info@telanganamillets.org"
  },
  {
    id: "fpo-003",
    name: "Maharashtra Shree Anna Collective",
    region: "Nashik",
    state: "Maharashtra",
    established: "2020",
    totalFarmers: 165,
    totalArea: 390,
    contact: "+91 98765 43212",
    email: "hello@maharashtraanna.org"
  }
];

// Farmers Data
export const farmers: Farmer[] = [
  // Odisha farmers
  {
    id: "farmer-001",
    name: "Rukmini Bisoi",
    fpoId: "fpo-001",
    gender: "Female",
    region: "Koraput",
    state: "Odisha",
    farmArea: 2.5,
    contact: "+91 98111 22333",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rukmini",
    joinedDate: "2020-03-15"
  },
  {
    id: "farmer-002",
    name: "Ramesh Pradhan",
    fpoId: "fpo-001",
    gender: "Male",
    region: "Koraput",
    state: "Odisha",
    farmArea: 3.2,
    contact: "+91 98111 22334",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ramesh",
    joinedDate: "2019-08-22"
  },
  {
    id: "farmer-003",
    name: "Sunita Nayak",
    fpoId: "fpo-001",
    gender: "Female",
    region: "Koraput",
    state: "Odisha",
    farmArea: 1.8,
    contact: "+91 98111 22335",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sunita",
    joinedDate: "2021-01-10"
  },
  {
    id: "farmer-004",
    name: "Basant Kumar",
    fpoId: "fpo-001",
    gender: "Male",
    region: "Koraput",
    state: "Odisha",
    farmArea: 2.9,
    contact: "+91 98111 22336",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Basant",
    joinedDate: "2020-06-18"
  },
  // Telangana farmers
  {
    id: "farmer-005",
    name: "Lakshmi Reddy",
    fpoId: "fpo-002",
    gender: "Female",
    region: "Warangal",
    state: "Telangana",
    farmArea: 4.1,
    contact: "+91 98222 33444",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lakshmi",
    joinedDate: "2019-04-12"
  },
  {
    id: "farmer-006",
    name: "Venkat Rao",
    fpoId: "fpo-002",
    gender: "Male",
    region: "Warangal",
    state: "Telangana",
    farmArea: 3.5,
    contact: "+91 98222 33445",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Venkat",
    joinedDate: "2018-11-05"
  },
  {
    id: "farmer-007",
    name: "Anjali Deshmukh",
    fpoId: "fpo-002",
    gender: "Female",
    region: "Warangal",
    state: "Telangana",
    farmArea: 2.7,
    contact: "+91 98222 33446",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anjali",
    joinedDate: "2020-02-20"
  },
  {
    id: "farmer-008",
    name: "Krishna Murthy",
    fpoId: "fpo-002",
    gender: "Male",
    region: "Warangal",
    state: "Telangana",
    farmArea: 3.8,
    contact: "+91 98222 33447",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Krishna",
    joinedDate: "2019-09-14"
  },
  // Maharashtra farmers
  {
    id: "farmer-009",
    name: "Savita Patil",
    fpoId: "fpo-003",
    gender: "Female",
    region: "Nashik",
    state: "Maharashtra",
    farmArea: 2.3,
    contact: "+91 98333 44555",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Savita",
    joinedDate: "2020-07-08"
  },
  {
    id: "farmer-010",
    name: "Suresh Jadhav",
    fpoId: "fpo-003",
    gender: "Male",
    region: "Nashik",
    state: "Maharashtra",
    farmArea: 3.1,
    contact: "+91 98333 44556",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Suresh",
    joinedDate: "2020-05-25"
  },
  {
    id: "farmer-011",
    name: "Meera Kulkarni",
    fpoId: "fpo-003",
    gender: "Female",
    region: "Nashik",
    state: "Maharashtra",
    farmArea: 1.9,
    contact: "+91 98333 44557",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Meera",
    joinedDate: "2021-03-12"
  },
  {
    id: "farmer-012",
    name: "Rajesh Bhosale",
    fpoId: "fpo-003",
    gender: "Male",
    region: "Nashik",
    state: "Maharashtra",
    farmArea: 2.6,
    contact: "+91 98333 44558",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh",
    joinedDate: "2020-11-30"
  }
];

// Batches Data
export const batches: Batch[] = [
  {
    id: "BATCH-2024-001",
    farmerId: "farmer-001",
    fpoId: "fpo-001",
    milletType: "Finger Millet",
    weight: 1250,
    moisture: 10.2,
    impurity: false,
    grade: "A",
    pricePerKg: 45,
    createdAt: "2024-01-15T10:30:00Z",
    status: "Available",
    qrCode: "QR-BATCH-2024-001"
  },
  {
    id: "BATCH-2024-002",
    farmerId: "farmer-002",
    fpoId: "fpo-001",
    milletType: "Pearl Millet",
    weight: 980,
    moisture: 11.5,
    impurity: false,
    grade: "A",
    pricePerKg: 42,
    createdAt: "2024-01-18T14:20:00Z",
    status: "Sold",
    qrCode: "QR-BATCH-2024-002"
  },
  {
    id: "BATCH-2024-003",
    farmerId: "farmer-003",
    fpoId: "fpo-001",
    milletType: "Foxtail Millet",
    weight: 750,
    moisture: 13.1,
    impurity: true,
    grade: "B",
    pricePerKg: 38,
    createdAt: "2024-01-20T09:15:00Z",
    status: "Available",
    qrCode: "QR-BATCH-2024-003"
  },
  {
    id: "BATCH-2024-004",
    farmerId: "farmer-004",
    fpoId: "fpo-001",
    milletType: "Little Millet",
    weight: 1100,
    moisture: 9.8,
    impurity: false,
    grade: "A",
    pricePerKg: 48,
    createdAt: "2024-01-22T11:45:00Z",
    status: "Processing",
    qrCode: "QR-BATCH-2024-004"
  },
  {
    id: "BATCH-2024-005",
    farmerId: "farmer-005",
    fpoId: "fpo-002",
    milletType: "Finger Millet",
    weight: 1450,
    moisture: 10.5,
    impurity: false,
    grade: "A",
    pricePerKg: 46,
    createdAt: "2024-01-25T08:30:00Z",
    status: "Available",
    qrCode: "QR-BATCH-2024-005"
  },
  {
    id: "BATCH-2024-006",
    farmerId: "farmer-006",
    fpoId: "fpo-002",
    milletType: "Sorghum",
    weight: 1350,
    moisture: 11.2,
    impurity: false,
    grade: "A",
    pricePerKg: 40,
    createdAt: "2024-01-28T13:00:00Z",
    status: "Sold",
    qrCode: "QR-BATCH-2024-006"
  },
  {
    id: "BATCH-2024-007",
    farmerId: "farmer-007",
    fpoId: "fpo-002",
    milletType: "Barnyard Millet",
    weight: 820,
    moisture: 12.8,
    impurity: false,
    grade: "B",
    pricePerKg: 44,
    createdAt: "2024-02-01T10:20:00Z",
    status: "Available",
    qrCode: "QR-BATCH-2024-007"
  },
  {
    id: "BATCH-2024-008",
    farmerId: "farmer-008",
    fpoId: "fpo-002",
    milletType: "Pearl Millet",
    weight: 1200,
    moisture: 10.0,
    impurity: false,
    grade: "A",
    pricePerKg: 43,
    createdAt: "2024-02-03T15:10:00Z",
    status: "Available",
    qrCode: "QR-BATCH-2024-008"
  },
  {
    id: "BATCH-2024-009",
    farmerId: "farmer-009",
    fpoId: "fpo-003",
    milletType: "Foxtail Millet",
    weight: 950,
    moisture: 11.8,
    impurity: false,
    grade: "A",
    pricePerKg: 41,
    createdAt: "2024-02-05T09:40:00Z",
    status: "Processing",
    qrCode: "QR-BATCH-2024-009"
  },
  {
    id: "BATCH-2024-010",
    farmerId: "farmer-010",
    fpoId: "fpo-003",
    milletType: "Finger Millet",
    weight: 1380,
    moisture: 10.3,
    impurity: false,
    grade: "A",
    pricePerKg: 47,
    createdAt: "2024-02-08T12:25:00Z",
    status: "Available",
    qrCode: "QR-BATCH-2024-010"
  },
  {
    id: "BATCH-2024-011",
    farmerId: "farmer-011",
    fpoId: "fpo-003",
    milletType: "Little Millet",
    weight: 680,
    moisture: 14.2,
    impurity: true,
    grade: "C",
    pricePerKg: 35,
    createdAt: "2024-02-10T14:50:00Z",
    status: "Available",
    qrCode: "QR-BATCH-2024-011"
  },
  {
    id: "BATCH-2024-012",
    farmerId: "farmer-012",
    fpoId: "fpo-003",
    milletType: "Sorghum",
    weight: 1150,
    moisture: 11.0,
    impurity: false,
    grade: "A",
    pricePerKg: 39,
    createdAt: "2024-02-12T11:15:00Z",
    status: "Sold",
    qrCode: "QR-BATCH-2024-012"
  }
];

// Buyers Data
export const buyers: Buyer[] = [
  {
    id: "buyer-001",
    name: "NutriGrain Foods Pvt Ltd",
    type: "Processor",
    region: "Bangalore",
    email: "procurement@nutrigrain.in",
    phone: "+91 80 4567 8901"
  },
  {
    id: "buyer-002",
    name: "Millet Magic Startup",
    type: "Startup",
    region: "Hyderabad",
    email: "orders@milletmagic.com",
    phone: "+91 40 2345 6789"
  },
  {
    id: "buyer-003",
    name: "Organic Harvest Foods",
    type: "Processor",
    region: "Mumbai",
    email: "buy@organicharvest.co.in",
    phone: "+91 22 3456 7890"
  },
  {
    id: "buyer-004",
    name: "Green Earth Distributors",
    type: "Wholesaler",
    region: "Delhi",
    email: "contact@greenearth.in",
    phone: "+91 11 4567 8901"
  },
  {
    id: "buyer-005",
    name: "Shree Anna Snacks Co",
    type: "Startup",
    region: "Pune",
    email: "info@shreeanna snacks.com",
    phone: "+91 20 5678 9012"
  }
];

// Orders Data
export const orders: Order[] = [
  {
    id: "ORD-2024-001",
    batchId: "BATCH-2024-002",
    buyerId: "buyer-001",
    quantity: 980,
    totalPrice: 41160,
    status: "Payment Released",
    createdAt: "2024-01-19T10:00:00Z",
    deliveredAt: "2024-01-24T16:30:00Z"
  },
  {
    id: "ORD-2024-002",
    batchId: "BATCH-2024-006",
    buyerId: "buyer-002",
    quantity: 1350,
    totalPrice: 54000,
    status: "Delivered",
    createdAt: "2024-01-30T14:20:00Z",
    deliveredAt: "2024-02-05T11:15:00Z"
  },
  {
    id: "ORD-2024-003",
    batchId: "BATCH-2024-012",
    buyerId: "buyer-003",
    quantity: 1150,
    totalPrice: 44850,
    status: "Payment Released",
    createdAt: "2024-02-13T09:30:00Z",
    deliveredAt: "2024-02-18T14:00:00Z"
  },
  {
    id: "ORD-2024-004",
    batchId: "BATCH-2024-001",
    buyerId: "buyer-004",
    quantity: 500,
    totalPrice: 22500,
    status: "Dispatched",
    createdAt: "2024-02-15T11:45:00Z"
  },
  {
    id: "ORD-2024-005",
    batchId: "BATCH-2024-005",
    buyerId: "buyer-005",
    quantity: 800,
    totalPrice: 36800,
    status: "Placed",
    createdAt: "2024-02-16T13:00:00Z"
  }
];

// Consumer Products Data
export const products: Product[] = [
  {
    id: "prod-001",
    name: "Organic Finger Millet Flour",
    category: "Flour",
    price: 85,
    milletType: "Finger Millet",
    farmerId: "farmer-001",
    fpoId: "fpo-001",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400",
    rating: 4.8,
    story: "Grown by Rukmini Bisoi in the lush fields of Koraput, Odisha. Rich in calcium and iron."
  },
  {
    id: "prod-002",
    name: "Pearl Millet Energy Cookies",
    category: "Snacks",
    price: 120,
    milletType: "Pearl Millet",
    farmerId: "farmer-002",
    fpoId: "fpo-001",
    image: "https://images.unsplash.com/photo-1548365887-d3cef3f3092f?w=400",
    rating: 4.6,
    story: "Handcrafted from Ramesh's pearl millet harvest. Perfect for healthy snacking."
  },
  {
    id: "prod-003",
    name: "Foxtail Millet Breakfast Mix",
    category: "Breakfast",
    price: 95,
    milletType: "Foxtail Millet",
    farmerId: "farmer-005",
    fpoId: "fpo-002",
    image: "https://images.unsplash.com/photo-1517686748439-0f8e0c2a9a32?w=400",
    rating: 4.7,
    story: "Sourced from Lakshmi's organic farm in Warangal. Start your day healthy!"
  },
  {
    id: "prod-004",
    name: "Little Millet Pasta",
    category: "Pasta",
    price: 145,
    milletType: "Little Millet",
    farmerId: "farmer-004",
    fpoId: "fpo-001",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400",
    rating: 4.9,
    story: "Made from Basant's premium little millet. Gluten-free and nutritious!"
  },
  {
    id: "prod-005",
    name: "Sorghum Energy Bars",
    category: "Snacks",
    price: 180,
    milletType: "Sorghum",
    farmerId: "farmer-006",
    fpoId: "fpo-002",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400",
    rating: 4.5,
    story: "Venkat's sorghum transformed into convenient energy bars. Perfect for athletes!"
  },
  {
    id: "prod-006",
    name: "Mixed Millet Ladoo",
    category: "Sweets",
    price: 160,
    milletType: "Mixed Millets",
    farmerId: "farmer-009",
    fpoId: "fpo-003",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400",
    rating: 4.8,
    story: "Traditional recipe using Savita's finest millets from Maharashtra."
  },
  {
    id: "prod-007",
    name: "Finger Millet Noodles",
    category: "Noodles",
    price: 110,
    milletType: "Finger Millet",
    farmerId: "farmer-010",
    fpoId: "fpo-003",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    rating: 4.4,
    story: "Healthy alternative noodles from Suresh's sustainable farm."
  },
  {
    id: "prod-008",
    name: "Barnyard Millet Upma Mix",
    category: "Breakfast",
    price: 75,
    milletType: "Barnyard Millet",
    farmerId: "farmer-007",
    fpoId: "fpo-002",
    image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=400",
    rating: 4.6,
    story: "Anjali's barnyard millet - quick, nutritious breakfast solution."
  }
];

// KPI Data
export const kpiData = {
  totalTransactions: 312,
  avgPriceUplift: 18,
  avgTimeToPayment: 4.2,
  traceableBatches: 87,
  activeFarmers: 142,
  womenLedTransactions: 45,
  totalRevenue: 2340000,
  avgFarmerPrice: 43
};

// Analytics Data
export const priceTrendData = [
  { month: "Sep 2023", price: 35 },
  { month: "Oct 2023", price: 37 },
  { month: "Nov 2023", price: 38 },
  { month: "Dec 2023", price: 40 },
  { month: "Jan 2024", price: 42 },
  { month: "Feb 2024", price: 43 }
];

export const gradeDistribution = [
  { grade: "A", count: 145 },
  { grade: "B", count: 68 },
  { grade: "C", count: 22 }
];

export const fpoProduction = [
  { fpo: "Sindhu Millet", production: 28500 },
  { fpo: "Telangana Organic", production: 35200 },
  { fpo: "Maharashtra Shree Anna", production: 24800 }
];

export const ordersOverTime = [
  { month: "Sep", orders: 42 },
  { month: "Oct", orders: 58 },
  { month: "Nov", orders: 65 },
  { month: "Dec", orders: 72 },
  { month: "Jan", orders: 85 },
  { month: "Feb", orders: 98 }
];

// Government Schemes
export const governmentSchemes = [
  {
    id: "scheme-001",
    name: "PM Formalization of Micro Food Processing Enterprises (PMFME)",
    description: "35% credit-linked capital subsidy for setting up millet processing units",
    eligibility: "FPOs, SHGs, and Individual processors",
    maxAmount: "₹10 Lakh",
    status: "Active"
  },
  {
    id: "scheme-002",
    name: "POSHAN Abhiyaan Support",
    description: "Financial support for millet-based nutrition programs",
    eligibility: "Women-led SHGs focusing on millet products",
    maxAmount: "₹5 Lakh",
    status: "Active"
  },
  {
    id: "scheme-003",
    name: "FPO Formation & Promotion",
    description: "Equity grant and credit guarantee for registered FPOs",
    eligibility: "Newly registered FPOs (< 2 years old)",
    maxAmount: "₹15 Lakh",
    status: "Active"
  }
];

// AI Insights (simulated)
export const aiInsights = [
  {
    id: "insight-001",
    title: "Price Prediction",
    type: "prediction",
    content: "Based on historical trends and demand patterns, finger millet prices are expected to increase by 8-12% in the next quarter due to rising health consciousness and government promotion.",
    confidence: 84,
    chart: [
      { month: "Mar 2024", predicted: 46 },
      { month: "Apr 2024", predicted: 48 },
      { month: "May 2024", predicted: 49 },
      { month: "Jun 2024", predicted: 51 }
    ]
  },
  {
    id: "insight-002",
    title: "Demand Forecast",
    type: "forecast",
    content: "Pearl millet demand is projected to grow by 22% in urban markets, particularly in Bangalore and Hyderabad, driven by startup processors entering the health food segment.",
    confidence: 78,
    chart: [
      { month: "Mar 2024", demand: 12000 },
      { month: "Apr 2024", demand: 13500 },
      { month: "May 2024", demand: 14800 },
      { month: "Jun 2024", demand: 15500 }
    ]
  },
  {
    id: "insight-003",
    title: "Quality Consistency Score",
    type: "analysis",
    content: "FPOs in Telangana show highest grade consistency at 92%, while Odisha FPOs demonstrate strong improvement with 15% increase in Grade A batches over the last 3 months.",
    confidence: 91,
    chart: [
      { fpo: "Telangana", score: 92 },
      { fpo: "Odisha", score: 86 },
      { fpo: "Maharashtra", score: 88 }
    ]
  }
];

// Notifications
export interface Notification {
  id: string;
  type: "success" | "warning" | "info" | "error";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export const notifications: Notification[] = [
  {
    id: "N001",
    type: "warning",
    title: "Pending Batch Approval",
    message: "5 batches awaiting quality approval",
    timestamp: "2024-03-10T10:30:00",
    read: false,
    actionUrl: "/admin/batches"
  },
  {
    id: "N002",
    type: "success",
    title: "Payment Released",
    message: "₹26,000 released to FPO for batch delivery",
    timestamp: "2024-03-10T09:15:00",
    read: false
  },
  {
    id: "N003",
    type: "info",
    title: "New Order Received",
    message: "Buyer ordered 500kg Foxtail Millet",
    timestamp: "2024-03-09T16:45:00",
    read: true
  }
];

// User credentials for demo
export const demoUsers = [
  { email: "admin@shreeanna.com", password: "admin123", role: "admin", name: "Admin User" },
  { email: "buyer@shreeanna.com", password: "buyer123", role: "buyer", name: "NutriGrain Foods" },
  { email: "fpo@shreeanna.com", password: "fpo123", role: "fpo", name: "Sindhu Millet FPO", fpoId: "fpo-001" },
  { email: "farmer@shreeanna.com", password: "farmer123", role: "farmer", name: "Rukmini Bisoi", farmerId: "farmer-001", fpoId: "fpo-001" },
  { email: "consumer@shreeanna.com", password: "consumer123", role: "consumer", name: "Consumer User" }
];
