export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  downloadName: string;
  category: 'overview' | 'front-office' | 'production' | 'distribution' | 'utilities';
}

export interface CompoundMarker {
  id: string;
  label: string;
  shortTag: string;
  xPercent: number;
  yPercent: number;
  summary: string;
  targetDepartmentId: string;
}

export interface DepartmentItem {
  id: string;
  number: string;
  title: string;
  category: 'front-office' | 'production' | 'distribution' | 'utilities';
  categoryLabel: string;
  photoId: string;
  imageUrl: string;
  description: string;
  steps: string[];
  hygieneNote?: string;
}

export interface SupplyBusOrder {
  id: string;
  busName: string;
  bay: string;
  productType: 'Bottled Water' | 'Sachet Water';
  quantity: number;
  unit: 'Cartons' | 'Bags';
  destination: string;
  driverNote: string;
  initialStatus: 'Loading' | 'Checked' | 'Ready for Gate';
}

export interface PriceItem {
  id: string;
  name: string;
  unit: string;
  priceNaira: number;
  packDetail: string;
}

export interface ProductCatalogItem {
  id: string;
  name: string;
  shortLabel: string;
  category: 'sachet' | 'bottled';
  packSizeLabel: string;
  priceNaira: number;
  unitDetail: string;
  imageUrl: string;
  photoId: string;
  description: string;
}

export interface CartItem {
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  packSizeLabel: string;
  imageUrl: string;
}

export interface RecordedOrder {
  id: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  notes: string;
  referralCode: string;
  items: {
    name: string;
    quantity: number;
    unitPrice: number;
  }[];
  totalNaira: number;
  status: 'Sent to WhatsApp' | 'Confirmed' | 'Loaded' | 'Delivered';
}

export interface CustomerReview {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  date: string;
}

export const FACTORY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'compound-overview',
    title: 'Gift & Light Water Factory — Full Compound Panorama',
    caption:
      'Wide elevated daytime view in Abakaliki, Ebonyi State showing the signboard, main gate, front office, cashier & sales plaza, bottled and sachet production halls, store warehouse, three loading mini-buses, elevated water tanks, generator house, parking bays, and restroom block.',
    imageUrl: '/src/assets/images/compound_overview_1798472986319.jpg',
    downloadName: 'gift-and-light-water-factory-compound.jpg',
    category: 'overview',
  },
  {
    id: 'gate-cashier-sales',
    title: 'Gate, Cashier Office & Sales Department',
    caption:
      'Uniformed security gateman welcoming customers and incoming vehicles at the open steel gate beside the glass cashier office with computer, calculator, and receipt book, plus sales marketers writing orders by the price board.',
    imageUrl: '/src/assets/images/gate_cashier_sales_1798472989600.jpg',
    downloadName: 'gift-and-light-gate-cashier-sales.jpg',
    category: 'front-office',
  },
  {
    id: 'bottled-water-line',
    title: 'Bottled Water Production Line',
    caption:
      'Complete bottled water sequence with blue-uniformed staff in hair nets, aprons, and gloves feeding empty bottles, filling with pure water, capping tight, passing bottles, applying labels, inspecting quality, and sealing cartons.',
    imageUrl: '/src/assets/images/bottled_water_line_1798472986724.jpg',
    downloadName: 'gift-and-light-bottled-water-production.jpg',
    category: 'production',
  },
  {
    id: 'sachet-water-line',
    title: 'Sachet Water Production Line',
    caption:
      'Stainless steel sachet machines producing sealed pure water sachets while workers collect sachets from the chute, count and arrange them inside packing bags, tie and heat-seal bags, and stack finished bags on raised pallets.',
    imageUrl: '/src/assets/images/sachet_water_line_1798472987708.jpg',
    downloadName: 'gift-and-light-sachet-water-production.jpg',
    category: 'production',
  },
  {
    id: 'store-loading-buses',
    title: 'Store Warehouse & Supply Loading Yard',
    caption:
      'Spacious store filled with stacked cartons of bottled water and bags of sachet water, loaders carrying stock on their shoulders, three short supply mini-buses loading outside, and marketers waiting with order clipboards.',
    imageUrl: '/src/assets/images/store_loading_buses_1798472989874.jpg',
    downloadName: 'gift-and-light-store-loading-buses.jpg',
    category: 'distribution',
  },
  {
    id: 'quality-supervisor-utilities',
    title: 'Management, Quality Control Lab & Compound Utilities',
    caption:
      'Factory management supervisor briefing uniformed workers beside the quality control officer testing water samples with beakers and digital meters, backed by elevated blue clean water storage tanks, generator house, trees, parking, and restrooms.',
    imageUrl: '/src/assets/images/quality_supervisor_utilities_1798472990552.jpg',
    downloadName: 'gift-and-light-quality-and-utilities.jpg',
    category: 'utilities',
  },
];

