// Tara Computers – Product Data

const TARA_PRODUCTS = [
  // ---------------- Laptops ----------------
  {
    id: 'p1',
    name: 'Dell Inspiron 14',
    category: 'Laptops',
    brand: 'Dell',
    type: 'Business laptop',
    price: 54999,
    rating: 4.3,
    inStock: true,
    meta: 'i5 12th Gen • 8GB • 512GB SSD',
    image:
      './assests/images/laptops/dell_11.jpg',
    images: [
      './assests/images/laptops/dell_11.jpg',
      './assests/images/laptops/dell_12.jpg'
    ],
    description:
      'A compact 14-inch business laptop from Dell with 12th Gen Intel Core i5, SSD storage and a comfortable keyboard. Ideal for office work, online classes and everyday productivity.',
    features: [
      '12th Gen Intel Core i5 processor',
      '14-inch Full HD anti-glare display',
      '8GB RAM with 512GB SSD storage',
      'Lightweight design for everyday carry',
      'Perfect for office work and browsing'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Rajesh Kumar',
        rating: 4,
        date: '2025-10-15',
        comment: 'Great laptop for office work. Battery life is impressive.'
      },
      {
        id: 2,
        userName: 'Priya Sharma',
        rating: 5,
        date: '2025-11-02',
        comment: 'Excellent performance and build quality. Worth every penny!'
      }
    ]
  },
  {
    id: 'p2',
    name: 'HP Victus 16 Gaming',
    category: 'Laptops',
    brand: 'HP',
    type: 'Gaming laptop',
    price: 89999,
    rating: 4.5,
    inStock: true,
    meta: 'Ryzen 7 • RTX 4060 • 16GB RAM',
    image:
      './assests/images/laptops/hp_11.jpg',
    images: [
      './assests/images/laptops/hp_12.jpg'
    ],
    description:
      'Powerful 16-inch gaming laptop with AMD Ryzen 7, RTX graphics and high refresh display for smooth gameplay and content creation.',
    features: [
      'AMD Ryzen 7 processor',
      'NVIDIA GeForce RTX 4060 graphics',
      '16GB RAM for multitasking',
      'High-refresh-rate gaming display',
      'Enhanced cooling for long gaming sessions'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Amit Patel',
        rating: 5,
        date: '2025-09-20',
        comment: 'Fantastic gaming performance. RTX 4060 runs all games smoothly.'
      },
      {
        id: 2,
        userName: 'Sneha Gupta',
        rating: 4,
        date: '2025-10-28',
        comment: 'Good value for money gaming laptop. Cooling could be better.'
      }
    ]
  },
  {
    id: 'p3',
    name: 'Lenovo IdeaPad Slim 3',
    category: 'Laptops',
    brand: 'Lenovo',
    type: 'Business laptop',
    price: 47999,
    rating: 4.1,
    inStock: false,
    meta: 'i3 12th Gen • 8GB • 512GB SSD',
    image:
      './assests/images/laptops/lenovo_11.jpg',
    images: [
      './assests/images/laptops/lenovo_11.jpg',
      './assests/images/laptops/lenovo_12.jpg'
    ],
    description:
      'Slim and lightweight Lenovo laptop suitable for students and home users with everyday performance and long battery life.',
    features: [
      '12th Gen Intel Core i3 processor',
      '8GB RAM and 512GB SSD',
      'Thin and light design',
      'Numeric keyboard for productivity',
      'Ideal for study and home use'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Vikram Singh',
        rating: 4,
        date: '2025-08-15',
        comment: 'Decent budget laptop for students. Good keyboard and display.'
      }
    ]
  },
  {
    id: 'p4',
    name: 'ASUS TUF Gaming F15',
    category: 'Laptops',
    brand: 'ASUS',
    type: 'Gaming laptop',
    price: 82999,
    rating: 4.4,
    inStock: true,
    meta: 'i5 12th Gen • RTX 3050 • 16GB RAM',
    image:
      './assests/images/laptops/asus_11.jpg',
    images: [
      './assests/images/laptops/asus_11.jpg',
      './assests/images/laptops/asus_12.jpg'
    ],
    description:
      'Durable ASUS TUF gaming laptop with 12th Gen Intel Core i5 and RTX graphics for gamers and creators.',
    features: [
      'Intel Core i5 12th Gen',
      'NVIDIA GeForce RTX 3050',
      '16GB RAM for smooth multitasking',
      'Military-grade build quality',
      'RGB backlit gaming keyboard'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Rohan Mehta',
        rating: 5,
        date: '2025-10-05',
        comment:
          'Solid gaming laptop with great build quality. Runs all modern games well.'
      },
      {
        id: 2,
        userName: 'Anjali Verma',
        rating: 4,
        date: '2025-11-12',
        comment: 'Good performance but a bit heavy for travel.'
      }
    ]
  },

  // ---------------- Computers ----------------
  {
    id: 'p5',
    name: 'Custom Gaming PC – RTX 4060',
    category: 'Computers',
    brand: 'Custom',
    type: 'All-in-one',
    price: 89999,
    rating: 4.6,
    inStock: true,
    meta: 'Ryzen 5 • 16GB • 1TB SSD',
    image:
      './assests/images/computer/gaming.jpg',
    images: [
      './assests/images/computer/gaming.jpg'
    ],
    description:
      'Custom-built gaming PC with Ryzen processor and RTX 4060 graphics for high-FPS gaming and streaming.',
    features: [
      'AMD Ryzen 5 desktop processor',
      'NVIDIA GeForce RTX 4060 GPU',
      '16GB high-speed RAM',
      '1TB NVMe SSD storage',
      'Ideal for 1080p and 1440p gaming'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Deepak Reddy',
        rating: 5,
        date: '2025-09-10',
        comment: "Best custom PC I've ever owned. Performance is outstanding!"
      },
      {
        id: 2,
        userName: 'Kavita Nair',
        rating: 5,
        date: '2025-10-22',
        comment:
          'Tara Computers did an excellent job building this PC. Highly recommended!'
      }
    ]
  },
  {
    id: 'p6',
    name: 'Business Desktop Bundle',
    category: 'Computers',
    brand: 'HP',
    type: 'All-in-one',
    price: 52999,
    rating: 4.0,
    inStock: true,
    meta: 'Core i5 • 8GB • 1TB HDD • 22" Monitor',
    image:
      './assests/images/computer/off.jpg',
    images: [
      './assests/images/computer/off.jpg'
    ],
    description:
      'Ready-to-use business desktop bundle with tower PC, 22-inch monitor, keyboard and mouse for office setups.',
    features: [
      'Intel Core i5 processor',
      '8GB RAM and 1TB HDD storage',
      '22-inch Full HD monitor included',
      'Keyboard and mouse bundle',
      'Perfect for office and billing counters'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Suresh Pillai',
        rating: 4,
        date: '2025-08-30',
        comment: 'Good bundle for office use. Setup was easy and quick.'
      }
    ]
  },

  // ---------------- Routers ----------------
  {
    id: 'p7',
    name: 'TP-Link Archer AX10',
    category: 'Routers',
    brand: 'TP-Link',
    type: 'Wi-Fi router',
    price: 3499,
    rating: 4.3,
    inStock: true,
    meta: 'Wi-Fi 6 • Dual-band',
    image:
      './assests/images/router/tp_11.jpg',
    images: [
      './assests/images/router/tp_12.jpg',
      './assests/images/router/tp_13.jpg'
    ],
    description:
      'Wi-Fi 6 dual-band router ideal for 2–3 BHK homes with faster speeds and better coverage.',
    features: [
      'Wi-Fi 6 (802.11ax) support',
      'Dual-band up to 1.5 Gbps',
      'Multiple antennas for better range',
      'App-based setup and management',
      'Ideal for streaming and gaming'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Neha Joshi',
        rating: 4,
        date: '2025-10-18',
        comment: 'Excellent Wi-Fi coverage for my 2BHK apartment. Easy setup.'
      },
      {
        id: 2,
        userName: 'Manoj Tiwari',
        rating: 5,
        date: '2025-11-05',
        comment: 'Fast and reliable internet. Great value for money.'
      }
    ]
  },
  {
    id: 'p8',
    name: 'D-Link DIR-650IN',
    category: 'Routers',
    brand: 'D-Link',
    type: 'Wi-Fi router',
    price: 1799,
    rating: 4.0,
    inStock: true,
    meta: '300 Mbps • 4 Antennas',
    image:
      './assests/images/router/dlink_11.jpg',
    images: [
      './assests/images/router/dlink_11.jpg',
      './assests/images/router/dlink_12.jpg'
    ],
    description:
      'Entry-level wireless router suitable for small homes and basic internet usage.',
    features: [
      '300 Mbps wireless speed',
      '4 high-gain antennas',
      'Supports multiple ISP connections',
      'Easy web-based configuration',
      'Good for browsing and OTT apps'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Ritu Malhotra',
        rating: 4,
        date: '2025-09-12',
        comment:
          'Budget-friendly router that gets the job done. Good for small homes.'
      }
    ]
  },
