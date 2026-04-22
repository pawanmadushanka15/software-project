export const branches = [
  {
    id: 1,
    name: "GlamourX Colombo",
    slug: "colombo",
    address: "42 Galle Road, Colombo 03",
    phone: "+94 11 234 5678",
    email: "colombo@glamourx.lk",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
    banner: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1200&q=80",
    description: "Our flagship branch in the heart of Colombo, offering premium beauty services in a luxurious setting. Experience world-class treatments with our expert stylists.",
    rating: 4.9,
    reviewCount: 328,
    openingHours: {
      weekdays: "9:00 AM - 8:00 PM",
      saturday: "9:00 AM - 9:00 PM",
      sunday: "10:00 AM - 6:00 PM"
    },
    features: ["Parking Available", "WiFi", "Refreshments", "VIP Lounge"],
    mapUrl: "https://maps.google.com"
  },
  {
    id: 2,
    name: "GlamourX Kandy",
    slug: "kandy",
    address: "15 Peradeniya Road, Kandy",
    phone: "+94 81 234 5678",
    email: "kandy@glamourx.lk",
    image: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=800&q=80",
    banner: "https://images.unsplash.com/photo-1633681122956-4aaf33a41e42?w=1200&q=80",
    description: "Nestled in the cultural capital, our Kandy branch brings sophisticated beauty care to the hill country. A serene escape for your beauty needs.",
    rating: 4.8,
    reviewCount: 215,
    openingHours: {
      weekdays: "9:00 AM - 7:30 PM",
      saturday: "9:00 AM - 8:00 PM",
      sunday: "10:00 AM - 5:00 PM"
    },
    features: ["Parking Available", "WiFi", "Garden View"],
    mapUrl: "https://maps.google.com"
  },
  {
    id: 3,
    name: "GlamourX Galle",
    slug: "galle",
    address: "78 Lighthouse Street, Galle Fort",
    phone: "+94 91 234 5678",
    email: "galle@glamourx.lk",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
    banner: "https://images.unsplash.com/photo-1559599101-f09722fb4948?w=1200&q=80",
    description: "Located in the historic Galle Fort, this branch combines colonial charm with modern luxury beauty treatments. An unforgettable salon experience.",
    rating: 4.7,
    reviewCount: 189,
    features: ["WiFi", "Refreshments", "Ocean View"],
    openingHours: {
      weekdays: "9:30 AM - 7:00 PM",
      saturday: "9:00 AM - 8:00 PM",
      sunday: "10:00 AM - 5:00 PM"
    },
    mapUrl: "https://maps.google.com"
  }
];

