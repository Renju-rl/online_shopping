// export const Products = [
//   { id: 1, name: "iPhone 16", category: "Mobile", brand: "Apple", price: 79999, image: "product1" },
//   { id: 2, name: "Samsung Galaxy S25", category: "Mobile", brand: "Samsung", price: 84999, image: "product2" },
//   { id: 3, name: "OnePlus 13", category: "Mobile", brand: "OnePlus", price: 69999, image: "product3" },
//   { id: 4, name: "Redmi Note 14", category: "Mobile", brand: "Xiaomi", price: 18999, image: "product4" },
//   { id: 5, name: "Google Pixel 9", category: "Mobile", brand: "Google", price: 74999, image: "product5" },

//   { id: 6, name: "HP Pavilion 15", category: "Laptop", brand: "HP", price: 62999, image: "product6" },
//   { id: 7, name: "Dell Inspiron 15", category: "Laptop", brand: "Dell", price: 55999, image: "product7" },
//   { id: 8, name: "MacBook Air M3", category: "Laptop", brand: "Apple", price: 114999, image: "product8" },
//   { id: 9, name: "Lenovo IdeaPad Slim 5", category: "Laptop", brand: "Lenovo", price: 64999, image: "product9" },
//   { id: 10, name: "ASUS VivoBook 15", category: "Laptop", brand: "ASUS", price: 52999, image: "product10" },

//   { id: 11, name: "Sony WH-1000XM5", category: "Headphones", brand: "Sony", price: 24999, image: "product11" },
//   { id: 12, name: "Boat Rockerz 450", category: "Headphones", brand: "Boat", price: 1499, image: "product12" },
//   { id: 13, name: "JBL Tune 770NC", category: "Headphones", brand: "JBL", price: 5999, image: "product13" },
//   { id: 14, name: "Apple AirPods Pro 2", category: "Earbuds", brand: "Apple", price: 24900, image: "product14" },
//   { id: 15, name: "Samsung Galaxy Buds3", category: "Earbuds", brand: "Samsung", price: 12999, image: "product15" },

//   { id: 16, name: "Apple Watch Series 10", category: "Smartwatch", brand: "Apple", price: 46900, image: "product16" },
//   { id: 17, name: "Samsung Galaxy Watch 7", category: "Smartwatch", brand: "Samsung", price: 29999, image: "product17" },
//   { id: 18, name: "Noise ColorFit Pro 5", category: "Smartwatch", brand: "Noise", price: 3999, image: "product18" },
//   { id: 19, name: "Boat Wave Sigma 3", category: "Smartwatch", brand: "Boat", price: 1999, image: "product19" },
//   { id: 20, name: "Fire-Boltt Phoenix", category: "Smartwatch", brand: "Fire-Boltt", price: 2499, image: "product20" },

//   { id: 21, name: "Nike Air Max", category: "Shoes", brand: "Nike", price: 8999, image: "product21" },
//   { id: 22, name: "Adidas Ultraboost", category: "Shoes", brand: "Adidas", price: 11999, image: "product22" },
//   { id: 23, name: "Puma Running Shoes", category: "Shoes", brand: "Puma", price: 4999, image: "product23" },
//   { id: 24, name: "Reebok Classic", category: "Shoes", brand: "Reebok", price: 3999, image: "product24" },
//   { id: 25, name: "Skechers Go Walk", category: "Shoes", brand: "Skechers", price: 5999, image: "product25" },

//   { id: 26, name: "Canon EOS 1500D", category: "Camera", brand: "Canon", price: 42999, image: "product26" },
//   { id: 27, name: "Sony Alpha ZV-E10", category: "Camera", brand: "Sony", price: 64999, image: "product27" },
//   { id: 28, name: "Nikon D7500", category: "Camera", brand: "Nikon", price: 79999, image: "product28" },
//   { id: 29, name: "GoPro Hero 12", category: "Camera", brand: "GoPro", price: 34999, image: "product29" },
//   { id: 30, name: "Fujifilm Instax Mini 12", category: "Camera", brand: "Fujifilm", price: 6999, image: "product30" },