//   {
//     id: 'p13',
//     name: 'Office Networking Bundle',
//     category: 'Routers',
//     brand: 'Bundle',
//     type: 'Wi-Fi router',
//     price: 11999,
//     rating: 4.2,
//     inStock: true,
//     meta: 'Router + Switch + Structured cabling',
//     image:
//       'https://images.pexels.com/photos/907221/pexels-photo-907221.jpeg?auto=compress&cs=tinysrgb&w=800',
//     images: [
//       'https://images.pexels.com/photos/907221/pexels-photo-907221.jpeg?auto=compress&cs=tinysrgb&w=800',
//       'https://images.pexels.com/photos/3747472/pexels-photo-3747472.jpeg?auto=compress&cs=tinysrgb&w=800'
//     ],
//     description:
//       'Complete networking solution for small offices including router, switch and basic cabling support.',
//     features: [
//       'High-speed Wi-Fi router',
//       'Gigabit switch for LAN',
//       'Basic structured cabling support',
//       'On-site installation option',
//       'Suitable for small and medium offices'
//     ],
//     reviews: [
//       {
//         id: 1,
//         userName: 'Arjun Bose',
//         rating: 5,
//         date: '2025-10-25',
//         comment:
//           'Complete networking solution for our small office. Professional installation.'
//       }
//     ]
//   },

  // ---------------- CCTV Cameras ----------------
  {
    id: 'p9',
    name: 'Hikvision 4 Camera CCTV Kit',
    category: 'CCTV Cameras',
    brand: 'Hikvision',
    type: 'CCTV kit',
    price: 18999,
    rating: 4.4,
    inStock: true,
    meta: '4 x 2MP Cameras + DVR + 1TB',
    image:
      './assests/images/cctv/hiki.jpg',
    images: [
      './assests/images/cctv/hiki.jpg'
    ],
    description:
      '4-camera CCTV kit suitable for homes and small shops with DVR and storage included.',
    features: [
      '4 x 2MP outdoor/indoor cameras',
      'DVR with remote viewing support',
      '1TB hard disk included',
      'Night vision and motion detection',
      'Ideal for homes and retail shops'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Vijay Krishnan',
        rating: 4,
        date: '2025-09-05',
        comment: 'Reliable security system. Clear footage and easy to install.'
      },
      {
        id: 2,
        userName: 'Shalini Rao',
        rating: 5,
        date: '2025-10-17',
        comment: 'Great value CCTV kit. Remote viewing works perfectly.'
      }
    ]
  },
  {
    id: 'p10',
    name: 'Dahua 8 Channel CCTV Kit',
    category: 'CCTV Cameras',
    brand: 'Dahua',
    type: 'CCTV kit',
    price: 26999,
    rating: 4.2,
    inStock: false,
    meta: '8 x 2MP Cameras + DVR',
    image:
      './assests/images/cctv/dahua.png',
    images: [
      './assests/images/cctv/dahua.png'
    ],
    description:
      '8-channel CCTV kit designed for larger homes, offices and warehouses.',
    features: [
      '8 x 2MP cameras',
      'Multi-channel DVR recorder',
      'Remote view on mobile app',
      'Suitable for bigger premises',
      'Supports external storage expansion'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Rakesh Menon',
        rating: 4,
        date: '2025-08-22',
        comment: 'Good for larger properties. Solid build quality.'
      }
    ]
  },

  // ---------------- Printers ----------------
  {
    id: 'p11',
    name: 'Canon Pixma TR4720',
    category: 'Printers',
    brand: 'Canon',
    type: 'InkTank printer',
    price: 5756,
    rating: 4.3,
    inStock: true,
    meta: 'All-in-One • Wi-Fi',
    image: './assests/images/printers/canon_12.jpg',
    images: [
      './assests/images/printers/canon_12.jpg',
      './assests/images/printers/canon_11.jpg'
    ],
    description:
      'A compact all-in-one printer built for home and small offices. Perfect for printing documents, assignments and photos with low running cost.',
    features: [
      'All-in-one: print, scan and copy',
      'High-quality color and mono printing',
      'Wi-Fi printing with mobile app support',
      'Auto duplex (two-side) printing',
      '20-sheet auto document feeder'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Meera Desai',
        rating: 5,
        date: '2025-10-30',
        comment:
          'Cost-effective printing solution. Low running costs with refillable tanks.'
      },
      {
        id: 2,
        userName: 'Karan Shah',
        rating: 4,
        date: '2025-11-15',
        comment: 'Good print quality and wireless connectivity works well.'
      }
    ]
  },
  {
    id: 'p12',
    name: 'HP LaserJet Pro MFP',
    category: 'Printers',
    brand: 'HP',
    type: 'Laser printer',
    price: 21499,
    rating: 4.1,
    inStock: true,
    meta: 'Mono Laser • Duplex',
    image:
      './assests/images/printers/hp_11.jpg',
    images: [
      './assests/images/printers/hp_11.jpg',
      './assests/images/printers/hp_12.jpg'
    ],
    description:
      'Monochrome laser all-in-one printer ideal for offices with heavy document printing.',
    features: [
      'Fast mono laser printing',
      'Automatic duplex printing',
      'Copy and scan functions',
      'USB and network connectivity',
      'Designed for small and medium offices'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Anil Kumar',
        rating: 4,
        date: '2025-09-18',
        comment: 'Fast printing speed and reliable performance for office use.'
      }
    ]
  }
];

// Make productsData globally accessible
window.TARA_PRODUCTS = TARA_PRODUCTS;
window.productsData = TARA_PRODUCTS;

// Export for Node/CommonJS (optional)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = TARA_PRODUCTS;
}