export const services = [
  {
    id: 1,
    name: "Luxury Haircut & Styling",
    category: "Hair",
    price: 3500,
    duration: "45 min",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf08b?w=600&q=80",
    description: "Precision haircut with expert consultation, wash, and professional styling tailored to your face shape and lifestyle.",
    branchIds: [1, 2, 3]
  },
  {
    id: 2,
    name: "Hair Coloring & Highlights",
    category: "Hair",
    price: 8500,
    duration: "120 min",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",
    description: "Professional hair coloring using premium products. Includes balayage, highlights, ombre, and full color treatments.",
    branchIds: [1, 2, 3]
  },
  {
    id: 3,
    name: "Keratin Treatment",
    category: "Hair",
    price: 15000,
    duration: "180 min",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&q=80",
    description: "Smoothing keratin treatment for frizz-free, silky hair lasting up to 3 months. Includes premium aftercare products.",
    branchIds: [1, 2]
  },
  {
    id: 4,
    name: "Bridal Makeup Package",
    category: "Makeup",
    price: 25000,
    duration: "150 min",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80",
    description: "Complete bridal transformation including trial session, wedding day makeup, hairstyling, and touch-up kit.",
    branchIds: [1, 2, 3]
  },
  {
    id: 5,
    name: "Classic Facial",
    category: "Skincare",
    price: 5000,
    duration: "60 min",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80",
    description: "Deep cleansing facial with extraction, exfoliation, mask, and moisturizing. Customized for your skin type.",
    branchIds: [1, 2, 3]
  },
  {
    id: 6,
    name: "Gold Facial Treatment",
    category: "Skincare",
    price: 12000,
    duration: "90 min",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80",
    description: "Luxurious 24k gold facial for radiant, youthful skin. Includes gold mask, serum application, and LED therapy.",
    branchIds: [1]
  },
  {
    id: 7,
    name: "Manicure & Pedicure",
    category: "Nails",
    price: 4000,
    duration: "75 min",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80",
    description: "Complete nail care package including shaping, cuticle care, exfoliation, massage, and polish application.",
    branchIds: [1, 2, 3]
  },
  {
    id: 8,
    name: "Gel Nail Art",
    category: "Nails",
    price: 6000,
    duration: "90 min",
    image: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=600&q=80",
    description: "Custom gel nail art with premium brands. Choose from hundreds of designs or create your own unique look.",
    branchIds: [1, 2]
  },
  {
    id: 9,
    name: "Full Body Massage",
    category: "Spa",
    price: 8000,
    duration: "90 min",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80",
    description: "Relaxing full body massage using aromatic essential oils. Choose from Swedish, deep tissue, or hot stone techniques.",
    branchIds: [1, 2, 3]
  },
  {
    id: 10,
    name: "Aromatherapy Spa Package",
    category: "Spa",
    price: 18000,
    duration: "180 min",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbec6f?w=600&q=80",
    description: "Ultimate relaxation package: steam bath, body scrub, aromatherapy massage, facial, and herbal tea ceremony.",
    branchIds: [1]
  },
  {
    id: 11,
    name: "Beard Grooming",
    category: "Grooming",
    price: 2000,
    duration: "30 min",
    image: "https://images.unsplash.com/photo-1503951914875-452cb3d58c6e?w=600&q=80",
    description: "Professional beard shaping, trimming, and hot towel treatment. Includes beard oil application and styling.",
    branchIds: [1, 2, 3]
  },
  {
    id: 12,
    name: "Hair Spa Treatment",
    category: "Hair",
    price: 6500,
    duration: "60 min",
    image: "https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?w=600&q=80",
    description: "Deep conditioning hair spa with steam therapy, protein treatment, and scalp massage for damaged hair restoration.",
    branchIds: [1, 2, 3]
  }
];

