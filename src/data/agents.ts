export interface Agent {
  id: string;
  name: string;
  company: string;
  photo: string;
  rating: number;
  experience: number;
  propertiesSold: number;
  phone: string;
  email: string;
  specialties: string[];
}

export const agents: Agent[] = [
  {
    id: "1",
    name: "Rajesh Kumar",
    company: "KMR Groups",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    rating: 4.9,
    experience: 12,
    propertiesSold: 245,
    phone: "6380555564",
    email: "rajesh@propvista.in",
    specialties: ["Luxury Apartments", "Bengaluru"],
  },
  {
    id: "2",
    name: "Priya Sharma",
    company: "Elite Estates",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    rating: 4.8,
    experience: 10,
    propertiesSold: 198,
    phone: "+91 98765 43211",
    email: "priya@eliteestates.in",
    specialties: ["Villas", "Gurugram"],
  },
  {
    id: "3",
    name: "Amit Patel",
    company: "Mumbai Homes",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    rating: 4.9,
    experience: 15,
    propertiesSold: 312,
    phone: "+91 98765 43212",
    email: "amit@mumbaihomes.in",
    specialties: ["Premium Properties", "Mumbai"],
  },
  {
    id: "4",
    name: "Lakshmi Iyer",
    company: "South India Properties",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    rating: 4.7,
    experience: 8,
    propertiesSold: 156,
    phone: "+91 98765 43213",
    email: "lakshmi@southindiaprops.in",
    specialties: ["Apartments", "Chennai"],
  },
  {
    id: "5",
    name: "Vikram Singh",
    company: "NCR Realty Hub",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    rating: 4.6,
    experience: 9,
    propertiesSold: 178,
    phone: "+91 98765 43214",
    email: "vikram@ncrrealty.in",
    specialties: ["Commercial", "Delhi NCR"],
  },
  {
    id: "6",
    name: "Ananya Reddy",
    company: "Hyderabad Estates",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    rating: 4.8,
    experience: 7,
    propertiesSold: 134,
    phone: "+91 98765 43215",
    email: "ananya@hyderabadestates.in",
    specialties: ["New Projects", "Hyderabad"],
  },
];