//   { id: 31, name: "Samsung 43-inch Smart TV", category: "Television", brand: "Samsung", price: 32999, image: "product31" },
//   { id: 32, name: "LG 55-inch OLED TV", category: "Television", brand: "LG", price: 119999, image: "product32" },
//   { id: 33, name: "Sony Bravia 50-inch TV", category: "Television", brand: "Sony", price: 59999, image: "product33" },
//   { id: 34, name: "Mi 32-inch Smart TV", category: "Television", brand: "Xiaomi", price: 14999, image: "product34" },
//   { id: 35, name: "TCL 55-inch QLED TV", category: "Television", brand: "TCL", price: 44999, image: "product35" },

//   { id: 36, name: "Logitech MX Master 3S", category: "Accessories", brand: "Logitech", price: 8999, image: "product36" },
//   { id: 37, name: "Redragon Mechanical Keyboard", category: "Accessories", brand: "Redragon", price: 3499, image: "product37" },
//   { id: 38, name: "Samsung 1TB SSD", category: "Storage", brand: "Samsung", price: 9999, image: "product38" },
//   { id: 39, name: "SanDisk 128GB Pen Drive", category: "Storage", brand: "SanDisk", price: 899, image: "product39" },
//   { id: 40, name: "WD 2TB External HDD", category: "Storage", brand: "Western Digital", price: 5999, image: "product40" },

//   { id: 41, name: "Prestige Electric Kettle", category: "Home Appliances", brand: "Prestige", price: 1499, image: "product41" },
//   { id: 42, name: "Philips Air Fryer", category: "Home Appliances", brand: "Philips", price: 8999, image: "product42" },
//   { id: 43, name: "Dyson V8 Vacuum Cleaner", category: "Home Appliances", brand: "Dyson", price: 29999, image: "product43" },
//   { id: 44, name: "LG 260L Refrigerator", category: "Home Appliances", brand: "LG", price: 28999, image: "product44" },
//   { id: 45, name: "Samsung 7kg Washing Machine", category: "Home Appliances", brand: "Samsung", price: 24999, image: "product45" },

//   { id: 46, name: "Fastrack Analog Watch", category: "Watches", brand: "Fastrack", price: 1999, image: "product46" },
//   { id: 47, name: "Casio G-Shock", category: "Watches", brand: "Casio", price: 7999, image: "product47" },
//   { id: 48, name: "Wildcraft Backpack", category: "Bags", brand: "Wildcraft", price: 2499, image: "product48" },
//   { id: 49, name: "American Tourister Backpack", category: "Bags", brand: "American Tourister", price: 1999, image: "product49" },
//   { id: 50, name: "Boat Stone 1200 Speaker", category: "Speakers", brand: "Boat", price: 3999, image: "product50" }
// ];