export const staff = [
  {
    id: 1,
    name: "Ayesha Fernando",
    role: "Senior Stylist",
    specialization: "Hair Coloring & Styling",
    experience: "8 years",
    branchId: 1,
    branchName: "GlamourX Colombo",
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&q=80",
    rating: 4.9,
    bio: "Expert colorist trained in London. Specializes in balayage, vivid colors, and editorial styles.",
    available: true
  },
  {
    id: 2,
    name: "Nimal Perera",
    role: "Master Barber",
    specialization: "Men's Grooming",
    experience: "12 years",
    branchId: 1,
    branchName: "GlamourX Colombo",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    rating: 4.8,
    bio: "Award-winning barber with expertise in classic and modern men's cuts, beard sculpting, and grooming.",
    available: true
  },
  {
    id: 3,
    name: "Sachini Dias",
    role: "Makeup Artist",
    specialization: "Bridal & Editorial Makeup",
    experience: "6 years",
    branchId: 1,
    branchName: "GlamourX Colombo",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    rating: 4.9,
    bio: "Certified makeup artist specializing in bridal, fashion, and special occasion looks using luxury brands.",
    available: true
  },
  {
    id: 4,
    name: "Kamal Silva",
    role: "Spa Therapist",
    specialization: "Massage & Body Treatments",
    experience: "10 years",
    branchId: 2,
    branchName: "GlamourX Kandy",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    rating: 4.7,
    bio: "Certified therapist trained in Ayurvedic and Western massage techniques. Expert in stress relief treatments.",
    available: true
  },
  {
    id: 5,
    name: "Dilani Jayawardena",
    role: "Senior Stylist",
    specialization: "Hair Treatments & Styling",
    experience: "7 years",
    branchId: 2,
    branchName: "GlamourX Kandy",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    rating: 4.8,
    bio: "Versatile stylist with expertise in keratin treatments, hair restoration, and trendy hairstyles.",
    available: false
  },
  {
    id: 6,
    name: "Ruwan Bandara",
    role: "Nail Technician",
    specialization: "Nail Art & Extensions",
    experience: "5 years",
    branchId: 2,
    branchName: "GlamourX Kandy",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    rating: 4.6,
    bio: "Creative nail artist specializing in intricate gel nail designs, 3D art, and luxury nail extensions.",
    available: true
  },
  {
    id: 7,
    name: "Tharushi Wickrama",
    role: "Skincare Specialist",
    specialization: "Facials & Skin Treatments",
    experience: "9 years",
    branchId: 3,
    branchName: "GlamourX Galle",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
    rating: 4.9,
    bio: "Dermatology-trained aesthetician offering advanced facial treatments and personalized skincare consultations.",
    available: true
  },
  {
    id: 8,
    name: "Pradeep Kumara",
    role: "Hair Stylist",
    specialization: "Precision Cuts & Styling",
    experience: "6 years",
    branchId: 3,
    branchName: "GlamourX Galle",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
    rating: 4.7,
    bio: "Creative stylist known for precision cuts and innovative styling. Trained at L'Oréal Academy.",
    available: true
  },
  {
    id: 9,
    name: "Chamari Mendis",
    role: "Beauty Therapist",
    specialization: "Makeup & Skincare",
    experience: "4 years",
    branchId: 3,
    branchName: "GlamourX Galle",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80",
    rating: 4.6,
    bio: "Multi-talented beauty professional offering makeup, facials, and waxing services with a personal touch.",
    available: true
  }
];

export const reviews = [
  {
    id: 1,
    customerName: "Malini Samarasinghe",
    rating: 5,
    comment: "Absolutely amazing experience! The bridal package was worth every penny. Ayesha made me look stunning on my special day.",
    date: "2026-04-15",
    branchId: 1,
    branchName: "GlamourX Colombo",
    service: "Bridal Makeup Package",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80"
  },
  {
    id: 2,
    customerName: "Roshan De Silva",
    rating: 5,
    comment: "Best barber in town! Nimal really understands men's grooming. The hot towel shave was incredibly relaxing.",
    date: "2026-04-12",
    branchId: 1,
    branchName: "GlamourX Colombo",
    service: "Beard Grooming",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
  },
  {
    id: 3,
    customerName: "Nadeesha Perera",
    rating: 4,
    comment: "Loved the gold facial treatment! My skin felt so refreshed and glowing. The ambiance is truly luxurious.",
    date: "2026-04-10",
    branchId: 1,
    branchName: "GlamourX Colombo",
    service: "Gold Facial Treatment",
    avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&q=80"
  },
  {
    id: 4,
    customerName: "Sandun Fernando",
    rating: 5,
    comment: "The spa package in Kandy was a dream. The garden view while getting a massage was absolutely divine!",
    date: "2026-04-08",
    branchId: 2,
    branchName: "GlamourX Kandy",
    service: "Full Body Massage",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80"
  },
  {
    id: 5,
    customerName: "Hirushi Jayasuriya",
    rating: 5,
    comment: "Dilani worked magic on my damaged hair. The keratin treatment left my hair silky smooth. Highly recommend!",
    date: "2026-04-05",
    branchId: 2,
    branchName: "GlamourX Kandy",
    service: "Keratin Treatment",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80"
  },
  {
    id: 6,
    customerName: "Amaya Wickramasinghe",
    rating: 4,
    comment: "Beautiful nail art by Ruwan! He's so creative with designs. The gel nails lasted 3 weeks without chipping.",
    date: "2026-04-03",
    branchId: 2,
    branchName: "GlamourX Kandy",
    service: "Gel Nail Art",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80"
  },
  {
    id: 7,
    customerName: "Thilini Ranasinghe",
    rating: 5,
    comment: "The ocean view from the Galle branch is breathtaking. Tharushi's facial left my skin feeling brand new!",
    date: "2026-04-01",
    branchId: 3,
    branchName: "GlamourX Galle",
    service: "Classic Facial",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80"
  },
  {
    id: 8,
    customerName: "Kasun Rajapakse",
    rating: 5,
    comment: "Pradeep gave me the best haircut I've ever had. He really listens to what you want and delivers perfection.",
    date: "2026-03-28",
    branchId: 3,
    branchName: "GlamourX Galle",
    service: "Luxury Haircut & Styling",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80"
  }
];

