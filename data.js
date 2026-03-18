const products = [
    {
        id: 1,
        name: "Air Max 270",
        brand: "Nike",
        category: "Running",
        price: 150,
        oldPrice: 180,
        gender: "Men",
        sizes: [40, 41, 42, 43, 44, 45],
        colors: ["#000000", "#FFFFFF", "#FF4D00"],
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1000&auto=format&fit=crop"
        ],
        badge: "Sale",
        description: "The Nike Air Max 270 delivers visible cushioning under every step. Updated for modern comfort, it nods to the original 180 with its exaggerated tongue top and heritage tongue logo."
    },
    {
        id: 2,
        name: "Samba OG",
        brand: "Adidas",
        category: "Lifestyle",
        price: 100,
        oldPrice: null,
        gender: "Unisex",
        sizes: [38, 39, 40, 41, 42, 43, 44],
        colors: ["#FFFFFF", "#000000"],
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1588099768531-a72d4a198538?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1588099768531-a72d4a198538?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop"
        ],
        badge: "Popular",
        description: "Born on the pitch, the Samba is a timeless icon of street style. This silhouette stays true to its legacy with a tasteful, low-profile, soft leather upper, suede overlays and gum sole."
    },
    {
        id: 3,
        name: "New Balance 550",
        brand: "New Balance",
        category: "Lifestyle",
        price: 120,
        oldPrice: null,
        gender: "Unisex",
        sizes: [39, 40, 41, 42, 43, 44],
        colors: ["#FFFFFF", "#004080"],
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1000&auto=format&fit=crop"
        ],
        badge: "New",
        description: "The 550 is a tribute to the original 1989 basketball shoe. Offering a clean, simple look, it's a versatile choice for any outfit."
    },
    {
        id: 4,
        name: "RS-X Efekt",
        brand: "Puma",
        category: "Sport",
        price: 110,
        oldPrice: 130,
        gender: "Men",
        sizes: [40, 41, 42, 43, 44],
        colors: ["#000000", "#FFD700"],
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1597043530274-f8991f600f27?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1597043530274-f8991f600f27?q=80&w=1000&auto=format&fit=crop"
        ],
        badge: "Sale",
        description: "The RS-X is back. This future-retro silhouette made waves when it dropped in 2018, celebrated for its disruptive design, fresh material mixes, and bold colors."
    },
    {
        id: 5,
        name: "Chuck Taylor 70",
        brand: "Converse",
        category: "Lifestyle",
        price: 85,
        oldPrice: null,
        gender: "Unisex",
        sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
        colors: ["#000000", "#FFFFFF", "#FF0000"],
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1627340061595-6490602070f8?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1627340061595-6490602070f8?q=80&w=1000&auto=format&fit=crop"
        ],
        badge: "Popular",
        description: "The Chuck 70 mixes the best details from the '70s-era Chuck with impeccable craftsmanship and premium materials."
    },
    {
        id: 6,
        name: "Club C 85",
        brand: "Reebok",
        category: "Lifestyle",
        price: 90,
        oldPrice: null,
        gender: "Unisex",
        sizes: [37, 38, 39, 40, 41, 42, 43],
        colors: ["#FFFFFF", "#006400"],
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1615290642882-6b9501729a27?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1615290642882-6b9501729a27?q=80&w=1000&auto=format&fit=crop"
        ],
        badge: "",
        description: "Clean, classic style inspired by the tennis court. The Club C 85 is a legend that never goes out of style."
    },
    {
        id: 7,
        name: "Old Skool",
        brand: "Vans",
        category: "Lifestyle",
        price: 75,
        oldPrice: null,
        gender: "Unisex",
        sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
        colors: ["#000000", "#FFFFFF"],
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1000&auto=format&fit=crop"
        ],
        badge: "Popular",
        description: "The Old Skool, the Vans classic skate shoe and first to bare the iconic sidestripe, is a low top lace-up featuring sturdy canvas and suede uppers."
    },
    {
        id: 8,
        name: "Forum Low",
        brand: "Adidas",
        category: "Lifestyle",
        price: 110,
        oldPrice: null,
        gender: "Men",
        sizes: [40, 41, 42, 43, 44, 45],
        colors: ["#FFFFFF", "#00008B"],
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop"
        ],
        badge: "New",
        description: "The Adidas Forum has been a staple in basketball and streetwear culture for decades. This low-top version stays true to the original with its signature strap."
    },
    {
        id: 9,
        name: "Air Jordan 1 Low",
        brand: "Nike",
        category: "Lifestyle",
        price: 130,
        oldPrice: null,
        gender: "Unisex",
        sizes: [38, 39, 40, 41, 42, 43, 44, 45],
        colors: ["#FF0000", "#000000", "#FFFFFF"],
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1000&auto=format&fit=crop"
        ],
        badge: "Hot",
        description: "Inspired by the original AJ1, this low-top edition provides a clean, classic look that's familiar yet always fresh."
    },
    {
        id: 10,
        name: "990v6",
        brand: "New Balance",
        category: "Running",
        price: 200,
        oldPrice: null,
        gender: "Men",
        sizes: [40, 41, 42, 43, 44, 45, 46],
        colors: ["#808080", "#000000"],
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1000&auto=format&fit=crop"
        ],
        badge: "Premium",
        description: "The 990v6 is the latest evolution of the iconic 990 series. Designed for superior comfort and performance."
    },
    {
        id: 11,
        name: "Ultraboost Light",
        brand: "Adidas",
        category: "Running",
        price: 190,
        oldPrice: 220,
        gender: "Women",
        sizes: [36, 37, 38, 39, 40, 41],
        colors: ["#FFFFFF", "#FFC0CB"],
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=1000&auto=format&fit=crop"
        ],
        badge: "Sale",
        description: "Experience epic energy with the new Ultraboost Light, the lightest Ultraboost ever."
    },
    {
        id: 12,
        name: "Suede Classic",
        brand: "Puma",
        category: "Lifestyle",
        price: 80,
        oldPrice: null,
        gender: "Unisex",
        sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
        colors: ["#000080", "#FFFFFF"],
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1000&auto=format&fit=crop"
        ],
        badge: "Classic",
        description: "The Suede Classic is a cornerstone of Puma's heritage. A timeless design that continues to influence modern street style."
    },
    {
        id: 13,
        name: "Classic Leather",
        brand: "Reebok",
        category: "Lifestyle",
        price: 85,
        oldPrice: null,
        gender: "Unisex",
        sizes: [37, 38, 39, 40, 41, 42, 43, 44],
        colors: ["#FFFFFF", "#000000"],
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1000&auto=format&fit=crop"
        ],
        badge: "",
        description: "You don't need all the fancy technology. You just need a solid pair of leather kicks."
    },
    {
        id: 14,
        name: "Air Force 1 '07",
        brand: "Nike",
        category: "Lifestyle",
        price: 115,
        oldPrice: null,
        gender: "Unisex",
        sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44, 45],
        colors: ["#FFFFFF"],
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop"
        ],
        badge: "Must Have",
        description: "The radiance lives on in the Nike Air Force 1 '07, the b-ball icon that puts a fresh spin on what you know best."
    },
    {
        id: 15,
        name: "NMD_R1",
        brand: "Adidas",
        category: "Lifestyle",
        price: 150,
        oldPrice: 170,
        gender: "Men",
        sizes: [40, 41, 42, 43, 44, 45],
        colors: ["#000000", "#FFFFFF"],
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=1000&auto=format&fit=crop"
        ],
        badge: "Sale",
        description: "The NMD_R1 combines techy innovations with streetwear style for a look that's perfect for city exploration."
    },
    {
        id: 16,
        name: "2002R",
        brand: "New Balance",
        category: "Lifestyle",
        price: 145,
        oldPrice: null,
        gender: "Unisex",
        sizes: [38, 39, 40, 41, 42, 43, 44],
        colors: ["#D3D3D3", "#FFFFFF"],
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1000&auto=format&fit=crop"
        ],
        badge: "Trending",
        description: "The 2002R offers a clean, versatile aesthetic with unmatched comfort features."
    }
];

const categories = ["All", "Running", "Lifestyle", "Sport", "Training"];
const brands = ["All", "Nike", "Adidas", "New Balance", "Puma", "Converse", "Reebok", "Vans"];
const genders = ["All", "Men", "Women", "Unisex"];

export { products, categories, brands, genders };