export const PRODUCT_CATALOG: ProductCatalogItem[] = [
  {
    id: 'sachet-1',
    name: 'Sachet Water — 1 Bag',
    shortLabel: '1 Bag',
    category: 'sachet',
    packSizeLabel: '1 Bag (20 Sachets)',
    priceNaira: 500,
    unitDetail: '₦500 per bag',
    imageUrl: '/src/assets/images/sachet_water_line_1798472987708.jpg',
    photoId: 'sachet-water-line',
    description:
      'Single sealed clear bag of pure sachet water for walk-in buyers, homes, and small events in Abakaliki.',
  },
  {
    id: 'sachet-30',
    name: 'Sachet Water — 30 Bags',
    shortLabel: '30 Bags',
    category: 'sachet',
    packSizeLabel: '30 Bags Bundle',
    priceNaira: 15000,
    unitDetail: '₦500 per bag · Shop Supply',
    imageUrl: '/src/assets/images/sachet_water_line_1798472987708.jpg',
    photoId: 'sachet-water-line',
    description:
      'Popular shopkeeper and mini-bus supply bundle ready for quick loading at Bay C.',
  },
  {
    id: 'sachet-50',
    name: 'Sachet Water — 50 Bags',
    shortLabel: '50 Bags',
    category: 'sachet',
    packSizeLabel: '50 Bags Wholesale',
    priceNaira: 25000,
    unitDetail: '₦500 per bag · Market Supply',
    imageUrl: '/src/assets/images/store_loading_buses_1798472989874.jpg',
    photoId: 'store-loading-buses',
    description:
      'Full wholesale marketer load packed straight from our raised-pallet warehouse onto supply buses.',
  },
  {
    id: 'bottled-1',
    name: 'Bottled Water — 1 Carton',
    shortLabel: '1 Carton',
    category: 'bottled',
    packSizeLabel: '1 Carton (50cl)',
    priceNaira: 1000,
    unitDetail: '₦1,000 per carton',
    imageUrl: '/src/assets/images/bottled_water_line_1798472986724.jpg',
    photoId: 'bottled-water-line',
    description:
      'Sealed carton of crystal-clear bottled water capped, labeled, and quality-checked on our production line.',
  },
  {
    id: 'bottled-20',
    name: 'Bottled Water — 20 Cartons',
    shortLabel: '20 Cartons',
    category: 'bottled',
    packSizeLabel: '20 Cartons Bundle',
    priceNaira: 20000,
    unitDetail: '₦1,000 per carton · Mini-Bus Load',
    imageUrl: '/src/assets/images/bottled_water_line_1798472986724.jpg',
    photoId: 'bottled-water-line',
    description:
      'Standard retail delivery mini-bus load ideal for supermarkets, hotels, eateries, and ceremonies.',
  },
  {
    id: 'bottled-50',
    name: 'Bottled Water — 50 Cartons',
    shortLabel: '50 Cartons',
    category: 'bottled',
    packSizeLabel: '50 Cartons Wholesale',
    priceNaira: 50000,
    unitDetail: '₦1,000 per carton · Bulk Supply',
    imageUrl: '/src/assets/images/store_loading_buses_1798472989874.jpg',
    photoId: 'store-loading-buses',
    description:
      'High-volume distributor consignment priority-loaded by uniformed staff for rapid dispatch across Ebonyi State.',
  },
];

