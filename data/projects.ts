export interface Project {
    id: string;
    title: string;
    category: "Villas" | "Interiors" | "Completed";
    description: string;
    details: string;
    image: string;
    colors: string[];
    specs?: {
        size: string;
        features: string[];
    };
}

export const projects: Project[] = [
    {
        id: "modern-villa",
        title: "1200 sqm Modern Villa",
        category: "Villas",
        description: "Premium quality materials and stunning finishes with considerable outdoor space.",
        details: "The 1200 sqm modern villa featuring a considerable outdoor space and a private swimming pool exhibits a modern architectural look with premium quality materials and stunning finishes, it boasts of ensuites bedroom which gives every occupants its privacy.",
        image: "/projects/modern-villa.jpg",
        colors: ["#808080", "#228B22"],
        specs: {
            size: "1200 sqm",
            features: ["Private swimming pool", "Ensuite bedrooms", "Premium finishes"],
        }
    },
    {
        id: "minimalist-villa",
        title: "Contemporary Minimalist Villa",
        category: "Villas",
        description: "6 Bedroom Ensuite highlighting grays, beiges and shades of white.",
        details: "This Contemporary villa embraces minimalist elements highlighting grays, beiges and shade of white featuring a 6 Bedroom Ensuite with considerable indoor space for fun and entertainment. it boasts of a Boys Quarter for other anxilliary staff, swimming pool, parking spaces and balcony for the bedrooms.",
        image: "/projects/minimalist-villa.jpg",
        colors: ["#808080", "#F5F5DC", "#FFFFFF"],
        specs: {
            size: "6 Bedroom Ensuite",
            features: ["Boys Quarter", "Swimming pool", "Parking spaces", "Balcony"],
        }
    },
    {
        id: "luxury-minimalist",
        title: "Luxury Minimalist Villa",
        category: "Villas",
        description: "3000 sqm Luxury villa with Grand Helical stairs.",
        details: "The 3000 sqm Luxury Minimalist Contemporary villa features a Grand Helical stairs that welcome the guests with a Guest Room on the Ground Floor and the remaining rooms on the first floor and the entertainment space on the second floor, it boasts of his own private pool which opens to the gazebo, It exhibits a luxurious minimalist architectural look.",
        image: "/projects/luxury-minimalist.jpg",
        colors: ["#808080", "#001F3F", "#8B4513", "#228B22"],
        specs: {
            size: "3000 sqm",
            features: ["Grand Helical stairs", "Private pool", "Gazebo", "Entertainment space"],
        }
    },
    {
        id: "private-home",
        title: "800 sqm Private Home",
        category: "Villas",
        description: "A peaceful hideout from urban life.",
        details: "The idea of the 800 sqm private home was to create a small space for the clients and his family that would serve as a form of hideout from the urban life, it features a considerable space for parking and it boasts of four ensuites bedroom which gives every occupants in the home its privacy.",
        image: "/projects/private-home.jpg",
        colors: ["#001F3F", "#000000", "#8B4513", "#808080", "#228B22"],
        specs: {
            size: "800 sqm",
            features: ["Parking space", "4 Ensuite bedrooms", "Privacy-focused design"],
        }
    },
    {
        id: "penthouse-villa",
        title: "Penthouse Villa",
        category: "Villas",
        description: "Simple and candid home design blending with surroundings.",
        details: "The Penthouse villa is a simple and candid home design that perfectly blends with its surroundings. Natural light and materials are the main components of this villa design, also it gives a combination of outdoor and indoor living with simple sliding glass doors and partitions.",
        image: "/projects/penthouse-villa.jpg",
        colors: ["#808080", "#000000", "#228B22", "#001F3F"],
        specs: {
            size: "Penthouse",
            features: ["Natural light", "Outdoor-indoor living", "Sliding glass doors"],
        }
    },
    {
        id: "riya-apartment",
        title: "Riya Apartment",
        category: "Completed",
        description: "18 storey building completed in 2024.",
        details: "Riya Apartment/Wild Residence: This is an 18 storey building next to Avenue Hospital that was completed in 2024. The scope of the project was design and also project management under a supervisor.",
        image: "/projects/riya-apartment.jpg",
        colors: ["#808080", "#A9A9A9"],
        specs: {
            size: "18 Storey",
            features: ["Avenue Hospital Area", "Project Management", "Completed 2024"],
        }
    }
];