export const appointments = [
  {
    id: "APT-001",
    customerName: "Malini Samarasinghe",
    phone: "+94 77 123 4567",
    service: "Bridal Makeup Package",
    staff: "Sachini Dias",
    branch: "GlamourX Colombo",
    branchId: 1,
    date: "2026-04-22",
    time: "10:00 AM",
    status: "confirmed",
    amount: 25000,
    notes: "Trial session completed. Final look confirmed."
  },
  {
    id: "APT-002",
    customerName: "Roshan De Silva",
    phone: "+94 76 234 5678",
    service: "Beard Grooming",
    staff: "Nimal Perera",
    branch: "GlamourX Colombo",
    branchId: 1,
    date: "2026-04-22",
    time: "11:30 AM",
    status: "confirmed",
    amount: 2000,
    notes: ""
  },
  {
    id: "APT-003",
    customerName: "Nadeesha Perera",
    phone: "+94 71 345 6789",
    service: "Gold Facial Treatment",
    staff: "Tharushi Wickrama",
    branch: "GlamourX Galle",
    branchId: 3,
    date: "2026-04-22",
    time: "2:00 PM",
    status: "pending",
    amount: 12000,
    notes: "First time customer, sensitive skin."
  },
  {
    id: "APT-004",
    customerName: "Sandun Fernando",
    phone: "+94 70 456 7890",
    service: "Full Body Massage",
    staff: "Kamal Silva",
    branch: "GlamourX Kandy",
    branchId: 2,
    date: "2026-04-22",
    time: "3:00 PM",
    status: "confirmed",
    amount: 8000,
    notes: "Prefers deep tissue technique."
  },
  {
    id: "APT-005",
    customerName: "Hirushi Jayasuriya",
    phone: "+94 75 567 8901",
    service: "Keratin Treatment",
    staff: "Dilani Jayawardena",
    branch: "GlamourX Kandy",
    branchId: 2,
    date: "2026-04-23",
    time: "9:00 AM",
    status: "pending",
    amount: 15000,
    notes: "Second session."
  },
  {
    id: "APT-006",
    customerName: "Amaya Wickramasinghe",
    phone: "+94 78 678 9012",
    service: "Gel Nail Art",
    staff: "Ruwan Bandara",
    branch: "GlamourX Kandy",
    branchId: 2,
    date: "2026-04-23",
    time: "10:30 AM",
    status: "confirmed",
    amount: 6000,
    notes: "Wants floral design."
  },
  {
    id: "APT-007",
    customerName: "Thilini Ranasinghe",
    phone: "+94 72 789 0123",
    service: "Classic Facial",
    staff: "Chamari Mendis",
    branch: "GlamourX Galle",
    branchId: 3,
    date: "2026-04-23",
    time: "1:00 PM",
    status: "completed",
    amount: 5000,
    notes: ""
  },
  {
    id: "APT-008",
    customerName: "Kasun Rajapakse",
    phone: "+94 74 890 1234",
    service: "Luxury Haircut & Styling",
    staff: "Pradeep Kumara",
    branch: "GlamourX Galle",
    branchId: 3,
    date: "2026-04-23",
    time: "4:00 PM",
    status: "cancelled",
    amount: 3500,
    notes: "Rescheduled to next week."
  },
  {
    id: "APT-009",
    customerName: "Dilshan Wickrama",
    phone: "+94 77 901 2345",
    service: "Hair Coloring & Highlights",
    staff: "Ayesha Fernando",
    branch: "GlamourX Colombo",
    branchId: 1,
    date: "2026-04-24",
    time: "10:00 AM",
    status: "confirmed",
    amount: 8500,
    notes: "Balayage - reference photos shared."
  },
  {
    id: "APT-010",
    customerName: "Chamathka Perera",
    phone: "+94 76 012 3456",
    service: "Aromatherapy Spa Package",
    staff: "Kamal Silva",
    branch: "GlamourX Colombo",
    branchId: 1,
    date: "2026-04-24",
    time: "11:00 AM",
    status: "pending",
    amount: 18000,
    notes: "Birthday treat - add complimentary herbal tea."
  }
];