export const Products = [
  // MOBILES
  {
    id: 1,
    name: "iPhone 16",
    category: "Mobile",
    brand: "Apple",
    price: 79999,
    image: "product1",
    details: "Experience powerful performance with the Apple iPhone 16. Featuring an advanced camera system, stunning display, A18 chip, Dynamic Island, and all-day battery life. Designed for smooth performance, photography, gaming, and everyday use."
  },
  {
    id: 2,
    name: "Samsung Galaxy S25",
    category: "Mobile",
    brand: "Samsung",
    price: 84999,
    image: "product2",
    details: "Enjoy premium smartphone performance with the Samsung Galaxy S25. Features a powerful Snapdragon processor, Dynamic AMOLED display, advanced Galaxy AI features, professional-grade cameras, and a premium design."
  },
  {
    id: 3,
    name: "OnePlus 13",
    category: "Mobile",
    brand: "OnePlus",
    price: 69999,
    image: "product3",
    details: "Experience flagship performance with the OnePlus 13. Equipped with a powerful Snapdragon processor, smooth AMOLED display, Hasselblad camera system, fast charging, and a long-lasting battery."
  },
  {
    id: 4,
    name: "Redmi Note 14",
    category: "Mobile",
    brand: "Xiaomi",
    price: 18999,
    image: "product4",
    details: "Get excellent everyday smartphone performance with the Redmi Note 14. Features a vibrant AMOLED display, capable camera system, reliable battery life, and smooth performance for entertainment and daily activities."
  },
  {
    id: 5,
    name: "Google Pixel 9",
    category: "Mobile",
    brand: "Google",
    price: 74999,
    image: "product5",
    details: "Capture stunning photos with the Google Pixel 9. Powered by Google Tensor G4, featuring advanced AI photography, a high-quality OLED display, clean Android experience, and intelligent Google features."
  },

  // LAPTOPS
  {
    id: 6,
    name: "HP Pavilion 15",
    category: "Laptop",
    brand: "HP",
    price: 62999,
    image: "product6",
    details: "The HP Pavilion 15 is designed for productivity, entertainment, and everyday computing. Featuring a spacious display, reliable performance, comfortable keyboard, and stylish design. Ideal for students and professionals."
  },
  {
    id: 7,
    name: "Dell Inspiron 15",
    category: "Laptop",
    brand: "Dell",
    price: 55999,
    image: "product7",
    details: "Stay productive with the Dell Inspiron 15 laptop. Designed for everyday multitasking, office applications, online learning, and entertainment. Features a comfortable keyboard and practical connectivity options."
  },
  {
    id: 8,
    name: "MacBook Air M3",
    category: "Laptop",
    brand: "Apple",
    price: 114999,
    image: "product8",
    details: "Experience powerful and efficient computing with the Apple MacBook Air M3. Featuring Apple's M3 chip, Liquid Retina display, lightweight design, long battery life, and seamless macOS experience."
  },
  {
    id: 9,
    name: "Lenovo IdeaPad Slim 5",
    category: "Laptop",
    brand: "Lenovo",
    price: 64999,
    image: "product9",
    details: "The Lenovo IdeaPad Slim 5 combines performance and portability. Designed for multitasking, productivity, programming, and entertainment with a slim profile, quality display, and comfortable typing experience."
  },
  {
    id: 10,
    name: "ASUS VivoBook 15",
    category: "Laptop",
    brand: "ASUS",
    price: 52999,
    image: "product10",
    details: "Make everyday computing easier with the ASUS VivoBook 15. Featuring a stylish lightweight design, spacious display, comfortable keyboard, and dependable performance for work, study, and entertainment."
  },

  // HEADPHONES
  {
    id: 11,
    name: "Sony WH-1000XM5",
    category: "Headphones",
    brand: "Sony",
    price: 24999,
    image: "product11",
    details: "Enjoy an immersive listening experience with Sony WH-1000XM5 wireless headphones. Features advanced noise cancellation, premium sound quality, comfortable ear cushions, hands-free calling, and long battery life."
  },
  {
    id: 12,
    name: "Boat Rockerz 450",
    category: "Headphones",
    brand: "Boat",
    price: 1499,
    image: "product12",
    details: "Enjoy your favourite music with boAt Rockerz 450 wireless headphones. Features powerful sound, comfortable ear cushions, wireless connectivity, lightweight construction, and a foldable design."
  },
  {
    id: 13,
    name: "JBL Tune 770NC",
    category: "Headphones",
    brand: "JBL",
    price: 5999,
    image: "product13",
    details: "Experience JBL Pure Bass sound with the JBL Tune 770NC. Features adaptive noise cancellation, wireless Bluetooth connectivity, comfortable over-ear design, and extended battery performance."
  },

  // EARBUDS
  {
    id: 14,
    name: "Apple AirPods Pro 2",
    category: "Earbuds",
    brand: "Apple",
    price: 24900,
    image: "product14",
    details: "Enjoy premium wireless audio with Apple AirPods Pro 2. Features Active Noise Cancellation, Transparency Mode, Adaptive Audio, spatial audio, comfortable silicone ear tips, and seamless Apple device connectivity."
  },
  {
    id: 15,
    name: "Samsung Galaxy Buds3",
    category: "Earbuds",
    brand: "Samsung",
    price: 12999,
    image: "product15",
    details: "Experience high-quality wireless audio with Samsung Galaxy Buds3. Features an ergonomic design, intelligent audio technology, clear calling, Bluetooth connectivity, and seamless integration with Samsung devices."
  },

  // SMARTWATCHES
  {
    id: 16,
    name: "Apple Watch Series 10",
    category: "Smartwatch",
    brand: "Apple",
    price: 46900,
    image: "product16",
    details: "Stay connected and monitor your health with Apple Watch Series 10. Features a large Always-On Retina display, fitness tracking, heart rate monitoring, sleep tracking, notifications, and advanced health features."
  },
  {
    id: 17,
    name: "Samsung Galaxy Watch 7",
    category: "Smartwatch",
    brand: "Samsung",
    price: 29999,
    image: "product17",
    details: "Track your fitness and daily activities with Samsung Galaxy Watch 7. Features advanced health monitoring, sleep tracking, workout tracking, GPS, stylish design, and smart notifications."
  },
  {
    id: 18,
    name: "Noise ColorFit Pro 5",
    category: "Smartwatch",
    brand: "Noise",
    price: 3999,
    image: "product18",
    details: "Manage your fitness and everyday activities with Noise ColorFit Pro 5. Features a vibrant touchscreen display, multiple sports modes, health tracking, smart notifications, and a comfortable design."
  },
  {
    id: 19,
    name: "Boat Wave Sigma 3",
    category: "Smartwatch",
    brand: "Boat",
    price: 1999,
    image: "product19",
    details: "Stay active and connected with boAt Wave Sigma 3. Features a large touchscreen display, fitness tracking, multiple sports modes, Bluetooth calling, and useful everyday smartwatch features."
  },
  {
    id: 20,
    name: "Fire-Boltt Phoenix",
    category: "Smartwatch",
    brand: "Fire-Boltt",
    price: 2499,
    image: "product20",
    details: "Combine style and functionality with Fire-Boltt Phoenix smartwatch. Features a stylish round dial, fitness tracking, heart rate monitoring, multiple sports modes, and smart notifications."
  },

  // SHOES
  {
    id: 21,
    name: "Nike Air Max",
    category: "Shoes",
    brand: "Nike",
    price: 8999,
    image: "product21",
    details: "Step into comfort and style with Nike Air Max shoes. Designed with iconic Air cushioning, a supportive structure, durable materials, and a modern sporty appearance. Suitable for everyday wear and casual activities."
  },
  {
    id: 22,
    name: "Adidas Ultraboost",
    category: "Shoes",
    brand: "Adidas",
    price: 11999,
    image: "product22",
    details: "Experience comfortable movement with Adidas Ultraboost running shoes. Designed with responsive cushioning, a supportive upper, flexible construction, and a stylish appearance for running and everyday activities."
  },
  {
    id: 23,
    name: "Puma Running Shoes",
    category: "Shoes",
    brand: "Puma",
    price: 4999,
    image: "product23",
    details: "Stay comfortable during your workouts with Puma Running Shoes. Features a lightweight construction, cushioned sole, breathable upper, and flexible design suitable for running, walking, and training."
  },
  {
    id: 24,
    name: "Reebok Classic",
    category: "Shoes",
    brand: "Reebok",
    price: 3999,
    image: "product24",
    details: "Add a timeless look to your footwear collection with Reebok Classic shoes. Featuring a classic design, comfortable construction, durable outsole, and versatile styling for everyday casual wear."
  },
  {
    id: 25,
    name: "Skechers Go Walk",
    category: "Shoes",
    brand: "Skechers",
    price: 5999,
    image: "product25",
    details: "Enjoy comfortable everyday walking with Skechers Go Walk shoes. Designed with cushioned support, lightweight materials, flexible soles, and a comfortable fit for daily activities and extended walking."
  },

  // CAMERAS
  {
    id: 26,
    name: "Canon EOS 1500D",
    category: "Camera",
    brand: "Canon",
    price: 42999,
    image: "product26",
    details: "Capture memorable moments with the Canon EOS 1500D DSLR camera. Featuring a 24.1MP APS-C sensor, interchangeable lens support, Full HD video recording, and built-in Wi-Fi connectivity."
  },
  {
    id: 27,
    name: "Sony Alpha ZV-E10",
    category: "Camera",
    brand: "Sony",
    price: 64999,
    image: "product27",
    details: "Create high-quality content with the Sony Alpha ZV-E10 mirrorless camera. Featuring an APS-C sensor, interchangeable lenses, 4K video recording, advanced autofocus, and creator-friendly features."
  },
  {
    id: 28,
    name: "Nikon D7500",
    category: "Camera",
    brand: "Nikon",
    price: 79999,
    image: "product28",
    details: "Capture detailed photographs with the Nikon D7500 DSLR camera. Featuring a 20.9MP DX-format sensor, 4K UHD video recording, fast autofocus, and advanced photography controls."
  },
  {
    id: 29,
    name: "GoPro Hero 12",
    category: "Camera",
    brand: "GoPro",
    price: 34999,
    image: "product29",
    details: "Capture your adventures with the GoPro Hero 12 action camera. Features high-resolution video recording, advanced image stabilization, waterproof construction, and compact portability for outdoor activities."
  },
  {
    id: 30,
    name: "Fujifilm Instax Mini 12",
    category: "Camera",
    brand: "Fujifilm",
    price: 6999,
    image: "product30",
    details: "Turn special moments into instant memories with Fujifilm Instax Mini 12. Features automatic exposure, close-up mode, easy operation, compact styling, and instant photo printing."
  },

  // TELEVISIONS
  {
    id: 31,
    name: "Samsung 43-inch Smart TV",
    category: "Television",
    brand: "Samsung",
    price: 32999,
    image: "product31",
    details: "Enjoy your favourite entertainment on the Samsung 43-inch Smart TV. Featuring a large Full HD or 4K display depending on the variant, smart streaming capabilities, vibrant picture quality, and modern connectivity options."
  },
  {
    id: 32,
    name: "LG 55-inch OLED TV",
    category: "Television",
    brand: "LG",
    price: 119999,
    image: "product32",
    details: "Experience cinematic entertainment with the LG 55-inch OLED TV. Features self-lit OLED pixels, deep blacks, rich colours, advanced picture processing, smart TV capabilities, and immersive viewing."
  },
  {
    id: 33,
    name: "Sony Bravia 50-inch TV",
    category: "Television",
    brand: "Sony",
    price: 59999,
    image: "product33",
    details: "Bring entertainment to life with the Sony Bravia 50-inch TV. Designed with advanced picture processing, detailed visuals, immersive sound, smart entertainment features, and a stylish display."
  },
  {
    id: 34,
    name: "Mi 32-inch Smart TV",
    category: "Television",
    brand: "Xiaomi",
    price: 14999,
    image: "product34",
    details: "Enjoy smart entertainment with the Mi 32-inch Smart TV. Features a compact display, smart streaming applications, multiple connectivity options, and convenient access to your favourite content."
  },
  {
    id: 35,
    name: "TCL 55-inch QLED TV",
    category: "Television",
    brand: "TCL",
    price: 44999,
    image: "product35",
    details: "Upgrade your home entertainment with the TCL 55-inch QLED TV. Features Quantum Dot colour technology, detailed picture quality, smart TV functionality, and an immersive large-screen viewing experience."
  },

  // ACCESSORIES
  {
    id: 36,
    name: "Logitech MX Master 3S",
    category: "Accessories",
    brand: "Logitech",
    price: 8999,
    image: "product36",
    details: "Improve your productivity with the Logitech MX Master 3S wireless mouse. Features an ergonomic design, precise tracking, quiet clicks, customizable buttons, and convenient multi-device connectivity."
  },
  {
    id: 37,
    name: "Redragon Mechanical Keyboard",
    category: "Accessories",
    brand: "Redragon",
    price: 3499,
    image: "product37",
    details: "Enhance your gaming and typing experience with the Redragon Mechanical Keyboard. Features responsive mechanical switches, durable construction, comfortable key layout, and gaming-oriented functionality."
  },

  // STORAGE
  {
    id: 38,
    name: "Samsung 1TB SSD",
    category: "Storage",
    brand: "Samsung",
    price: 9999,
    image: "product38",
    details: "Upgrade your storage performance with the Samsung 1TB SSD. Designed for fast data access, reliable storage, improved system responsiveness, and convenient file management. Specifications depend on the SSD model."
  },
  {
    id: 39,
    name: "SanDisk 128GB Pen Drive",
    category: "Storage",
    brand: "SanDisk",
    price: 899,
    image: "product39",
    details: "Store and transfer your important files with the SanDisk 128GB Pen Drive. Compact and portable design makes it suitable for documents, photos, videos, presentations, and everyday data storage."
  },
  {
    id: 40,
    name: "WD 2TB External HDD",
    category: "Storage",
    brand: "Western Digital",
    price: 5999,
    image: "product40",
    details: "Expand your storage space with the WD 2TB External Hard Drive. Ideal for backing up important documents, storing photos and videos, and transferring large files with convenient USB connectivity."
  },

  // HOME APPLIANCES
  {
    id: 41,
    name: "Prestige Electric Kettle",
    category: "Home Appliances",
    brand: "Prestige",
    price: 1499,
    image: "product41",
    details: "Make your daily beverage preparation easier with the Prestige Electric Kettle. Designed for convenient water heating, everyday kitchen use, easy handling, and a practical compact design."
  },
  {
    id: 42,
    name: "Philips Air Fryer",
    category: "Home Appliances",
    brand: "Philips",
    price: 8999,
    image: "product42",
    details: "Prepare delicious meals with less oil using the Philips Air Fryer. Features convenient temperature controls, versatile cooking options, easy operation, and a practical design for everyday cooking."
  },
  {
    id: 43,
    name: "Dyson V8 Vacuum Cleaner",
    category: "Home Appliances",
    brand: "Dyson",
    price: 29999,
    image: "product43",
    details: "Keep your home clean with the Dyson V8 cordless vacuum cleaner. Features powerful suction, cordless convenience, versatile cleaning attachments, and a lightweight design for different cleaning tasks."
  },
  {
    id: 44,
    name: "LG 260L Refrigerator",
    category: "Home Appliances",
    brand: "LG",
    price: 28999,
    image: "product44",
    details: "Keep your food fresh with the LG 260L Refrigerator. Designed with spacious storage compartments, practical shelving, efficient cooling technology, and convenient everyday operation."
  },
  {
    id: 45,
    name: "Samsung 7kg Washing Machine",
    category: "Home Appliances",
    brand: "Samsung",
    price: 24999,
    image: "product45",
    details: "Make laundry easier with the Samsung 7kg Washing Machine. Features practical washing programmes, efficient cleaning performance, convenient controls, and a capacity suitable for everyday household needs."
  },

  // WATCHES
  {
    id: 46,
    name: "Fastrack Analog Watch",
    category: "Watches",
    brand: "Fastrack",
    price: 1999,
    image: "product46",
    details: "Complete your everyday look with the Fastrack Analog Watch. Featuring a stylish dial, comfortable strap, classic time display, and versatile design suitable for casual and everyday occasions."
  },
  {
    id: 47,
    name: "Casio G-Shock",
    category: "Watches",
    brand: "Casio",
    price: 7999,
    image: "product47",
    details: "Built for durability and everyday adventures, the Casio G-Shock features a rugged design, shock-resistant construction, reliable timekeeping, and practical features for an active lifestyle."
  },

  // BAGS
  {
    id: 48,
    name: "Wildcraft Backpack",
    category: "Bags",
    brand: "Wildcraft",
    price: 2499,
    image: "product48",
    details: "Carry your essentials comfortably with the Wildcraft Backpack. Designed with practical storage compartments, a spacious main section, comfortable shoulder straps, and durable construction for everyday use."
  },
  {
    id: 49,
    name: "American Tourister Backpack",
    category: "Bags",
    brand: "American Tourister",
    price: 1999,
    image: "product49",
    details: "Travel and commute conveniently with the American Tourister Backpack. Features spacious storage, organized compartments, comfortable shoulder straps, and a stylish design suitable for school, college, and travel."
  },

  // SPEAKERS
  {
    id: 50,
    name: "Boat Stone 1200 Speaker",
    category: "Speakers",
    brand: "Boat",
    price: 3999,
    image: "product50",
    details: "Enjoy your favourite music anywhere with the boAt Stone 1200 Bluetooth Speaker. Features powerful wireless audio, a portable design, durable construction, and convenient connectivity for indoor and outdoor entertainment."
  }
];