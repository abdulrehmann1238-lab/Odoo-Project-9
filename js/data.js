/**
 * OdooPrime Enterprise ERP - Industrial Manufacturing Mock Data
 * Comprehensive dataset for Fabrication, Exhibition & Signage
 */

const MOCK_DATA = {
    // 🏠 DASHBOARD KPI
    stats: [
        { id: 'jobs', label: 'Active Jobs', value: '124', trend: '+12%', status: 'up' },
        { id: 'revenue', label: 'Work In Progress', value: '$2.84M', trend: '+8.4%', status: 'up' },
        { id: 'capacity', label: 'Plant Capacity', value: '92%', trend: '-2%', status: 'down' },
        { id: 'quotes', label: 'Pending Quotes', value: '38', trend: '+15%', status: 'up' }
    ],

    // 🧑💼 CRM & SALES
    crm: [
        { 
            id: 'deal-101', 
            company: 'Sydney Tech Expo 2024', 
            contact: 'Sarah Jenkins', 
            value: '$450,000', 
            stage: 'qualified', 
            type: 'Exhibition',
            history: [
                { date: 'May 1', action: 'Initial RFQ received' },
                { date: 'May 3', action: 'Design brief submitted' }
            ]
        },
        { 
            id: 'deal-102', 
            company: 'Global Retail Group', 
            contact: 'Mark Thompson', 
            value: '$1.2M', 
            stage: 'negotiation', 
            type: 'Fabrication',
            history: [
                { date: 'Apr 28', action: 'Draft quote v2 sent' }
            ]
        },
        { 
            id: 'deal-103', 
            company: 'Precision Auto Works', 
            contact: 'Elena Rodriguez', 
            value: '$85,000', 
            stage: 'discovery', 
            type: 'Signage',
            history: []
        }
    ],

    // 💰 QUOTING ENGINE
    quoteBuilder: {
        materials: [
            { id: 'MAT-001', name: 'Alu-Frame Extrusion (40x40)', unit: 'LM', price: 12.50, category: 'Metals' },
            { id: 'MAT-002', name: 'Clear Acrylic 10mm', unit: 'sqm', price: 85.00, category: 'Plastics' },
            { id: 'MAT-003', name: 'High-Tack Vinyl Print', unit: 'sqm', price: 22.00, category: 'Print' },
            { id: 'MAT-004', name: 'MDF Board 18mm', unit: 'sqm', price: 15.40, category: 'Joinery' }
        ],
        labor: [
            { id: 'LAB-001', name: 'Fabrication Labor', rate: 85.00 },
            { id: 'LAB-002', name: 'Design & Engineering', rate: 120.00 },
            { id: 'LAB-003', name: 'Installation (On-Site)', rate: 95.00 }
        ]
    },

    // 🏭 MANUFACTURING / JOBS
    jobs: [
        { 
            id: 'JOB-24-9001', 
            title: 'Exhibition Stand - Hall 4', 
            client: 'Sydney Tech Expo',
            status: 'Production',
            progress: 65,
            priority: 'High',
            pnl: { estimated: 450000, actual: 285000, margin: '36.6%' },
            milestones: [
                { name: 'Design Approval', status: 'done' },
                { name: 'Material Order', status: 'done' },
                { name: 'Metal Fab', status: 'active' },
                { name: 'Graphics Print', status: 'pending' },
                { name: 'Site Install', status: 'pending' }
            ]
        }
    ],

    // 📦 INVENTORY
    inventory: [
        { id: 'SKU-882', item: 'Premium Alu-Extrusion 3m', stock: 1240, min: 500, warehouse: 'Main/Metals', status: 'Optimal' },
        { id: 'SKU-102', item: 'LED Module 1.2W RGB', stock: 85, min: 200, warehouse: 'Electrics', status: 'Critical' },
        { id: 'SKU-441', item: '3M Double-Sided Tape', stock: 12, min: 20, warehouse: 'Consumables', status: 'Low' }
    ],

    // 📅 SCHEDULING
    scheduling: {
        centers: [
            { id: 'WC-01', name: 'CNC Routing', capacity: 85, jobs: ['JOB-24-9001'] },
            { id: 'WC-02', name: 'Metal Fabrication', capacity: 95, jobs: ['JOB-24-9001'] },
            { id: 'WC-03', name: 'Print Lab', capacity: 40, jobs: [] }
        ],
        team: [
            { id: 'T-01', name: 'James Wilson', status: 'active', job: 'JOB-24-9001', clockIn: '07:30 AM' },
            { id: 'T-02', name: 'Sarah Connor', status: 'break', job: null, clockIn: '08:00 AM' }
        ]
    },

    // 🚚 DELIVERY & INSTALL
    delivery: [
        { id: 'DEL-11', job: 'JOB-24-9001', destination: 'ICC Sydney', status: 'Loaded', ETA: 'May 12, 10:00 AM' }
    ]
};

window.MOCK_DATA = MOCK_DATA;
