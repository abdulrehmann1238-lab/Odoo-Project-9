/**
 * OdooPrime Enterprise ERP - Core Application Logic
 * Industrial Grade: Manufacturing, Exhibition & Fabrication
 */

const app = {
    currentView: 'login',
    isAuthenticated: false,
    
    init() {
        console.log('ERP System Initializing...');
        this.initLoadingSequence();
        this.setupNavigation();
        this.renderDashboard(); 
        lucide.createIcons();
    },

    initLoadingSequence() {
        const tl = gsap.timeline({ onComplete: () => this.showApp() });
        tl.to('#loader-text', { opacity: 1, duration: 0.5, delay: 0.5 });
        tl.to('#loader-progress', { 
            clipPath: 'inset(0% 0 0 0)', 
            duration: 2, 
            ease: "power2.inOut",
            onUpdate: function() {
                const progress = Math.round(this.progress() * 100);
                document.getElementById('loader-bar').style.width = `${progress}%`;
            }
        });
        tl.to('#loader-subtext', { opacity: 1, duration: 0.5 });
        tl.to('#loading-screen', { 
            opacity: 0, 
            duration: 0.8, 
            ease: "power4.inOut",
            delay: 0.5,
            onComplete: () => document.getElementById('loading-screen').classList.add('hidden')
        });
    },

    showApp() {
        const shell = document.getElementById('app-shell');
        shell.classList.remove('hidden');
        gsap.to(shell, { opacity: 1, duration: 1, ease: "power2.out" });
        if (this.isAuthenticated) this.revealInterface();
        else this.animateLogin();
    },

    animateLogin() {
        gsap.from('#login-card', { y: 40, opacity: 0, duration: 1.2, ease: "expo.out", delay: 0.2 });
    },

    login() {
        const btn = document.querySelector('#view-login button');
        btn.innerHTML = '<i data-lucide="refresh-cw" class="w-5 h-5 animate-spin"></i>';
        lucide.createIcons();
        setTimeout(() => {
            this.isAuthenticated = true;
            gsap.to('#view-login', { 
                opacity: 0, scale: 1.05, duration: 0.8, ease: "power4.inOut",
                onComplete: () => {
                    this.revealInterface();
                    this.navigateTo('dashboard');
                }
            });
        }, 1200);
    },

    revealInterface() {
        gsap.to('#sidebar', { x: 0, duration: 0.8, ease: "power3.out" });
        gsap.to('header', { 
            opacity: 1, duration: 0.6, 
            onStart: () => document.querySelector('header').classList.remove('pointer-events-none')
        });
    },

    setupNavigation() {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const view = link.getAttribute('data-nav');
                if (view) this.navigateTo(view);
            });
        });
    },

    navigateTo(view) {
        if (view === this.currentView) return;
        const targetView = document.getElementById(`view-${view}`) || document.getElementById('module-container');
        
        gsap.to('.view-content:not(.hidden)', {
            opacity: 0, y: -10, duration: 0.2,
            onComplete: () => {
                document.querySelectorAll('.view-content').forEach(el => el.classList.add('hidden'));
                
                // Sidebar active state
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.toggle('sidebar-item-active', link.getAttribute('data-nav') === view);
                });

                // Metadata
                const meta = this.getModuleMeta(view);
                document.getElementById('page-title').innerText = meta.title;
                document.getElementById('page-subtitle').innerText = meta.subtitle;

                // Render
                this.renderModule(view);

                targetView.classList.remove('hidden');
                gsap.fromTo(targetView, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 });
                lucide.createIcons();
            }
        });
        this.currentView = view;
    },

    getModuleMeta(view) {
        const map = {
            dashboard: { title: 'Operations Hub', subtitle: 'Global Facility Overview' },
            crm: { title: 'Sales Pipeline', subtitle: 'Client Engagement & Deals' },
            quoting: { title: 'Advanced Estimator', subtitle: 'Material & Labor Calculation' },
            design: { title: 'Design Management', subtitle: 'Creative Assets & Revisions' },
            manufacturing: { title: 'Job Control', subtitle: 'Production Monitoring' },
            scheduling: { title: 'Capacity Planning', subtitle: 'Plant & Staff Scheduling' },
            shopfloor: { title: 'Shop Floor Live', subtitle: 'Real-time Station Activity' },
            inventory: { title: 'Global Inventory', subtitle: 'Warehouse & Procurement' },
            delivery: { title: 'Logistics Tracking', subtitle: 'Site Installation & Transport' },
            invoicing: { title: 'Financial Billing', subtitle: 'Accounts Receivable' },
            communications: { title: 'Command Center', subtitle: 'Unified Communications' },
            reports: { title: 'Performance Analytics', subtitle: 'Job P&L & Division ROI' },
            portal: { title: 'Client Experience', subtitle: 'External Access Portal' }
        };
        return map[view] || { title: 'System Module', subtitle: 'Enterprise Operations' };
    },

    renderModule(view) {
        const container = document.getElementById('module-container');
        if (view === 'dashboard') return this.renderDashboard();
        
        const renderers = {
            crm: () => this.renderCRM(),
            quoting: () => this.renderQuoting(),
            design: () => this.renderDesign(),
            manufacturing: () => this.renderManufacturing(),
            scheduling: () => this.renderScheduling(),
            shopfloor: () => this.renderShopFloor(),
            inventory: () => this.renderInventory(),
            delivery: () => this.renderDelivery(),
            invoicing: () => this.renderInvoicing(),
            communications: () => this.renderCommunications(),
            reports: () => this.renderReports(),
            portal: () => this.renderPortal()
        };

        if (renderers[view]) {
            container.innerHTML = '';
            renderers[view]();
        }
    },

    // --- MODULE RENDERERS ---

    renderDashboard() {
        const container = document.querySelector('#view-dashboard .grid');
        container.innerHTML = MOCK_DATA.stats.map(s => `
            <div class="bg-white p-6 rounded-2xl border border-enterprise-200 shadow-sm hover:shadow-md transition-all group">
                <div class="flex items-center justify-between mb-4">
                    <div class="w-10 h-10 bg-enterprise-accent/10 rounded-xl flex items-center justify-center text-enterprise-accent group-hover:bg-enterprise-accent group-hover:text-white transition-all">
                        <i data-lucide="${s.id === 'jobs' ? 'briefcase' : s.id === 'revenue' ? 'dollar-sign' : s.id === 'capacity' ? 'activity' : 'file-text'}" class="w-5 h-5"></i>
                    </div>
                    <span class="text-xs font-bold ${s.status === 'up' ? 'text-green-500' : 'text-red-500'} bg-enterprise-50 px-2 py-1 rounded-full border border-enterprise-100">
                        ${s.trend}
                    </span>
                </div>
                <p class="text-enterprise-500 text-xs font-bold uppercase tracking-wider">${s.label}</p>
                <h3 class="text-2xl font-bold text-enterprise-900 mt-1">${s.value}</h3>
            </div>
        `).join('');
    },

    renderCRM() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="flex space-x-6 overflow-x-auto pb-6 custom-scrollbar h-full">
                ${['Discovery', 'Qualified', 'Quoted', 'Negotiation', 'Won'].map(stage => `
                    <div class="flex-shrink-0 w-80 bg-enterprise-100/50 rounded-2xl p-4 flex flex-col space-y-4">
                        <div class="flex justify-between items-center px-1">
                            <h4 class="text-xs font-bold uppercase tracking-widest text-enterprise-600">${stage}</h4>
                            <span class="text-[10px] font-bold bg-white px-2 py-0.5 rounded-full border">${MOCK_DATA.crm.filter(d => d.stage === stage.toLowerCase()).length}</span>
                        </div>
                        <div class="space-y-4 overflow-y-auto">
                            ${MOCK_DATA.crm.filter(d => d.stage === stage.toLowerCase()).map(d => `
                                <div class="bg-white p-4 rounded-xl shadow-sm border border-enterprise-200 hover:border-enterprise-accent transition-all cursor-pointer group">
                                    <div class="flex justify-between mb-2">
                                        <span class="text-[10px] font-bold text-enterprise-400 uppercase">${d.type}</span>
                                        <span class="text-xs font-bold text-enterprise-900">${d.value}</span>
                                    </div>
                                    <h5 class="font-bold text-enterprise-800 group-hover:text-enterprise-accent">${d.company}</h5>
                                    <p class="text-xs text-enterprise-500 mt-1">${d.contact}</p>
                                </div>
                            `).join('')}
                        </div>
                        <button class="w-full py-2 bg-white/50 border border-dashed border-enterprise-300 rounded-xl text-xs font-bold text-enterprise-400 hover:bg-white hover:text-enterprise-accent transition-all">+ Add Deal</button>
                    </div>
                `).join('')}
            </div>
        `;
    },

    renderQuoting() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div class="lg:col-span-3 space-y-6">
                    <div class="bg-white rounded-2xl border border-enterprise-200 shadow-sm overflow-hidden">
                        <div class="p-6 border-b border-enterprise-100 flex justify-between items-center bg-enterprise-50/50">
                            <div class="flex items-center space-x-4">
                                <h4 class="font-bold">Quote: Q-2024-8812</h4>
                                <span class="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-[10px] font-bold uppercase">Draft Revision B</span>
                            </div>
                            <div class="flex space-x-2">
                                <button class="px-3 py-1.5 bg-white border border-enterprise-200 rounded-lg text-xs font-bold hover:bg-enterprise-50">v.History</button>
                                <button class="px-3 py-1.5 bg-enterprise-accent text-white rounded-lg text-xs font-bold hover:bg-blue-600">Save Draft</button>
                            </div>
                        </div>
                        
                        <!-- Excel-style Builder -->
                        <div class="overflow-x-auto">
                            <table class="w-full text-left">
                                <thead class="bg-enterprise-50 text-[10px] font-bold text-enterprise-400 uppercase tracking-widest">
                                    <tr>
                                        <th class="px-6 py-3">Item Description</th>
                                        <th class="px-4 py-3">Qty</th>
                                        <th class="px-4 py-3">UOM</th>
                                        <th class="px-4 py-3">Cost/Unit</th>
                                        <th class="px-4 py-3">Markup %</th>
                                        <th class="px-6 py-3 text-right">Total (AUD)</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-enterprise-100">
                                    <tr>
                                        <td class="px-6 py-4">
                                            <p class="font-bold text-sm">Custom Alum. Frame Extrusion</p>
                                            <p class="text-[10px] text-enterprise-400">40x40 Square Profile - Powdercoated</p>
                                        </td>
                                        <td class="px-4 py-4"><input type="number" value="120" class="calc-input w-20"></td>
                                        <td class="px-4 py-4 text-xs font-bold">LM</td>
                                        <td class="px-4 py-4 text-xs font-mono">$12.50</td>
                                        <td class="px-4 py-4"><input type="number" value="35" class="calc-input w-16"></td>
                                        <td class="px-6 py-4 text-right font-bold text-sm">$2,025.00</td>
                                    </tr>
                                    <tr>
                                        <td class="px-6 py-4">
                                            <p class="font-bold text-sm">Acrylic Face Panels 10mm</p>
                                            <p class="text-[10px] text-enterprise-400">CNC Cut - Polished Edges</p>
                                        </td>
                                        <td class="px-4 py-4"><input type="number" value="45" class="calc-input w-20"></td>
                                        <td class="px-4 py-4 text-xs font-bold">sqm</td>
                                        <td class="px-4 py-4 text-xs font-mono">$85.00</td>
                                        <td class="px-4 py-4"><input type="number" value="40" class="calc-input w-16"></td>
                                        <td class="px-6 py-4 text-right font-bold text-sm">$5,355.00</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div class="space-y-6">
                    <div class="bg-enterprise-900 rounded-2xl p-6 text-white shadow-xl">
                        <h4 class="font-bold mb-6 text-sm uppercase tracking-widest text-enterprise-400">Quote Summary</h4>
                        <div class="space-y-4">
                            <div class="flex justify-between text-xs text-enterprise-300">
                                <span>Material Total</span>
                                <span class="font-mono">$7,380.00</span>
                            </div>
                            <div class="flex justify-between text-xs text-enterprise-300">
                                <span>Fabrication Labor</span>
                                <span class="font-mono">$2,450.00</span>
                            </div>
                            <div class="h-px bg-white/10 my-4"></div>
                            <div class="flex justify-between items-center">
                                <span class="text-sm font-bold">Total (Ex GST)</span>
                                <span class="text-2xl font-bold text-enterprise-accent">$9,830.00</span>
                            </div>
                        </div>
                        <button class="w-full mt-8 py-3 bg-enterprise-accent text-white rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg shadow-enterprise-accent/20">Convert to Job Bag</button>
                    </div>
                </div>
            </div>
        `;
    },

    renderManufacturing() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="bg-white rounded-2xl border border-enterprise-200 shadow-sm overflow-hidden">
                <div class="p-6 border-b border-enterprise-100 flex justify-between items-center">
                    <h4 class="font-bold">Active Factory Job Bags</h4>
                    <div class="flex space-x-2">
                        <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold uppercase tracking-widest">Live Updates</span>
                    </div>
                </div>
                <div class="data-table-wrapper">
                    <table class="data-table w-full">
                        <thead>
                            <tr class="bg-enterprise-50 text-[10px] font-bold text-enterprise-400 uppercase tracking-widest">
                                <th class="px-6 py-4">Job ID</th>
                                <th class="px-6 py-4">Client & Project</th>
                                <th class="px-6 py-4">Current Station</th>
                                <th class="px-6 py-4">Timeline</th>
                                <th class="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-enterprise-100">
                            ${MOCK_DATA.jobs.map(j => `
                                <tr>
                                    <td class="px-6 py-4 font-mono text-sm font-bold text-enterprise-900">${j.id}</td>
                                    <td class="px-6 py-4">
                                        <p class="font-bold text-enterprise-800">${j.client}</p>
                                        <p class="text-xs text-enterprise-500">${j.title}</p>
                                    </td>
                                    <td class="px-6 py-4">
                                        <div class="flex items-center space-x-2">
                                            <div class="w-2 h-2 bg-enterprise-accent rounded-full animate-pulse"></div>
                                            <span class="text-sm font-medium">CNC Routing & Fab</span>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4">
                                        <div class="w-32 h-1.5 bg-enterprise-100 rounded-full overflow-hidden">
                                            <div class="h-full bg-enterprise-accent" style="width: ${j.progress}%"></div>
                                        </div>
                                        <p class="text-[10px] text-enterprise-400 mt-1 font-bold uppercase">${j.progress}% Completion</p>
                                    </td>
                                    <td class="px-6 py-4">
                                        <span class="px-2 py-1 bg-enterprise-accent/10 text-enterprise-accent rounded text-[10px] font-bold uppercase">In Production</span>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    renderScheduling() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="bg-white rounded-2xl border border-enterprise-200 shadow-sm p-6 space-y-8">
                <div class="flex justify-between items-center">
                    <h4 class="font-bold">Machine Capacity Schedule</h4>
                    <div class="flex space-x-4">
                        <div class="flex items-center space-x-2">
                            <div class="w-3 h-3 bg-enterprise-accent rounded"></div>
                            <span class="text-xs text-enterprise-500 font-medium">Active Job</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <div class="w-3 h-3 bg-enterprise-100 rounded"></div>
                            <span class="text-xs text-enterprise-500 font-medium">Idle Capacity</span>
                        </div>
                    </div>
                </div>
                
                <div class="space-y-4 industrial-grid p-4 rounded-xl border border-enterprise-100">
                    ${MOCK_DATA.scheduling.centers.map(center => `
                        <div class="gantt-row">
                            <div class="w-48 flex-shrink-0">
                                <p class="text-xs font-bold text-enterprise-800">${center.name}</p>
                                <p class="text-[10px] text-enterprise-400 uppercase font-bold">${center.capacity}% Utilization</p>
                            </div>
                            <div class="flex-1 h-full flex items-center relative ml-4">
                                ${center.jobs.length > 0 ? `
                                    <div class="gantt-bar bg-enterprise-accent/90" style="left: 10%; width: 60%">
                                        <span class="gantt-label">${center.jobs[0]}</span>
                                    </div>
                                ` : ''}
                                <div class="absolute inset-0 flex divide-x divide-enterprise-100/50 pointer-events-none">
                                    ${Array(12).fill(0).map(() => `<div class="flex-1"></div>`).join('')}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    renderShopFloor() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                ${MOCK_DATA.scheduling.team.map(staff => `
                    <div class="shop-floor-card ${staff.status === 'break' ? 'border-amber-400' : ''}">
                        <div class="flex justify-between items-start mb-4">
                            <div class="w-10 h-10 bg-enterprise-50 rounded-full flex items-center justify-center font-bold text-enterprise-400">
                                ${staff.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <span class="px-2 py-0.5 rounded text-[8px] font-bold uppercase ${staff.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}">
                                ${staff.status}
                            </span>
                        </div>
                        <h5 class="font-bold text-enterprise-900">${staff.name}</h5>
                        <p class="text-xs text-enterprise-500 mb-4">${staff.job || 'Available for Job Assignment'}</p>
                        <div class="flex items-center space-x-2 pt-4 border-t border-enterprise-50">
                            <i data-lucide="clock" class="w-3 h-3 text-enterprise-300"></i>
                            <span class="text-[10px] font-bold text-enterprise-400">Clocked in at ${staff.clockIn}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    renderInventory() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="bg-white rounded-2xl border border-enterprise-200 shadow-sm overflow-hidden">
                <div class="p-6 border-b border-enterprise-100 flex justify-between items-center bg-enterprise-50/50">
                    <h4 class="font-bold">Global Material Catalog</h4>
                    <button class="px-4 py-2 bg-enterprise-accent text-white rounded-xl text-xs font-bold shadow-lg shadow-enterprise-accent/20">Raise PO</button>
                </div>
                <div class="data-table-wrapper">
                    <table class="data-table w-full">
                        <thead>
                            <tr class="bg-enterprise-50 text-[10px] font-bold text-enterprise-400 uppercase tracking-widest">
                                <th class="px-6 py-4">Material ID</th>
                                <th class="px-6 py-4">Description</th>
                                <th class="px-6 py-4 text-right">In Stock</th>
                                <th class="px-6 py-4">Status</th>
                                <th class="px-6 py-4">Location</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-enterprise-100">
                            ${MOCK_DATA.inventory.map(inv => `
                                <tr>
                                    <td class="px-6 py-4 font-mono text-sm font-bold text-enterprise-900">${inv.id}</td>
                                    <td class="px-6 py-4 font-bold text-enterprise-800">${inv.item}</td>
                                    <td class="px-6 py-4 text-right">
                                        <span class="font-bold ${inv.status === 'Critical' ? 'text-red-500' : 'text-enterprise-900'}">${inv.stock}</span>
                                        <span class="text-[10px] text-enterprise-400 font-bold uppercase ml-1">Units</span>
                                    </td>
                                    <td class="px-6 py-4">
                                        <span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                            inv.status === 'Optimal' ? 'bg-green-100 text-green-700' : 
                                            inv.status === 'Low' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                                        }">${inv.status}</span>
                                    </td>
                                    <td class="px-6 py-4 text-xs font-medium text-enterprise-600">${inv.warehouse}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    renderReports() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div class="bg-white p-8 rounded-2xl border border-enterprise-200 shadow-sm">
                    <h4 class="font-bold mb-8 text-sm uppercase tracking-widest text-enterprise-400">Job P&L Variance</h4>
                    <div class="space-y-6">
                        ${MOCK_DATA.jobs.map(j => `
                            <div class="p-6 bg-enterprise-50 rounded-2xl border border-enterprise-100">
                                <div class="flex justify-between items-center mb-6">
                                    <h5 class="font-bold text-enterprise-900">${j.id} - ${j.client}</h5>
                                    <span class="px-3 py-1 bg-enterprise-accent text-white rounded-lg text-xs font-bold">${j.pnl.margin} Margin</span>
                                </div>
                                <div class="grid grid-cols-2 gap-8">
                                    <div class="space-y-1">
                                        <p class="text-[10px] font-bold text-enterprise-400 uppercase">Estimated Budget</p>
                                        <p class="text-xl font-bold text-enterprise-800">$${j.pnl.estimated.toLocaleString()}</p>
                                    </div>
                                    <div class="space-y-1">
                                        <p class="text-[10px] font-bold text-enterprise-400 uppercase">Actual Spend</p>
                                        <p class="text-xl font-bold text-enterprise-900">$${j.pnl.actual.toLocaleString()}</p>
                                    </div>
                                </div>
                                <div class="mt-6 w-full h-2 bg-enterprise-200 rounded-full overflow-hidden">
                                    <div class="h-full bg-green-500" style="width: 63%"></div>
                                </div>
                                <p class="text-[10px] font-bold text-enterprise-500 mt-2">63.3% of Budget Consumed</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="bg-white p-8 rounded-2xl border border-enterprise-200 shadow-sm">
                    <h4 class="font-bold mb-8 text-sm uppercase tracking-widest text-enterprise-400">Division Breakdown</h4>
                    <div class="h-80 flex items-center justify-center">
                        <div class="relative w-64 h-64 border-8 border-enterprise-accent/10 rounded-full flex items-center justify-center">
                            <div class="absolute inset-0 border-8 border-enterprise-accent rounded-full" style="clip-path: inset(0 0 50% 0)"></div>
                            <div class="text-center">
                                <p class="text-2xl font-bold text-enterprise-900">Exhibition</p>
                                <p class="text-xs font-bold text-enterprise-500 uppercase tracking-widest">Lead Division</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderDesign() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="md:col-span-2 bg-white p-6 rounded-2xl border border-enterprise-200 shadow-sm space-y-6">
                    <h4 class="font-bold">Project Design Briefs</h4>
                    <div class="grid grid-cols-2 gap-4">
                        <div class="aspect-video bg-enterprise-50 rounded-xl border border-dashed border-enterprise-300 flex flex-col items-center justify-center space-y-3 group hover:border-enterprise-accent transition-all cursor-pointer">
                            <i data-lucide="upload-cloud" class="w-8 h-8 text-enterprise-300 group-hover:text-enterprise-accent transition-all"></i>
                            <span class="text-xs font-bold text-enterprise-400 group-hover:text-enterprise-900">Upload Fabrication Render</span>
                        </div>
                        <div class="aspect-video relative rounded-xl overflow-hidden shadow-sm group border border-enterprise-100">
                            <img src="https://images.unsplash.com/photo-1517146492589-98e945b36996?q=80&w=2000" class="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-all">
                            <div class="absolute inset-0 bg-gradient-to-t from-enterprise-900/60 to-transparent"></div>
                            <div class="absolute bottom-3 left-3">
                                <p class="text-[10px] font-bold text-white uppercase tracking-widest">v1.2 Approved</p>
                                <p class="text-xs font-bold text-white">Steel Frame Assembly</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderDelivery() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="bg-white rounded-2xl border border-enterprise-200 shadow-sm p-8 space-y-8">
                <h4 class="font-bold text-sm uppercase tracking-widest text-enterprise-400">Logistics & Installation Tracking</h4>
                <div class="space-y-12">
                    ${MOCK_DATA.delivery.map(d => `
                        <div class="relative">
                            <div class="flex justify-between items-center mb-8">
                                <div class="flex items-center space-x-4">
                                    <div class="w-12 h-12 bg-enterprise-accent text-white rounded-2xl flex items-center justify-center shadow-lg shadow-enterprise-accent/20">
                                        <i data-lucide="truck" class="w-6 h-6"></i>
                                    </div>
                                    <div>
                                        <p class="font-bold text-enterprise-900">Delivery ${d.id} | ${d.job}</p>
                                        <p class="text-xs text-enterprise-500">Destination: ${d.destination}</p>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <p class="text-xs font-bold text-enterprise-400 uppercase">Estimated Arrival</p>
                                    <p class="text-sm font-bold text-enterprise-800">${d.ETA}</p>
                                </div>
                            </div>
                            <div class="flex items-center space-x-4 px-4">
                                ${['Warehouse', 'Transport', 'On Site', 'Installed'].map((step, idx) => `
                                    <div class="flex-1 flex items-center">
                                        <div class="relative flex flex-col items-center">
                                            <div class="w-4 h-4 rounded-full border-2 ${idx <= 1 ? 'bg-enterprise-accent border-enterprise-accent' : 'bg-white border-enterprise-200'} z-10"></div>
                                            <span class="absolute top-6 text-[10px] font-bold uppercase whitespace-nowrap text-enterprise-400">${step}</span>
                                        </div>
                                        ${idx < 3 ? `<div class="h-1 flex-1 ${idx < 1 ? 'bg-enterprise-accent' : 'bg-enterprise-100'} mx-[-2px]"></div>` : ''}
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    renderInvoicing() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="bg-white rounded-2xl border border-enterprise-200 shadow-sm p-8 text-center py-20">
                <div class="w-20 h-20 bg-enterprise-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i data-lucide="credit-card" class="w-10 h-10 text-enterprise-accent"></i>
                </div>
                <h4 class="text-2xl font-bold text-enterprise-900 mb-2">Automated Billing Logic</h4>
                <p class="text-enterprise-500 max-w-md mx-auto mb-10">Generate milestone-based deposit and final invoices linked directly to Job completion states.</p>
                <div class="flex justify-center space-x-4">
                    <button class="px-8 py-3 bg-enterprise-accent text-white rounded-xl font-bold shadow-lg">New Invoice</button>
                    <button class="px-8 py-3 bg-enterprise-50 text-enterprise-800 border border-enterprise-200 rounded-xl font-bold">Xero Sync State</button>
                </div>
            </div>
        `;
    },

    renderCommunications() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[600px]">
                <div class="bg-white rounded-2xl border border-enterprise-200 shadow-sm overflow-hidden flex flex-col">
                    <div class="p-6 border-b border-enterprise-100 font-bold">Channels</div>
                    <div class="flex-1 overflow-y-auto p-4 space-y-2">
                        <div class="p-3 bg-enterprise-accent/10 text-enterprise-accent rounded-xl font-bold text-sm"># General Production</div>
                        <div class="p-3 hover:bg-enterprise-50 rounded-xl text-sm text-enterprise-500"># Sydney Tech Expo</div>
                        <div class="p-3 hover:bg-enterprise-50 rounded-xl text-sm text-enterprise-500"># Logistics Hub</div>
                    </div>
                </div>
                <div class="lg:col-span-2 bg-white rounded-2xl border border-enterprise-200 shadow-sm flex flex-col">
                    <div class="p-6 border-b border-enterprise-100 font-bold">Production Thread: Sydney Tech Expo</div>
                    <div class="flex-1 p-6 space-y-6 overflow-y-auto">
                        <div class="flex space-x-3">
                            <div class="w-8 h-8 bg-enterprise-200 rounded-full"></div>
                            <div>
                                <p class="text-xs font-bold text-enterprise-900">Project Manager <span class="text-enterprise-400 font-normal ml-2">10:45 AM</span></p>
                                <p class="text-sm bg-enterprise-50 p-3 rounded-2xl mt-1">Has the CNC routing for the hall 4 frame started yet?</p>
                            </div>
                        </div>
                        <div class="flex space-x-3 flex-row-reverse space-x-reverse">
                            <div class="w-8 h-8 bg-enterprise-accent rounded-full"></div>
                            <div>
                                <p class="text-xs font-bold text-enterprise-900 text-right">Shop Foreman <span class="text-enterprise-400 font-normal mr-2">10:50 AM</span></p>
                                <p class="text-sm bg-enterprise-accent text-white p-3 rounded-2xl mt-1">Yes, machines WC-01 and WC-02 are active. 65% complete.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderPortal() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="max-w-4xl mx-auto space-y-8">
                <div class="bg-enterprise-900 p-12 rounded-[40px] text-white text-center shadow-2xl relative overflow-hidden">
                    <div class="absolute inset-0 bg-gradient-to-br from-enterprise-accent/20 to-transparent"></div>
                    <h3 class="text-4xl font-bold mb-6 relative">The Client Portal</h3>
                    <p class="text-enterprise-300 text-lg mb-10 relative">Give your clients direct visibility into their projects, quote approvals, and RFQs with a simplified, secure interface.</p>
                    <button class="px-10 py-4 bg-enterprise-accent text-white rounded-2xl font-bold shadow-2xl relative">Preview Portal View</button>
                </div>
            </div>
        `;
    },

    // --- UI UTILS ---

    showToast(title, message) {
        const toast = document.getElementById('toast');
        document.getElementById('toast-title').innerText = title;
        document.getElementById('toast-message').innerText = message;
        gsap.to(toast, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.7)", onComplete: () => {
            setTimeout(() => gsap.to(toast, { y: 100, opacity: 0, duration: 0.5 }), 3000);
        }});
    },

    closeModal() {
        const backdrop = document.getElementById('modal-backdrop');
        const content = document.getElementById('modal-content');
        gsap.to(content, { scale: 0.95, duration: 0.2 });
        gsap.to(backdrop, { opacity: 0, duration: 0.3, onComplete: () => backdrop.classList.add('hidden') });
    }
};

window.addEventListener('load', () => app.init());
window.app = app; // Global access for inline onclicks
