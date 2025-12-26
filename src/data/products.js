export const PRICE_MULTIPLIER = 1.5
const BASE_PRODUCTS = [
    {
        id: 1,
        name: "Canon EOS R50",
        price: 239700,
        category: "Cameras",
        rating: 4.6,
        image: "/products/cameras/canon-eos-r50.jpg",
        description: "Compact mirrorless camera with advanced autofocus and 4K video.",
        images360: [
            "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop", // Front
            "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop&flip=h", // Mock side
            "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop&blur=2", // Mock back (simulated)
            "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop&flip=v"  // Mock top
        ]
    },
    { id: 2, name: "Sony a7 IV", price: 749700, category: "Cameras", rating: 4.8, image: "/products/cameras/sony-a7-iv.jpg", description: "Full-frame hybrid camera for photo and video creators." },
    { id: 3, name: "Nikon Z6 II", price: 599700, category: "Cameras", rating: 4.7, image: "/products/cameras/nikon-z6-ii.jpg", description: "Versatile full-frame mirrorless with excellent low-light performance." },
    { id: 4, name: "Fujifilm X-T5", price: 509700, category: "Cameras", rating: 4.7, image: "/products/cameras/fujifilm-x-t5.jpg", description: "APS-C mirrorless with classic design and color science." },
    { id: 5, name: "Canon RF 50mm f/1.8", price: 59700, category: "Lenses", rating: 4.5, image: "/products/lenses/canon-rf-50mm-f-1-8.jpg", description: "Lightweight prime lens ideal for portraits and low light." },
    { id: 6, name: "Sony FE 24-70mm f/2.8 GM II", price: 689700, category: "Lenses", rating: 4.9, image: "/products/lenses/sony-fe-24-70mm-f-2-8-gm-ii.jpg", description: "Pro zoom lens with superb sharpness and autofocus." },
    { id: 7, name: "Nikon Z 85mm f/1.8 S", price: 239700, category: "Lenses", rating: 4.6, image: "/products/lenses/nikon-z-85mm-f-1-8-s.jpg", description: "Portrait lens with beautiful bokeh and clarity." },
    { id: 8, name: "Sigma 18-35mm f/1.8", price: 209700, category: "Lenses", rating: 4.7, image: "/products/lenses/sigma-18-35mm-f-1-8.jpg", description: "Fast zoom lens popular for video and low light." },
    { id: 9, name: "Manfrotto Befree Tripod", price: 59700, category: "Accessories", rating: 4.4, image: "/products/accessories/manfrotto-befree-tripod.jpg", description: "Lightweight travel tripod with quick setup." },
    { id: 10, name: "Rode VideoMic GO II", price: 29700, category: "Accessories", rating: 4.3, image: "/products/accessories/rode-videomic-go-ii.jpg", description: "Compact on-camera microphone for clean audio." },
    { id: 11, name: "SanDisk Extreme Pro 128GB SDXC", price: 14700, category: "Accessories", rating: 4.6, image: "/products/accessories/sandisk-extreme-pro-128gb-sdxc.jpg", description: "High-speed memory card for 4K video and bursts." },
    { id: 12, name: "Godox V1 Flash", price: 77700, category: "Accessories", rating: 4.5, image: "/products/accessories/godox-v1-flash.jpg", description: "Round-head TTL flash with magnetic modifiers." },
    { id: 13, name: "NP-FZ100 Battery", price: 23400, category: "Parts", rating: 4.6, image: "/products/parts/np-fz100-battery.jpg", description: "High-capacity battery for select Sony cameras." },
    { id: 14, name: "67mm Lens Hood", price: 4500, category: "Parts", rating: 4.2, image: "/products/parts/67mm-lens-hood.jpg", description: "Reduces lens flare and protects the front element." },
    { id: 15, name: "Padded Camera Strap", price: 7500, category: "Parts", rating: 4.1, image: "/products/parts/padded-camera-strap.jpg", description: "Comfortable strap with quick-release mounts." },
    { id: 16, name: "Sensor Cleaning Kit", price: 8700, category: "Parts", rating: 4.3, image: "/products/parts/sensor-cleaning-kit.jpg", description: "Safe and effective cleaning tools for sensors." }
]
export const PRODUCTS = BASE_PRODUCTS.map(p => ({ ...p, price: Math.round(p.price * PRICE_MULTIPLIER) }))
