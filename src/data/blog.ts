export interface BlogPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  author: string;
  authorImage: string;
  image: string;
  excerpt: string;
  date: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "b1",
    title: "Top 10 Localities to Invest in Bengaluru in 2026",
    category: "Investment",
    readTime: "8 min read",
    author: "Rajesh Kumar",
    authorImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80",
    image: "https://images.unsplash.com/photo-1596176530569-112f307617bb?w=800&q=80",
    excerpt: "Discover the fastest-growing neighbourhoods in India's Silicon Valley with the best ROI potential.",
    date: "Jun 28, 2026",
  },
  {
    id: "b2",
    title: "RERA Compliance: What Every Homebuyer Must Know",
    category: "Legal",
    readTime: "6 min read",
    author: "Priya Sharma",
    authorImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&q=80",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    excerpt: "A comprehensive guide to understanding RERA regulations and protecting your property investment.",
    date: "Jun 25, 2026",
  },
  {
    id: "b3",
    title: "Home Loan Interest Rates: Complete Guide for 2026",
    category: "Finance",
    readTime: "10 min read",
    author: "Amit Patel",
    authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    excerpt: "Compare home loan rates across major banks and learn tips to get the best deal on your mortgage.",
    date: "Jun 22, 2026",
  },
  {
    id: "b4",
    title: "Vastu Tips for Your New Home",
    category: "Lifestyle",
    readTime: "5 min read",
    author: "Lakshmi Iyer",
    authorImage: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    excerpt: "Essential Vastu Shastra principles to create a harmonious and prosperous living space.",
    date: "Jun 18, 2026",
  },
  {
    id: "b5",
    title: "Smart Home Technology for Modern Indian Homes",
    category: "Technology",
    readTime: "7 min read",
    author: "Vikram Singh",
    authorImage: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=80",
    excerpt: "Transform your home with the latest smart home gadgets and automation systems available in India.",
    date: "Jun 15, 2026",
  },
  {
    id: "b6",
    title: "Commercial Real Estate Trends in Metro Cities",
    category: "Commercial",
    readTime: "9 min read",
    author: "Ananya Reddy",
    authorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    excerpt: "An analysis of office space demand, co-working trends, and commercial property investment opportunities.",
    date: "Jun 12, 2026",
  },
];

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  image: string;
  rating: number;
  text: string;
  property: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Arjun Mehta",
    location: "Bengaluru",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    rating: 5,
    text: "KMR Groups made finding our dream home incredibly easy. The team was professional, transparent, and supportive throughout the process.",
    property: "Prestige Lakeside Habitat",
  },
  {
    id: "t2",
    name: "Sneha Gupta",
    location: "Mumbai",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    rating: 5,
    text: "Outstanding service! They understood exactly what we were looking for and showed us properties that matched our budget and preferences perfectly.",
    property: "Godrej Platinum",
  },
  {
    id: "t3",
    name: "Karthik Nair",
    location: "Gurugram",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    rating: 5,
    text: "As a first-time homebuyer, I was nervous about the process. KMR Groups guided me through every step, from site visits to documentation. Highly recommended!",
    property: "DLF The Camellias",
  },
];

export interface FAQ {
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    question: "How do I schedule a property visit?",
    answer: "You can schedule a visit by clicking the 'Contact Agent' button on any property page, or by filling out the contact form. Our team will confirm your appointment within 24 hours.",
  },
  {
    question: "What documents are required to buy a property?",
    answer: "Typically you'll need identity proof (Aadhaar/PAN), address proof, income documents, bank statements, and property-related documents like sale deed, encumbrance certificate, and RERA registration.",
  },
  {
    question: "Do you charge brokerage fees?",
    answer: "Our team will clearly explain service details and process support based on your property requirement.",
  },
  {
    question: "How can I verify if a project is RERA registered?",
    answer: "All our listed projects display their RERA registration number. You can verify any project on the official state RERA website using the registration ID provided on the project page.",
  },
  {
    question: "Can I get home loan guidance through KMR Groups?",
    answer: "Yes. Our team can guide you through the home loan process and help you understand the required steps and documentation.",
  },
];