export const COMPOUND_MARKERS: CompoundMarker[] = [
  {
    id: 'marker-gate',
    label: 'Gate Department',
    shortTag: '1',
    xPercent: 20,
    yPercent: 74,
    summary: 'Open steel gate with uniformed security guard checking and welcoming vehicles and customers.',
    targetDepartmentId: 'dept-gate',
  },
  {
    id: 'marker-cashier',
    label: 'Cashier Office',
    shortTag: '2',
    xPercent: 40,
    yPercent: 58,
    summary: 'Glass-walled front office where the cashier processes payments with computer, calculator, and receipts.',
    targetDepartmentId: 'dept-cashier',
  },
  {
    id: 'marker-sales',
    label: 'Sellers & Marketers',
    shortTag: '3',
    xPercent: 47,
    yPercent: 68,
    summary: 'Sales canopy where marketers write orders, show the price list, and attend to customers.',
    targetDepartmentId: 'dept-sales',
  },
  {
    id: 'marker-bottled',
    label: 'Bottled Water Line',
    shortTag: '4',
    xPercent: 56,
    yPercent: 55,
    summary: 'Blue-uniformed workers running empty bottle feed, filling, capping, labeling, inspection, and carton packing.',
    targetDepartmentId: 'dept-bottled',
  },
  {
    id: 'marker-sachet',
    label: 'Sachet Water Line',
    shortTag: '5',
    xPercent: 67,
    yPercent: 51,
    summary: 'Sachet production line where staff collect, count, bag, tie/seal, and stack pure water bags.',
    targetDepartmentId: 'dept-sachet',
  },
  {
    id: 'marker-store',
    label: 'Store Warehouse',
    shortTag: '6',
    xPercent: 79,
    yPercent: 39,
    summary: 'High-capacity warehouse stacked with cartons of bottled water and bags of sachet water.',
    targetDepartmentId: 'dept-store',
  },
  {
    id: 'marker-buses',
    label: 'Supply Mini-Buses',
    shortTag: '7',
    xPercent: 70,
    yPercent: 77,
    summary: 'Three supply buses actively loading 20 cartons of bottled water, 50 bags, and 30 bags of sachet water.',
    targetDepartmentId: 'dept-distribution',
  },
  {
    id: 'marker-mgmt',
    label: 'Management & Admin Office',
    shortTag: '8',
    xPercent: 43,
    yPercent: 29,
    summary: 'Two-story management building overseeing operations, quality standards, and customer accounts.',
    targetDepartmentId: 'dept-utilities',
  },
  {
    id: 'marker-tanks',
    label: 'Clean Water Tanks',
    shortTag: 'T',
    xPercent: 65,
    yPercent: 18,
    summary: 'Elevated blue overhead clean water storage tanks supplying both purified production lines.',
    targetDepartmentId: 'dept-utilities',
  },
  {
    id: 'marker-gen',
    label: 'Generator House',
    shortTag: 'G',
    xPercent: 15,
    yPercent: 36,
    summary: 'Dedicated sheltered power generator keeping machines running reliably through every shift.',
    targetDepartmentId: 'dept-utilities',
  },
  {
    id: 'marker-restroom',
    label: 'Staff Restroom Block',
    shortTag: 'R',
    xPercent: 89,
    yPercent: 47,
    summary: 'Spotless blue-and-white tiled toilet facility positioned cleanly off the main production floor.',
    targetDepartmentId: 'dept-utilities',
  },
];

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'dept-gate',
    number: '01',
    title: 'Gate Department',
    category: 'front-office',
    categoryLabel: 'Front Entrance',
    photoId: 'gate-cashier-sales',
    imageUrl: '/src/assets/images/gate_cashier_sales_1798472989600.jpg',
    description:
      'The wide blue-and-white steel factory gate opens onto a clean interlocking-stone compound under the main Gift & Light Water Factory signboard.',
    steps: [
      'Security gateman in uniform welcomes incoming customers and delivery drivers.',
      'Checks vehicle documents and order slips before ushering vans inside.',
      'Guides walk-in buyers toward the parking bay and front sales desk.',
    ],
  },
  {
    id: 'dept-cashier',
    number: '02',
    title: 'Cashier Department',
    category: 'front-office',
    categoryLabel: 'Front Office',
    photoId: 'gate-cashier-sales',
    imageUrl: '/src/assets/images/gate_cashier_sales_1798472989600.jpg',
    description:
      'A bright glass-walled cashier office directly beside the entrance ensures transparent billing and quick service for every customer and marketer.',
    steps: [
      'Cashier seated at a neat desk equipped with a desktop computer and calculator.',
      'Collects payment accurately and records every transaction in the receipt book.',
      'Issues signed receipts for loading clearance at the store bay.',
    ],
  },
  {
    id: 'dept-sales',
    number: '03',
    title: 'Sellers / Marketers Department',
    category: 'front-office',
    categoryLabel: 'Customer Sales',
    photoId: 'gate-cashier-sales',
    imageUrl: '/src/assets/images/gate_cashier_sales_1798472989600.jpg',
    description:
      'Positioned under the shaded blue canopy next to the cashier window, sales staff assist walk-in buyers and wholesale distributors.',
    steps: [
      'Attends politely to retail buyers and bulk marketer customers.',
      'Shows the clear blue-and-white price board for sachet and bottled water.',
      'Writes out confirmed orders on clipboards ready for payment and loading.',
    ],
  },
  {
    id: 'dept-bottled',
    number: '04',
    title: 'Bottled Water Production Department',
    category: 'production',
    categoryLabel: 'Production Hall',
    photoId: 'bottled-water-line',
    imageUrl: '/src/assets/images/bottled_water_line_1798472986724.jpg',
    description:
      'Spotless tiled production hall where blue-uniformed staff run the complete bottled water line in clear sequential order.',
    steps: [
      'Worker passes empty clear bottles onto the machine infeed conveyor.',
      'Automatic stainless steel machine rinses and fills bottles with pure water.',
      'Worker caps, buckles, and seals every bottle cover tight.',
      'Worker smoothly transfers sealed bottles down the line to the next station.',
      'Worker applies neat brand labels straight around each bottle.',
      'Quality inspector examines filled bottles under bright light.',
      'Workers pack finished bottles into cartons and seal them shut with tape.',
    ],
    hygieneNote: 'Full hygiene gear: blue uniform, white hair net, waterproof apron, and gloves.',
  },
  {
    id: 'dept-sachet',
    number: '05',
    title: 'Sachet Water Production Department',
    category: 'production',
    categoryLabel: 'Production Hall',
    photoId: 'sachet-water-line',
    imageUrl: '/src/assets/images/sachet_water_line_1798472987708.jpg',
    description:
      'Dedicated pure water packaging hall designed for clean high-volume output, orderly counting, and raised pallet storage.',
    steps: [
      'Automated sachet water machine forms and seals crystal-clear sachets.',
      'Workers collect freshly sealed sachets directly from the output tray.',
      'Workers arrange and count exact sachets neatly inside large clear packing bags.',
      'Workers tie and heat-seal every filled bag firmly against leaks.',
      'Finished bags are stacked neatly in tall rows on raised blue pallets ready for supply.',
    ],
    hygieneNote: 'Raised pallets keep finished bags completely off the washed floor.',
  },
  {
    id: 'dept-store',
    number: '06',
    title: 'Store / Loading Department',
    category: 'distribution',
    categoryLabel: 'Warehouse & Bay',
    photoId: 'store-loading-buses',
    imageUrl: '/src/assets/images/store_loading_buses_1798472989874.jpg',
    description:
      'High-ceiling warehouse holding organized reserves of finished bottled water cartons and sachet water bags directly facing the paved loading yard.',
    steps: [
      'Tall neat rows of bottled water cartons stored separately from sachet bags.',
      'Uniformed loaders carry cartons and bags on their shoulders across the yard.',
      'Storekeepers verify paid receipts against every carton and bag loaded.',
    ],
  },
  {
    id: 'dept-distribution',
    number: '07',
    title: 'Suppliers / Distribution Department',
    category: 'distribution',
    categoryLabel: 'Active Dispatch',
    photoId: 'store-loading-buses',
    imageUrl: '/src/assets/images/store_loading_buses_1798472989874.jpg',
    description:
      'Short white-and-blue supply mini-buses park side by side in the loading bay to deliver fresh stock to marketers and shops across Abakaliki.',
    steps: [
      'Mini-Bus 01 loads 20 cartons of bottled water for retail delivery.',
      'Mini-Bus 02 loads 50 bags of pure sachet water for bulk market supply.',
      'Mini-Bus 03 loads 30 bags of pure sachet water for shop distribution.',
      'Drivers and marketer customers wait with order sheets ready for departure.',
    ],
  },
  {
    id: 'dept-utilities',
    number: '08',
    title: 'Management, Quality Control & Facilities',
    category: 'utilities',
    categoryLabel: 'Management & QC',
    photoId: 'quality-supervisor-utilities',
    imageUrl: '/src/assets/images/quality_supervisor_utilities_1798472990552.jpg',
    description:
      'Management supervision and essential support facilities keeping Gift & Light Water Factory hygienic, reliably powered, and smoothly operated.',
    steps: [
      'Factory management and supervisor inspect workers and production logs with clipboard.',
      'Quality control officer tests treated water samples using glass beakers and digital meters.',
      'Elevated blue clean water storage tanks supply treated water continuously.',
      'Enclosed generator house provides uninterrupted power for machines.',
      'Clean staff restroom block, paved parking space, shade trees, and tidy compound walkways.',
    ],
    hygieneNote: 'All production personnel wear blue uniform, hair net, apron, and gloves.',
  },
];

