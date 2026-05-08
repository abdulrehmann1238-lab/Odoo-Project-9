/**
 * Enterprise Operations & Manufacturing System - Mock Data
 * Premium dataset for high-end SaaS demo
 */

const MOCK_DATA = {
    stats: [
        { id: 'revenue', label: 'Monthly Revenue', value: '$1.24M', trend: '+12.5%', status: 'up' },
        { id: 'jobs', label: 'Active Jobs', value: '42', trend: '+4', status: 'up' },
        { id: 'inventory', label: 'Stock Value', value: '$840K', trend: '-2.1%', status: 'down' },
        { id: 'capacity', label: 'Plant Capacity', value: '88%', trend: '+3%', status: 'up' }
    ],
    
    crm: [
        { id: 'lead-1', company: 'Global Aero-Systems', contact: 'Sarah Jenkins', value: '$450,000', stage: 'negotiation', probability: 85, industry: 'Aerospace' },
        { id: 'lead-2', company: 'Pacific Marine Works', contact: 'Mark Thompson', value: '$120,000', stage: 'discovery', probability: 40, industry: 'Marine' },
        { id: 'lead-3', company: 'Precision Fab Corp', contact: 'Elena Rodriguez', value: '$85,000', stage: 'proposal', probability: 65, industry: 'Manufacturing' },
        { id: 'lead-4', company: 'Quantum Robotics', contact: 'Dr. Alan Wu', value: '$1.2M', stage: 'negotiation', probability: 90, industry: 'Robotics' },
        { id: 'lead-5', company: 'Solaris Energy', contact: 'David Miller', value: '$320,000', stage: 'discovery', probability: 20, industry: 'Renewables' }
    ],
    
    manufacturing: [
        { 
            id: 'JOB-2024-001', 
            client: 'Global Aero-Systems', 
            project: 'A320 Structural Components', 
            stage: 'fabrication', 
            progress: 65,
            timeline: [
                { stage: 'Design', status: 'completed', date: 'May 1' },
                { stage: 'Fabrication', status: 'active', date: 'May 5' },
                { stage: 'QC', status: 'pending', date: 'May 12' },
                { stage: 'Installation', status: 'pending', date: 'May 20' }
            ]
        },
        { 
            id: 'JOB-2024-002', 
            client: 'Pacific Marine Works', 
            project: 'Custom Hull Assembly', 
            stage: 'design', 
            progress: 25,
            timeline: [
                { stage: 'Design', status: 'active', date: 'May 8' },
                { stage: 'Fabrication', status: 'pending', date: 'May 15' },
                { stage: 'QC', status: 'pending', date: 'May 22' },
                { stage: 'Installation', status: 'pending', date: 'May 30' }
            ]
        },
        { 
            id: 'JOB-2024-003', 
            client: 'Quantum Robotics', 
            project: 'Prototype Frame V4', 
            stage: 'qc', 
            progress: 90,
            timeline: [
                { stage: 'Design', status: 'completed', date: 'Apr 28' },
                { stage: 'Fabrication', status: 'completed', date: 'May 2' },
                { stage: 'QC', status: 'active', date: 'May 7' },
                { stage: 'Installation', status: 'pending', date: 'May 10' }
            ]
        }
    ],
    
    inventory: [
        { id: 'INV-001', item: 'Grade 5 Titanium Plate', sku: 'TI-GR5-PL-12', category: 'Raw Materials', stock: 124, unit: 'pcs', warehouse: 'Aisle 4', status: 'optimal' },
        { id: 'INV-002', item: 'Hydraulic Actuator X-1', sku: 'HYD-ACT-X1', category: 'Components', stock: 18, unit: 'units', warehouse: 'Aisle 2', status: 'low' },
        { id: 'INV-003', item: 'Carbon Fiber Prepreg', sku: 'CF-PRE-200', category: 'Raw Materials', stock: 45, unit: 'rolls', warehouse: 'Cold Storage', status: 'optimal' },
        { id: 'INV-004', item: 'Aluminium 6061 Bar', sku: 'AL-6061-B-2', category: 'Raw Materials', stock: 2, unit: 'pcs', warehouse: 'Aisle 4', status: 'critical' }
    ],
    
    workforce: [
        { id: 'EMP-101', name: 'James Wilson', role: 'Senior Fabricator', team: 'Metals', availability: 'busy', currentJob: 'JOB-2024-001' },
        { id: 'EMP-102', name: 'Li Na', role: 'Design Engineer', team: 'Engineering', availability: 'available', currentJob: null },
        { id: 'EMP-103', name: 'Marcus Aurelius', role: 'QC Specialist', team: 'Quality', availability: 'busy', currentJob: 'JOB-2024-003' },
        { id: 'EMP-104', name: 'Sarah Connor', role: 'Robotics Tech', team: 'Engineering', availability: 'on-leave', currentJob: null }
    ]
};

window.MOCK_DATA = MOCK_DATA;
