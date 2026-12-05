/* Portfolio demo data and public sources. Confidential employer data is not used. */
const GROVE = {
  birds: {
    groups: [
      ['Migratory winter visitors', 60.87],
      ['Residents / local migrants', 36.23],
      ['Other visitors', 2.89]
    ],
    source: 'https://researchers.westernsydney.edu.au/en/publications/species-diversity-and-distribution-pattern-of-avifauna-from-thane/'
  },
  crops: {
    rows: [
      ['Cotton', 35, 40, 900, 2000, '4–8 months'],
      ['Wheat', 20, 25, 600, 1000, '3 months'],
      ['Groundnut', 28, 32, 600, 1200, '3–4 months'],
      ['Castor', 50, 55, 1500, 2400, '8 months'],
      ['Mango', 200, 250, 600, 900, '30–36 months'],
      ['Pomegranate', 200, 300, 600, 900, '15–18 months']
    ],
    source: 'https://doi.org/10.3389/fsufs.2023.1159011'
  },
  analytics: {
    funnel: { Desktop: [12000,7800,3400,2350,1830], Mobile: [18000,10800,4320,2600,1610] },
    revenue: {
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      series: {
        'Air freight': [92000, 98000, 101000, 110000, 118500, 123000],
        'Sea freight': [64000, 61000, 70500, 73000, 76500, 81200],
        'Road freight': [43000, 47000, 49500, 52500, 54800, 56300],
        'Warehousing': [25000, 25500, 26300, 27100, 28300, 29100],
        'Customs': [15000, 15800, 16200, 17100, 17700, 18300]
      },
      source: 'data/revenue_demo.csv'
    },
    bottlenecks: {
      rows: [
        ['Quotation', 6, 8, 'Sales Ops'],
        ['Booking', 14, 11, 'Operations'],
        ['Customs Docs', 21, 27, 'Compliance'],
        ['Dispatch', 10, 9, 'Warehouse'],
        ['Proof of Delivery', 18, 22, 'Transport']
      ],
      source: 'data/bottlenecks_demo.csv'
    },
    supply: {
      rows: [
        ['UK-India Air', 91, 1.3, 104, 148],
        ['UK-Europe Road', 96, 0.8, 99, 266],
        ['UK-Middle East Air', 88, 1.9, 112, 103],
        ['UK-Far East Sea', 84, 4.1, 96, 182],
        ['Domestic Final Mile', 97, 0.5, 101, 321]
      ],
      source: 'data/supply_chain_demo.csv'
    },
    performance: {
      rows: [
        ['On-time dispatch', 94, 96, '%'],
        ['Invoice accuracy', 98.6, 99.2, '%'],
        ['Forecast accuracy', 87, 90, '%'],
        ['Customer response SLA', 92, 95, '%'],
        ['Order cycle time', 2.7, 2.2, 'days']
      ],
      source: 'data/performance_demo.csv'
    },
    product: {
      rows: [
        ['Express', 184000, 28, 1.2],
        ['Standard', 149000, 23, 0.9],
        ['Economy', 93000, 17, 2.4],
        ['Cold Chain', 121000, 31, 0.7],
        ['Project Cargo', 162000, 35, 1.6]
      ],
      source: 'data/product_demo.csv'
    }
  },
  publication: {
    title: 'Application of Machine Learning',
    url: 'https://doi.org/10.1007/978-3-032-11426-6_5',
    note: 'Springer chapter · First author'
  }
};
