export interface Project {
  id: string;
  name: string;
  builder: string;
  builderLogo: string;
  startingPrice: number;
  location: string;
  city: string;
  possessionDate: string;
  status: string;
  reraId: string;
  image: string;
  bhk: string;
}

export const projects: Project[] = [
  {
    id: "p1",
    name: "Prestige City",
    builder: "Prestige Group",
    builderLogo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&q=80",
    startingPrice: 4500000,
    location: "Sarjapur Road",
    city: "Bengaluru",
    possessionDate: "Dec 2026",
    status: "Under Construction",
    reraId: "PRM/KA/RERA/1251/446/PR/180615/000123",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    bhk: "1, 2, 3, 4 BHK",
  },
  {
    id: "p2",
    name: "DLF The Crest",
    builder: "DLF Limited",
    builderLogo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&q=80",
    startingPrice: 28000000,
    location: "Golf Course Road",
    city: "Gurugram",
    possessionDate: "Mar 2027",
    status: "New Launch",
    reraId: "HRERA/GGM/1234/2024/001",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    bhk: "3, 4, 5 BHK",
  },
  {
    id: "p3",
    name: "Lodha Amara",
    builder: "Lodha Group",
    builderLogo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&q=80",
    startingPrice: 8900000,
    location: "Thane West",
    city: "Mumbai",
    possessionDate: "Jun 2026",
    status: "Under Construction",
    reraId: "P51700012345",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    bhk: "1, 2, 3 BHK",
  },
  {
    id: "p4",
    name: "Godrej Palm Retreat",
    builder: "Godrej Properties",
    builderLogo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&q=80",
    startingPrice: 6200000,
    location: "Noida Expressway",
    city: "Noida",
    possessionDate: "Sep 2026",
    status: "Ready to Move",
    reraId: "UPRERAPRJ12345",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    bhk: "2, 3 BHK",
  },
  {
    id: "p5",
    name: "Brigade Cornerstone",
    builder: "Brigade Group",
    builderLogo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&q=80",
    startingPrice: 3800000,
    location: "Electronic City",
    city: "Bengaluru",
    possessionDate: "Jan 2027",
    status: "Pre-Launch",
    reraId: "PRM/KA/RERA/1251/446/PR/180615/000456",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    bhk: "1, 2, 3 BHK",
  },
  {
    id: "p6",
    name: "Tata New Haven",
    builder: "Tata Housing",
    builderLogo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&q=80",
    startingPrice: 7500000,
    location: "Hinjewadi",
    city: "Pune",
    possessionDate: "Aug 2026",
    status: "Under Construction",
    reraId: "P52100023456",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
    bhk: "2, 3, 4 BHK",
  },
  {
    id: "p7",
    name: "Phoenix Kessaku",
    builder: "Phoenix Mills",
    builderLogo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&q=80",
    startingPrice: 15000000,
    location: "Rajajinagar",
    city: "Bengaluru",
    possessionDate: "Dec 2025",
    status: "Ready to Move",
    reraId: "PRM/KA/RERA/1251/446/PR/180615/000789",
    image: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&q=80",
    bhk: "3, 4 BHK",
  },
  {
    id: "p8",
    name: "Sobha Dream Gardens",
    builder: "Sobha Limited",
    builderLogo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&q=80",
    startingPrice: 5500000,
    location: "Gachibowli",
    city: "Hyderabad",
    possessionDate: "Apr 2027",
    status: "New Launch",
    reraId: "P02400003456",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    bhk: "2, 3 BHK",
  },
];
