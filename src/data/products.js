import crimsonVelvetDressImg from "../assets/christmas-crimson-velvet-dress.jpg";
import goldSequinDressImg from "../assets/christmas-gold-sequin-dress.jpg";
import emeraldSatinTopImg from "../assets/christmas-emerald-satin-top.jpg";
import champagneSilkBlouseImg from "../assets/christmas-champagne-silk-blouse.jpg";
import pearlOrganzaTopImg from "../assets/christmas-pearl-organza-top.jpg";
import emeraldVelvetDressImg from "../assets/christmas-emerald-velvet-dress.jpg";

const products = [
    {
        id: 1,
        brand: "DAISY LANE",
        name: "Rosie Floral Mini Dress",
        category: "Dresses",
        price: 1299,
        mrp: 1999,
        discount: 35,
        sizes: ["XS", "S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600"
    },
    {
        id: 13,
        brand: "DAISY LANE",
        name: "Crimson Velvet Party Dress",
        category: "Dresses",
        price: 1699,
        mrp: 3399,
        discount: 50,
        isChristmas: true,
        sizes: ["XS", "S", "M", "L", "XL"],
        image: crimsonVelvetDressImg
    },
    {
        id: 2,
        brand: "DAISY LANE",
        name: "Cloud Nine Lace Top",
        category: "Tops",
        price: 899,
        mrp: 1499,
        discount: 40,
        sizes: ["XS", "S", "M", "L"],
        image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=600"
    },
    {
        id: 3,
        brand: "DAISY LANE",
        name: "Midnight Muse Dress",
        category: "Dresses",
        price: 1499,
        mrp: 2499,
        discount: 40,
        sizes: ["XS", "S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600"
    },
    {
        id: 15,
        brand: "DAISY LANE",
        name: "Emerald Satin Cowl Top",
        category: "Tops",
        price: 1099,
        mrp: 1999,
        discount: 45,
        isChristmas: true,
        sizes: ["XS", "S", "M", "L"],
        image: emeraldSatinTopImg
    },
    {
        id: 4,
        brand: "DAISY LANE",
        name: "Blush Hour Bow Top",
        category: "Tops",
        price: 799,
        mrp: 1199,
        discount: 33,
        sizes: ["XS", "S", "M", "L"],
        image: "https://images.unsplash.com/photo-1564257577-6a9c1f2f5e0d?w=600"
    },
    {
        id: 14,
        brand: "DAISY LANE",
        name: "Starlight Gold Sequin Mini Dress",
        category: "Dresses",
        price: 1899,
        mrp: 3299,
        discount: 42,
        isChristmas: true,
        sizes: ["XS", "S", "M", "L"],
        image: goldSequinDressImg
    },
    {
        id: 5,
        brand: "DAISY LANE",
        name: "Sunday Bloom Midi Dress",
        category: "Dresses",
        price: 1799,
        mrp: 2799,
        discount: 36,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1495385794356-15371f348c31?w=600"
    },
    {
        id: 16,
        brand: "DAISY LANE",
        name: "Champagne Silk Party Blouse",
        category: "Tops",
        price: 1499,
        mrp: 1499,
        discount: 0,
        isChristmas: true,
        isNewArrival: true,
        sizes: ["XS", "S", "M", "L", "XL"],
        image: champagneSilkBlouseImg
    },
    {
        id: 6,
        brand: "DAISY LANE",
        name: "Cherry Kiss Baby Tee",
        category: "Tops",
        price: 699,
        mrp: 999,
        discount: 30,
        sizes: ["XS", "S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600"
    },
    {
        id: 7,
        brand: "DAISY LANE",
        name: "Rosé Garden Dress",
        category: "Dresses",
        price: 1599,
        mrp: 2299,
        discount: 30,
        sizes: ["XS", "S", "M", "L"],
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600"
    },
    {
        id: 18,
        brand: "DAISY LANE",
        name: "Frost Pearl Organza Top",
        category: "Tops",
        price: 999,
        mrp: 1699,
        discount: 41,
        isChristmas: true,
        sizes: ["XS", "S", "M", "L"],
        image: pearlOrganzaTopImg
    },
    {
        id: 8,
        brand: "DAISY LANE",
        name: "Sweetheart Neck Top",
        category: "Tops",
        price: 949,
        mrp: 1499,
        discount: 37,
        sizes: ["XS", "S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
    },
    {
        id: 9,
        brand: "DAISY LANE",
        name: "Petal Pink Mini Dress",
        category: "Dresses",
        price: 1399,
        mrp: 1399,
        discount: 0,
        isNewArrival: true,
        sizes: ["XS", "S", "M", "L"],
        image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600"
    },
    {
        id: 19,
        brand: "DAISY LANE",
        name: "Mistletoe Emerald Velvet Dress",
        category: "Dresses",
        price: 2499,
        mrp: 2499,
        discount: 0,
        isChristmas: true,
        isNewArrival: true,
        sizes: ["XS", "S", "M", "L", "XL"],
        image: emeraldVelvetDressImg
    },
    {
        id: 10,
        brand: "DAISY LANE",
        name: "Coquette Tie-Front Top",
        category: "Tops",
        price: 849,
        mrp: 1299,
        discount: 35,
        sizes: ["XS", "S", "M", "L"],
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600"
    },
    {
        id: 11,
        brand: "DAISY LANE",
        name: "Golden Hour Maxi Dress",
        category: "Dresses",
        price: 2199,
        mrp: 3299,
        discount: 33,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600"
    },
    {
        id: 12,
        brand: "DAISY LANE",
        name: "Lavender Dreams Top",
        category: "Tops",
        price: 749,
        mrp: 749,
        discount: 0,
        isNewArrival: true,
        sizes: ["XS", "S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=600"
    }
];

export default products;