export const SUPPLY_BUS_ORDERS: SupplyBusOrder[] = [
  {
    id: 'bus-01',
    busName: 'Supply Mini-Bus 01',
    bay: 'Loading Bay A',
    productType: 'Bottled Water',
    quantity: 20,
    unit: 'Cartons',
    destination: 'Abakaliki Retail Shops & Supermarkets',
    driverNote: '50cl & 75cl sealed cartons stacked flat',
    initialStatus: 'Loading',
  },
  {
    id: 'bus-02',
    busName: 'Supply Mini-Bus 02',
    bay: 'Loading Bay B',
    productType: 'Sachet Water',
    quantity: 50,
    unit: 'Bags',
    destination: 'Main Market Distributors',
    driverNote: 'Double-checked bag seals on pallet transfer',
    initialStatus: 'Loading',
  },
  {
    id: 'bus-03',
    busName: 'Supply Mini-Bus 03',
    bay: 'Loading Bay C',
    productType: 'Sachet Water',
    quantity: 30,
    unit: 'Bags',
    destination: 'Neighborhood Marketers',
    driverNote: 'Marketer waiting beside gate with receipt',
    initialStatus: 'Checked',
  },
];

export const PRICE_BOARD_ITEMS: PriceItem[] = [
  {
    id: 'sachet',
    name: 'Pure Sachet Water',
    unit: 'Bag',
    priceNaira: 500,
    packDetail: 'Sealed clear bag of 20 sachets',
  },
  {
    id: 'bottle-50cl',
    name: '50cl Bottled Water',
    unit: 'Carton',
    priceNaira: 1000,
    packDetail: 'Sealed carton ready for supply',
  },
  {
    id: 'bottle-75cl',
    name: '75cl Bottled Water',
    unit: 'Carton',
    priceNaira: 1500,
    packDetail: 'Large family-size bottled carton',
  },
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Chinedu Okafor',
    role: 'Shop Owner · Abakaliki',
    rating: 5,
    comment:
      'Clean sachet bags and fast loading every morning. My 50-bag market orders always leave on time without leaking bags.',
    date: 'Customer Feedback',
  },
  {
    id: 'rev-2',
    name: 'Ngozi Eze',
    role: 'Wholesale Marketer · Ebonyi State',
    rating: 5,
    comment:
      'Cashier receipts are clear and straight, and the factory environment looks spotless. Customers trust their bottled water.',
    date: 'Customer Feedback',
  },
  {
    id: 'rev-3',
    name: 'Ifeanyi Nwosu',
    role: 'Event Planner · Abakaliki',
    rating: 5,
    comment:
      'Ordered 20 cartons of bottled water via WhatsApp and got quick confirmation and smooth pickup at the gate.',
    date: 'Customer Feedback',
  },
];
