export type ProjectImage = {
  src: string
  alt: string
  caption?: string
}

export type Project = {
  id: string
  category: string
  title: string
  description: string
  highlights: string[]
  tags: string[]
  images: ProjectImage[]
  github?: string
  demo?: string
  status?: string
}

const olistImages: ProjectImage[] = [
  {
    src: '/images/olist/executive-overview.png',
    alt: 'Power BI executive overview dashboard for the Olist e-commerce analysis',
    caption: 'Executive overview',
  },
  {
    src: '/images/olist/customer-delivery-intelligence.png',
    alt: 'Power BI customer and delivery intelligence report',
    caption: 'Customer & delivery intelligence',
  },
  {
    src: '/images/olist/product-geographic-analysis.png',
    alt: 'Power BI product and geographic analysis report',
    caption: 'Product & geographic analysis',
  },
  {
    src: '/images/olist/monthly-sales-trend.png',
    alt: 'Power BI report showing the monthly sales trend',
    caption: 'Monthly sales trend',
  },
  {
    src: '/images/olist/order-status-avg-delivery-days.png',
    alt: 'Power BI chart of order status by average delivery days',
    caption: 'Delivery performance',
  },
  {
    src: '/images/olist/order-status-distribution.png',
    alt: 'Power BI order status distribution chart',
    caption: 'Order status distribution',
  },
  {
    src: '/images/olist/review-score-distribution.png',
    alt: 'Power BI review score distribution chart',
    caption: 'Review scores',
  },
  {
    src: '/images/olist/sales-by-state.png',
    alt: 'Power BI map-style chart of sales by Brazilian state',
    caption: 'Sales by state',
  },
  {
    src: '/images/olist/pivot-table-product-category.png',
    alt: 'Power BI pivot table report by product category',
    caption: 'Product category pivot report',
  },
  {
    src: '/images/olist/monthly-revenue-trend-python.png',
    alt: 'Python generated monthly revenue trend chart from the Olist analysis',
    caption: 'Python EDA output',
  },
  {
    src: '/images/olist/top-product-categories-python.png',
    alt: 'Python generated chart of top product categories from the Olist analysis',
    caption: 'Python EDA output',
  },
]

const saveYourLifeImages: ProjectImage[] = [
  {
    src: '/images/saveyourlife/dashboard.png',
    alt: 'SaveYourLife daily nutrition and activity dashboard',
    caption: 'Daily dashboard',
  },
  {
    src: '/images/saveyourlife/progress.png',
    alt: 'SaveYourLife progress page showing calorie, steps and weight charts',
    caption: 'Progress charts',
  },
  {
    src: '/images/saveyourlife/food-search.png',
    alt: 'SaveYourLife food search interface with category filters',
    caption: 'Food search',
  },
  {
    src: '/images/saveyourlife/barcode.png',
    alt: 'SaveYourLife barcode scanning screen',
    caption: 'Barcode scanning',
  },
  {
    src: '/images/saveyourlife/label-check.png',
    alt: 'SaveYourLife nutrition label OCR inspection screen',
    caption: 'Nutrition label OCR',
  },
]

export const projects: Record<'olist' | 'saveYourLife' | 'hr' | 'banking', Project> = {
  olist: {
    id: 'olist',
    category: 'Data Analytics',
    title: 'E-Commerce Sales & Customer Intelligence Analysis',
    description:
      'Analyzed approximately 100,000 Brazilian e-commerce orders to uncover business insights and evaluate sales, customers, products and delivery performance.',
    highlights: [
      'Integrated and analyzed 9 relational datasets.',
      'Performed data cleaning and exploratory data analysis using Python.',
      'Created business KPIs and interactive Power BI dashboards.',
      'Analyzed sales, customer behavior, product performance and delivery.',
    ],
    tags: ['Python', 'Pandas', 'NumPy', 'Excel', 'Power Query', 'Power BI', 'DAX'],
    images: olistImages,
    github: 'https://github.com/piyushcodes62/Olist_Ecommerce_Analysis',
  },
  saveYourLife: {
    id: 'save-your-life',
    category: 'Web Development',
    title: 'SaveYourLife — Nutrition & Fitness Web Application',
    description:
      'A nutrition and fitness application designed to help users monitor their daily health and fitness activities.',
    highlights: [
      'Daily calorie and macronutrient tracking.',
      'BMR and TDEE calculations.',
      'Food search and nutrition information.',
      'Barcode scanning and nutrition-label OCR.',
      'Hydration, sleep, steps and workout tracking.',
      'Progress charts and optional AI coaching.',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'JavaScript', 'APIs'],
    images: saveYourLifeImages,
    github: 'https://github.com/piyushcodes62/SaveYourLife',
    demo: 'https://saveyourlife-app.netlify.app/',
  },
  hr: {
    id: 'hr-analytics',
    category: 'Data Analytics',
    title: 'HR Analytics Dashboard',
    description:
      'An HR analytics project focused on workforce insights, employee attrition, department-level analysis and HR KPIs.',
    highlights: [],
    tags: ['Excel', 'Power BI', 'Power Query', 'DAX'],
    images: [],
  },
  banking: {
    id: 'banking-analytics',
    category: 'Data Analytics',
    title: 'Banking Customer & Financial Analytics',
    description:
      'An ongoing analytics project focused on banking customers, financial activity, customer segmentation and business insights.',
    highlights: [],
    tags: ['Python', 'Pandas', 'NumPy', 'SQL', 'Excel', 'Power BI'],
    images: [],
    status: 'In Progress',
  },
}
