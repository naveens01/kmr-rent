export interface City {
  name: string;
  slug: string;
  image: string;
  properties: number;
  avgPrice: string;
}

export const cities: City[] = [
  { name: "Bengaluru", slug: "bengaluru", image: "https://images.unsplash.com/photo-1596176530569-112f307617bb?w=600&q=80", properties: 12500, avgPrice: "₹85 L" },
  { name: "Chennai", slug: "chennai", image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80", properties: 8200, avgPrice: "₹72 L" },
  { name: "Hyderabad", slug: "hyderabad", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600&q=80", properties: 9800, avgPrice: "₹68 L" },
  { name: "Mumbai", slug: "mumbai", image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=600&q=80", properties: 15600, avgPrice: "₹1.8 Cr" },
  { name: "Pune", slug: "pune", image: "https://images.unsplash.com/photo-1590899677801-da791a5eb3db?w=600&q=80", properties: 7400, avgPrice: "₹65 L" },
  { name: "Delhi NCR", slug: "delhi-ncr", image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80", properties: 11200, avgPrice: "₹95 L" },
  { name: "Noida", slug: "noida", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80", properties: 6800, avgPrice: "₹58 L" },
  { name: "Gurugram", slug: "gurugram", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80", properties: 8900, avgPrice: "₹1.2 Cr" },
  { name: "Kolkata", slug: "kolkata", image: "https://images.unsplash.com/photo-1558431382-27e303142255?w=600&q=80", properties: 5600, avgPrice: "₹55 L" },
  { name: "Ahmedabad", slug: "ahmedabad", image: "https://images.unsplash.com/photo-1596178847003-3d921d11d939?w=600&q=80", properties: 4900, avgPrice: "₹48 L" },
];

export const categories = [
  { name: "Apartments", icon: "Building2", count: 45000, image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80" },
  { name: "Villas", icon: "Home", count: 8500, image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&q=80" },
  { name: "Independent Houses", icon: "House", count: 12000, image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80" },
  { name: "Plots", icon: "Map", count: 18000, image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80" },
  { name: "Commercial Offices", icon: "Briefcase", count: 6200, image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80" },
  { name: "Shops", icon: "Store", count: 9800, image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80" },
  { name: "Warehouses", icon: "Warehouse", count: 3400, image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80" },
];
