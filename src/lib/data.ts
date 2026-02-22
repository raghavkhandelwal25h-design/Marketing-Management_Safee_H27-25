export const kpis = [
  { label: 'Global Stores', value: '20,000+', icon: 'Store' },
  { label: 'Presence', value: '90+ Countries', icon: 'Globe' },
  { label: 'Global Retail Sales', value: '$18B', icon: 'DollarSign' },
  { label: 'Frozen Pizza Market', value: '$17.5B', icon: 'TrendingUp' },
  { label: 'Shelf Life', value: '30 Days', icon: 'Calendar' },
  { label: 'Microwave Prep', value: '3-5 Mins', icon: 'Zap' },
];

export const existingSegmentation = [
  { name: 'Young Professionals', size: 30, growth: 12, profitability: 8, priority: 1 },
  { name: 'Families w/ Children', size: 45, growth: 5, profitability: 7, priority: 1 },
  { name: 'College Students', size: 20, growth: 15, profitability: 4, priority: 2 },
  { name: 'Corporate/B2B', size: 15, growth: 8, profitability: 9, priority: 3 },
];

export const likelihoodToTry = [
  { segment: 'MBA Student', likelihood: 8 },
  { segment: 'IT Professional', likelihood: 7 },
  { segment: 'Working Couple', likelihood: 7 },
  { segment: 'Gym-Goer', likelihood: 3 },
  { segment: 'Homemaker', likelihood: 6 },
  { segment: 'Tier-2 Student', likelihood: 6.5 },
  { segment: 'Loyalty Customer', likelihood: 7 },
];

export const researchHeatmapData = [
  { segment: 'MBA Student', price: 7, taste: 8, health: 5, trust: 9 },
  { segment: 'IT Professional', price: 6, taste: 7, health: 6, trust: 8 },
  { segment: 'Working Couple', price: 5, taste: 9, health: 7, trust: 9 },
  { segment: 'Gym-Goer', price: 4, taste: 5, health: 10, trust: 7 },
  { segment: 'Homemaker', price: 8, taste: 8, health: 6, trust: 9 },
];

export const extensionRationale = [
  { 
    title: 'Market Coverage Gap', 
    desc: 'Capturing the "Unplanned Occasion" where Domino\'s currently has 0% reach vs competitors.',
    icon: 'Target'
  },
  { 
    title: 'Competitive Defense', 
    desc: 'Pre-empting specialized frozen pizza startups and premium retailers entering the high-margin segment.',
    icon: 'Shield'
  },
  { 
    title: 'Revenue Diversification', 
    desc: 'Leveraging existing supply chain for non-delivery revenue streams with higher net margins.',
    icon: 'TrendingUp'
  }
];

export const pricingComparison = [
  { category: 'ReadyBake (Personal)', price: 165, competitor: 120, delivery: 220 },
  { category: 'ReadyBake (Medium)', price: 275, competitor: 240, delivery: 450 },
];

export const marketingMix = {
  product: [
    '6 Premium SKUs',
    'Special Microwave Susceptor Packaging',
    '30-Day Fresh Refrigerated Shelf-Life',
    '3-Minute Preparation Guarantee'
  ],
  promotion: [
    { name: 'Digital', value: 40 },
    { name: 'In-store', value: 30 },
    { name: 'Sampling', value: 20 },
    { name: 'Social Media', value: 10 },
  ]
};

export const cannibalizationData = [
  { name: 'Celebration/Party', delivery: 90, frozen: 10 },
  { name: 'Late Night Backup', delivery: 30, frozen: 70 },
  { name: 'Quick Work Lunch', delivery: 20, frozen: 80 },
  { name: 'Family Weekend', delivery: 80, frozen: 20 },
];
