export type Listing = {
  id: string
  title: string
  category: string
  condition: 'New' | 'Like New' | 'Good' | 'Fair'
  wants: string
  openToOffers: boolean
  seller: string
  sellerYear: string
  postedDaysAgo: number
  tags: string[]
  description: string
  image: string
}

export const CATEGORIES = ['All', 'Textbooks', 'Electronics', 'Dorm', 'School Supplies', 'Calculators', 'Clothing', 'Other']

export const LISTINGS: Listing[] = [
  {
    id: '1',
    title: 'ITCS 2214 Data Structures Textbook',
    category: 'Textbooks',
    condition: 'Good',
    wants: 'MATH 2164 Linear Algebra textbook',
    openToOffers: false,
    seller: 'Jesse M.',
    sellerYear: 'Junior, CS',
    postedDaysAgo: 2,
    tags: ['CS', 'Required'],
    description: 'Used for one semester, no highlights. A few dog-eared pages but otherwise clean. 8th edition.',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop&auto=format',
  },
  {
    id: '2',
    title: 'TI-84 Plus CE Graphing Calculator',
    category: 'Calculators',
    condition: 'Like New',
    wants: 'Open to offers',
    openToOffers: true,
    seller: 'Keith R.',
    sellerYear: 'Sophomore, Math',
    postedDaysAgo: 1,
    tags: ['STEM', 'Calculator'],
    description: 'Bought last year, barely used. Comes with charging cable and original box. Color screen model.',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=300&fit=crop&auto=format',
  },
  {
    id: '3',
    title: 'USB-C Laptop Charger (65W)',
    category: 'Electronics',
    condition: 'Good',
    wants: 'MagSafe MacBook charger',
    openToOffers: false,
    seller: 'Khai N.',
    sellerYear: 'Senior, ITCS',
    postedDaysAgo: 4,
    tags: ['Electronics', 'Laptop'],
    description: 'Works with most modern laptops. Compatible with Dell, Lenovo, HP. Good condition, no fraying.',
    image: 'https://images.unsplash.com/photo-1588508065123-287b28e013da?w=400&h=300&fit=crop&auto=format',
  },
  {
    id: '4',
    title: 'Dorm Desk Lamp (LED, adjustable)',
    category: 'Dorm',
    condition: 'Like New',
    wants: 'Open to offers',
    openToOffers: true,
    seller: 'Richie A.',
    sellerYear: 'Freshman, Biology',
    postedDaysAgo: 3,
    tags: ['Dorm', 'Lighting'],
    description: 'Used one semester in Lynch Hall. Three brightness levels and a USB charging port on the base.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&auto=format',
  },
  {
    id: '5',
    title: 'UNCC Hoodie — Large',
    category: 'Clothing',
    condition: 'Good',
    wants: 'UNCC Hoodie in Medium, or open to offers',
    openToOffers: true,
    seller: 'Aiden B.',
    sellerYear: 'Junior, Finance',
    postedDaysAgo: 6,
    tags: ['Clothing', 'UNCC'],
    description: 'Charlotte 49ers hoodie, large. Bought wrong size at the bookstore. Washed once, no damage.',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&h=300&fit=crop&auto=format',
  },
  {
    id: '6',
    title: 'Scientific Notebook Set (3 pack)',
    category: 'School Supplies',
    condition: 'New',
    wants: 'Mechanical pencils or school supplies',
    openToOffers: true,
    seller: 'Jesse M.',
    sellerYear: 'Junior, CS',
    postedDaysAgo: 1,
    tags: ['Supplies', 'Notebooks'],
    description: 'Unopened 3-pack of quad-ruled lab notebooks. Bought extras by accident. Perfect for science labs.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop&auto=format',
  },
]

export const MY_TRADES = [
  { id: 't1', item: 'ITCS 2175 Textbook', with: 'Keith R.', offered: 'USB Hub', status: 'Completed', date: 'Sep 12, 2026' },
  { id: 't2', item: 'Dorm Mini Fridge', with: 'Khai N.', offered: 'Desk Organizer + Lamp', status: 'Pending', date: 'Sep 25, 2026' },
  { id: 't3', item: 'Wireless Mouse', with: 'Aiden B.', offered: 'HDMI Cable', status: 'Completed', date: 'Aug 30, 2026' },
]
