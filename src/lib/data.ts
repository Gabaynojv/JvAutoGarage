export type Brand = {
  id: string;
  name: string;
};

export type Car = {
  id: string;
  name: string;
  brandId: string;
  price: number;
  description: string;
  imageId: string;
  features: string[];
  bodyType: 'Sedan' | 'SUV' | 'Hatchback' | 'Truck' | 'Sports Car';
};

export type Order = {
    id: string;
    userId: number;
    carId: string;
    orderDate: string;
    status: 'Pending' | 'Approved' | 'Delivered';
};

export type User = {
    id: number;
    name: string;
    email: string;
    role: 'user' | 'admin';
};

export const brands: Brand[] = [
  { id: 'toyota', name: 'Toyota' },
  { id: 'honda', name: 'Honda' },
  { id: 'ford', name: 'Ford' },
  { id: 'bmw', name: 'BMW' },
  { id: 'mercedes', name: 'Mercedes-Benz' },
  { id: 'audi', name: 'Audi' },
  { id: 'tesla', name: 'Tesla' },
  { id: 'volkswagen', name: 'Volkswagen' },
];

export const cars: Car[] = [
  {
    id: '1',
    name: 'Vios',
    brandId: 'toyota',
    price: 979000,
    description: 'A reliable and fuel-efficient sedan, perfect for city driving and small families.',
    imageId: 'car-toyota-vios-1',
    features: ['Automatic Transmission', 'Apple CarPlay', 'Toyota Safety Sense'],
    bodyType: 'Sedan',
  },
  {
    id: '2',
    name: 'Civic',
    brandId: 'honda',
    price: 1775000,
    description: 'A sporty and stylish sedan with a powerful engine and advanced technology.',
    imageId: 'car-honda-civic-1',
    features: ['VTEC Turbo Engine', 'Honda SENSING', 'Wireless Charging'],
    bodyType: 'Sedan',
  },
  {
    id: '3',
    name: 'Ranger',
    brandId: 'ford',
    price: 1910000,
    description: 'A tough and capable pickup truck designed for both work and adventure.',
    imageId: 'car-ford-ranger-1',
    features: ['2.0L Bi-Turbo Engine', '10-Speed Automatic', 'SYNC 4A'],
    bodyType: 'Truck',
  },
  {
    id: '4',
    name: 'X5',
    brandId: 'bmw',
    price: 6390000,
    description: 'A luxury SUV that combines performance, comfort, and cutting-edge technology.',
    imageId: 'car-bmw-x5-1',
    features: ['xDrive All-Wheel Drive', 'Panoramic Glass Roof', 'BMW Live Cockpit Professional'],
    bodyType: 'SUV',
  },
  {
    id: '5',
    name: 'C-Class',
    brandId: 'mercedes',
    price: 4090000,
    description: 'The benchmark for luxury sedans, offering unparalleled comfort and a prestigious image.',
    imageId: 'car-mercedes-c-class-1',
    features: ['MBUX Infotainment', 'Agility Control Suspension', 'Active Brake Assist'],
    bodyType: 'Sedan',
  },
  {
    id: '6',
    name: 'Q5',
    brandId: 'audi',
    price: 5050000,
    description: 'A versatile and sophisticated SUV with a comfortable ride and Quattro all-wheel drive.',
    imageId: 'car-audi-q5-1',
    features: ['Audi Virtual Cockpit', 'Quattro AWD', 'Matrix LED Headlights'],
    bodyType: 'SUV',
  },
  {
    id: '7',
    name: 'Model 3',
    brandId: 'tesla',
    price: 3500000,
    description: 'The future of driving. An all-electric sedan with instant acceleration and a minimalist interior.',
    imageId: 'car-tesla-model-3-1',
    features: ['Autopilot', 'Full Self-Driving (Optional)', '15-inch Touchscreen'],
    bodyType: 'Sedan',
  },
  {
    id: '8',
    name: 'Golf',
    brandId: 'volkswagen',
    price: 1850000,
    description: 'A fun-to-drive and practical hatchback with German engineering and a premium feel.',
    imageId: 'car-vw-golf-1',
    features: ['Digital Cockpit', 'Dynamic Chassis Control', 'IQ.DRIVE'],
    bodyType: 'Hatchback',
  },
  {
    id: '9',
    name: 'Fortuner',
    brandId: 'toyota',
    price: 2390000,
    description: 'A rugged and reliable 7-seater SUV built to handle any terrain with ease.',
    imageId: 'car-toyota-fortuner-1',
    features: ['4x4 Drivetrain', 'Toyota Safety Sense', 'Power Tailgate'],
    bodyType: 'SUV',
  },
  {
    id: '10',
    name: 'CR-V',
    brandId: 'honda',
    price: 2098000,
    description: 'A spacious and family-friendly SUV with flexible seating and advanced safety features.',
    imageId: 'car-honda-crv-1',
    features: ['Honda SENSING', 'Third-row seats', 'Panoramic Sunroof'],
    bodyType: 'SUV',
  },
  {
    id: '11',
    name: 'Mustang',
    brandId: 'ford',
    price: 3999000,
    description: 'The iconic American muscle car with thrilling performance and a timeless design.',
    imageId: 'car-ford-mustang-1',
    features: ['5.0L V8 Engine', 'Active Valve Performance Exhaust', 'Digital Instrument Cluster'],
    bodyType: 'Sports Car',
  },
  {
    id: '12',
    name: '3 Series',
    brandId: 'bmw',
    price: 3590000,
    description: 'The ultimate driving machine. A sports sedan that perfectly balances performance and luxury.',
    imageId: 'car-bmw-3-series-1',
    features: ['Rear-Wheel Drive', 'M Sport Package', 'Harman Kardon Surround Sound'],
    bodyType: 'Sedan',
  },
];

export const users: User[] = [
    { id: 1, name: 'Admin User', email: 'admin@autolist.com', role: 'admin' },
    { id: 2, name: 'Regular User', email: 'user@autolist.com', role: 'user' },
];

export const orders: Order[] = [];