export const transactions = [
  { id: "TXN-001", appointmentId: "APT-007", customerName: "Thilini Ranasinghe", service: "Classic Facial", branch: "GlamourX Galle", amount: 5000, method: "Card", date: "2026-04-23", status: "completed" },
  { id: "TXN-002", appointmentId: "APT-001", customerName: "Malini Samarasinghe", service: "Bridal Makeup Package", branch: "GlamourX Colombo", amount: 25000, method: "Bank Transfer", date: "2026-04-22", status: "completed" },
  { id: "TXN-003", appointmentId: "APT-002", customerName: "Roshan De Silva", service: "Beard Grooming", branch: "GlamourX Colombo", amount: 2000, method: "Cash", date: "2026-04-22", status: "completed" },
  { id: "TXN-004", appointmentId: "APT-004", customerName: "Sandun Fernando", service: "Full Body Massage", branch: "GlamourX Kandy", amount: 8000, method: "Card", date: "2026-04-22", status: "completed" },
  { id: "TXN-005", appointmentId: "APT-006", customerName: "Amaya Wickramasinghe", service: "Gel Nail Art", branch: "GlamourX Kandy", amount: 6000, method: "Cash", date: "2026-04-23", status: "pending" },
  { id: "TXN-006", appointmentId: "APT-009", customerName: "Dilshan Wickrama", service: "Hair Coloring", branch: "GlamourX Colombo", amount: 8500, method: "Card", date: "2026-04-24", status: "pending" },
  { id: "TXN-007", appointmentId: "APT-010", customerName: "Chamathka Perera", service: "Spa Package", branch: "GlamourX Colombo", amount: 18000, method: "Bank Transfer", date: "2026-04-24", status: "pending" },
  { id: "TXN-008", appointmentId: "APT-003", customerName: "Nadeesha Perera", service: "Gold Facial", branch: "GlamourX Galle", amount: 12000, method: "Card", date: "2026-04-22", status: "completed" }
];

export const revenueSummary = {
  totalRevenue: 2850000,
  monthlyRevenue: 485000,
  weeklyRevenue: 124500,
  todayRevenue: 35000,
  totalBookings: 1247,
  monthlyBookings: 189,
  todayBookings: 12,
  pendingAppointments: 8,
  activeStaff: 9,
  branchPerformance: [
    { branch: "Colombo", revenue: 1250000, bookings: 548, rating: 4.9 },
    { branch: "Kandy", revenue: 890000, bookings: 412, rating: 4.8 },
    { branch: "Galle", revenue: 710000, bookings: 287, rating: 4.7 }
  ],
  monthlyData: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    colombo: [95, 110, 105, 125, 130, 140, 135, 145, 150, 155, 160, 150],
    kandy: [70, 75, 80, 85, 90, 95, 88, 92, 98, 100, 105, 102],
    galle: [55, 60, 58, 65, 70, 72, 68, 75, 78, 80, 82, 80]
  }
};

export const serviceCategories = ["All", "Hair", "Skincare", "Makeup", "Nails", "Spa", "Grooming"];

export const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
  "6:00 PM", "6:30 PM", "7:00 PM"
];
