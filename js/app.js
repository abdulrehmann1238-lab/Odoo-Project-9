/**
 * Enterprise Operations System - Core Application Logic
 */

const app = {
    currentView: 'login',
    isAuthenticated: false,
    
    init() {
        console.log('System Initializing...');
        this.initLoadingSequence();
        this.setupNavigation();
        this.renderDashboard(); // Pre-render dashboard
        
        // Initialize Lucide icons
        lucide.createIcons();
    },

    initLoadingSequence() {
        const tl = gsap.timeline({
            onComplete: () => {
                this.showApp();
            }
        });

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
            onComplete: () => {
                document.getElementById('loading-screen').classList.add('hidden');
            }
        });
    },

    showApp() {
        const shell = document.getElementById('app-shell');
        shell.classList.remove('hidden');
        
        gsap.to(shell, { opacity: 1, duration: 1, ease: "power2.out" });
        
        // Ensure sidebar and header are managed based on authentication
        if (this.isAuthenticated) {
            this.revealInterface();
        } else {
            this.animateLogin();
        }
    },

    animateLogin() {
        gsap.from('#login-card', { 
            y: 40, 
            opacity: 0, 
            duration: 1.2, 
            ease: "expo.out",
            delay: 0.2
        });
    },

    login() {
        console.log('Authenticating...');
        const btn = document.querySelector('#view-login button');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<i data-lucide="refresh-cw" class="w-5 h-5 animate-spin"></i>';
        lucide.createIcons();
        
        // Simulate auth delay
        setTimeout(() => {
            this.isAuthenticated = true;
            
            // Cinematic exit for login
            gsap.to('#view-login', { 
                opacity: 0, 
                scale: 1.05,
                duration: 0.8, 
                ease: "power4.inOut",
                onComplete: () => {
                    // Navigate to dashboard - this will handle hiding view-login and showing the interface
                    this.revealInterface();
                    this.navigateTo('dashboard');
                }
            });
        }, 1500);
    },

    revealInterface() {
        gsap.to('#sidebar', { x: 0, duration: 0.8, ease: "power3.out" });
        gsap.to('header', { 
            y: 0, 
            opacity: 1, 
            duration: 0.6, 
            ease: "power2.out",
            onStart: () => {
                document.querySelector('header').classList.remove('pointer-events-none');
            }
        });
    },

    animateLanding() {
        const tl = gsap.timeline();
        tl.from('#hero-badge', { y: 20, opacity: 0, duration: 0.6, ease: "power2.out", delay: 0.5 });
        tl.from('#hero-title', { y: 30, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.4");
        tl.from('#hero-desc', { y: 20, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6");
        tl.from('#hero-cta', { y: 20, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6");
        tl.from('#hero-preview', { scale: 0.95, opacity: 0, duration: 1.2, ease: "expo.out" }, "-=0.4");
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
        console.log(`Navigating to: ${view}`);
        
        const allViews = document.querySelectorAll('.view-content');
        const targetView = document.getElementById(`view-${view}`) || document.getElementById('module-container');

        // Cinematic transition: Fade out current, then fade in new
        gsap.to('.view-content:not(.hidden)', {
            opacity: 0,
            y: -10,
            duration: 0.2,
            onComplete: () => {
                // Hide ALL views
                allViews.forEach(el => {
                    el.classList.add('hidden');
                    el.style.opacity = '0'; // Ensure opacity is reset for GSAP
                });

                // Special handling for full-screen views vs in-app views
                if (view === 'landing' || view === 'login') {
                    targetView.classList.remove('hidden');
                    targetView.classList.add('absolute', 'inset-0', 'z-50');
                } else {
                    targetView.classList.remove('hidden');
                    targetView.classList.remove('absolute', 'inset-0', 'z-50');
                }

                // Show target view
                targetView.classList.remove('hidden');
                
                // Update Sidebar Active State
                document.querySelectorAll('.nav-link').forEach(link => {
                    if (link.getAttribute('data-nav') === view) {
                        link.classList.add('sidebar-item-active');
                    } else {
                        link.classList.remove('sidebar-item-active');
                    }
                });

                // Update Page Title
                const titles = {
                    'dashboard': 'Executive Dashboard',
                    'crm': 'Customer Relations Management',
                    'manufacturing': 'Manufacturing Control',
                    'inventory': 'Inventory & Warehousing',
                    'quoting': 'Quoting System',
                    'workforce': 'Workforce Planning',
                    'reports': 'Analytics & Reports',
                    'settings': 'System Settings'
                };
                document.getElementById('page-title').innerText = titles[view] || 'Enterprise System';

                // Render specific modules
                if (view === 'crm') this.renderCRM();
                if (view === 'manufacturing') this.renderManufacturing();
                if (view === 'inventory') this.renderInventory();
                if (view === 'quoting') this.renderQuoting();
                if (view === 'workforce') this.renderWorkforce();
                if (view === 'reports') this.renderReports();
                if (view === 'settings') this.renderSettings();

                // Fade in animation
                gsap.to(targetView, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
                
                // Refresh Lucide Icons
                lucide.createIcons();
            }
        });

        this.currentView = view;
    },

    // --- MODULE RENDERING ---

    renderDashboard() {
        const container = document.querySelector('#view-dashboard .grid');
        if (!container) return;
        
        container.innerHTML = MOCK_DATA.stats.map(stat => `
            <div class="bg-white p-6 rounded-2xl border border-enterprise-200 shadow-sm hover:shadow-premium transition-all group">
                <div class="flex items-center justify-between mb-4">
                    <div class="w-10 h-10 bg-enterprise-accent/10 rounded-lg flex items-center justify-center text-enterprise-accent group-hover:bg-enterprise-accent group-hover:text-white transition-colors">
                        <i data-lucide="${this.getStatIcon(stat.id)}" class="w-5 h-5"></i>
                    </div>
                    <span class="text-xs font-bold ${stat.status === 'up' ? 'text-green-500' : 'text-red-500'} bg-enterprise-50 px-2 py-1 rounded-full border border-enterprise-100">
                        ${stat.trend}
                    </span>
                </div>
                <h4 class="text-enterprise-500 text-sm font-medium">${stat.label}</h4>
                <p class="text-2xl font-bold text-enterprise-900 mt-1">${stat.value}</p>
            </div>
        `).join('');
    },

    getStatIcon(id) {
        const icons = { revenue: 'dollar-sign', jobs: 'briefcase', inventory: 'box', capacity: 'bar-chart' };
        return icons[id] || 'circle';
    },

    renderCRM() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="flex flex-col space-y-6">
                <div class="flex justify-between items-center">
                    <div class="flex space-x-2">
                        <button class="px-4 py-2 bg-white border border-enterprise-200 rounded-lg text-sm font-medium hover:bg-enterprise-50">Filter</button>
                        <button class="px-4 py-2 bg-white border border-enterprise-200 rounded-lg text-sm font-medium hover:bg-enterprise-50">Sort</button>
                    </div>
                    <button onclick="app.showToast('Lead Created', 'New prospect added to discovery stage.')" class="px-4 py-2 bg-enterprise-accent text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-all flex items-center">
                        <i data-lucide="plus" class="w-4 h-4 mr-2"></i> New Lead
                    </button>
                </div>
                
                <div class="flex space-x-6 overflow-x-auto pb-4">
                    ${this.renderKanbanColumn('Discovery', 'discovery')}
                    ${this.renderKanbanColumn('Proposal', 'proposal')}
                    ${this.renderKanbanColumn('Negotiation', 'negotiation')}
                    ${this.renderKanbanColumn('Closed Won', 'closed')}
                </div>
            </div>
        `;
    },

    renderKanbanColumn(title, stage) {
        const leads = MOCK_DATA.crm.filter(l => l.stage === stage);
        return `
            <div class="kanban-column flex-shrink-0 w-80">
                <div class="flex items-center justify-between mb-2">
                    <h3 class="font-bold text-enterprise-700 flex items-center">
                        ${title} <span class="ml-2 text-xs font-normal text-enterprise-400 bg-white px-2 py-0.5 rounded-full border">${leads.length}</span>
                    </h3>
                    <button class="text-enterprise-400 hover:text-enterprise-600"><i data-lucide="plus" class="w-4 h-4"></i></button>
                </div>
                <div class="space-y-4">
                    ${leads.map(lead => `
                        <div class="kanban-card group" onclick="app.showLeadDetail('${lead.id}')">
                            <div class="flex justify-between items-start mb-2">
                                <span class="text-[10px] uppercase tracking-widest font-bold text-enterprise-400">${lead.industry}</span>
                                <span class="text-xs font-bold text-enterprise-900">${lead.value}</span>
                            </div>
                            <h4 class="font-bold text-enterprise-800 mb-1">${lead.company}</h4>
                            <p class="text-xs text-enterprise-500 mb-4">${lead.contact}</p>
                            <div class="flex items-center justify-between">
                                <div class="flex -space-x-2">
                                    <div class="w-6 h-6 rounded-full bg-enterprise-accent border-2 border-white text-[8px] flex items-center justify-center text-white">JD</div>
                                    <div class="w-6 h-6 rounded-full bg-enterprise-700 border-2 border-white text-[8px] flex items-center justify-center text-white">+</div>
                                </div>
                                <div class="text-[10px] font-bold text-enterprise-400">${lead.probability}% Prob.</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    renderManufacturing() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="space-y-8">
                <div class="bg-white p-6 rounded-2xl border border-enterprise-200 shadow-sm">
                    <h3 class="font-bold text-lg mb-6">Active Production Pipeline</h3>
                    <div class="space-y-8">
                        ${MOCK_DATA.manufacturing.map(job => `
                            <div class="space-y-4">
                                <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div>
                                        <h4 class="font-bold text-enterprise-900">${job.id} | ${job.client}</h4>
                                        <p class="text-sm text-enterprise-500">${job.project}</p>
                                    </div>
                                    <div class="flex items-center space-x-4">
                                        <div class="text-right">
                                            <p class="text-xs text-enterprise-400 uppercase font-bold">Progress</p>
                                            <p class="text-sm font-bold text-enterprise-800">${job.progress}%</p>
                                        </div>
                                        <button class="p-2 bg-enterprise-50 rounded-lg hover:bg-enterprise-100"><i data-lucide="eye" class="w-4 h-4"></i></button>
                                    </div>
                                </div>
                                <div class="relative flex items-center w-full px-4">
                                    ${job.timeline.map((step, idx) => `
                                        <div class="flex-1 flex items-center">
                                            <div class="relative flex flex-col items-center">
                                                <div class="w-4 h-4 rounded-full border-2 ${step.status === 'completed' ? 'bg-enterprise-accent border-enterprise-accent' : step.status === 'active' ? 'bg-white border-enterprise-accent' : 'bg-white border-enterprise-200'} z-10"></div>
                                                <span class="absolute top-6 text-[10px] font-bold uppercase whitespace-nowrap ${step.status === 'pending' ? 'text-enterprise-300' : 'text-enterprise-800'}">${step.stage}</span>
                                            </div>
                                            ${idx < job.timeline.length - 1 ? `<div class="h-1 flex-1 ${job.timeline[idx+1].status === 'pending' ? 'bg-enterprise-100' : 'bg-enterprise-accent'} mx-[-2px]"></div>` : ''}
                                        </div>
                                    `).join('')}
                                </div>
                                <div class="pt-8 flex justify-end space-x-3">
                                    <button class="text-xs font-bold text-enterprise-500 hover:text-enterprise-900">View Blueprint</button>
                                    <button class="text-xs font-bold text-enterprise-accent">Update Status</button>
                                </div>
                            </div>
                            ${job.id !== MOCK_DATA.manufacturing[MOCK_DATA.manufacturing.length-1].id ? '<hr class="border-enterprise-100">' : ''}
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    },

    renderInventory() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="bg-white rounded-2xl border border-enterprise-200 shadow-sm overflow-hidden">
                <div class="p-6 border-b border-enterprise-100 flex justify-between items-center">
                    <h3 class="font-bold">Inventory Master List</h3>
                    <div class="flex space-x-2">
                        <input type="text" placeholder="Search SKU..." class="px-4 py-2 bg-enterprise-50 border border-enterprise-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-enterprise-accent/20">
                        <button class="p-2 bg-enterprise-50 rounded-lg"><i data-lucide="download" class="w-4 h-4"></i></button>
                    </div>
                </div>
                <div class="data-table-wrapper">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Item Name</th>
                                <th>SKU</th>
                                <th>Stock</th>
                                <th>Warehouse</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${MOCK_DATA.inventory.map(item => `
                                <tr>
                                    <td>
                                        <div class="font-bold text-enterprise-800">${item.item}</div>
                                        <div class="text-xs text-enterprise-400">${item.category}</div>
                                    </td>
                                    <td class="font-mono text-xs text-enterprise-500">${item.sku}</td>
                                    <td class="font-bold">${item.stock} ${item.unit}</td>
                                    <td class="text-enterprise-600">${item.warehouse}</td>
                                    <td>
                                        <span class="px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                                            item.status === 'optimal' ? 'bg-green-100 text-green-700' : 
                                            item.status === 'low' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                                        }">
                                            ${item.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button class="text-enterprise-400 hover:text-enterprise-accent"><i data-lucide="edit-3" class="w-4 h-4"></i></button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },

    renderQuoting() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div class="lg:col-span-2 space-y-6">
                    <div class="bg-white p-8 rounded-2xl border border-enterprise-200 shadow-sm">
                        <h3 class="font-bold text-xl mb-8">Quote Builder</h3>
                        <div class="space-y-6">
                            <div class="grid grid-cols-2 gap-4">
                                <div class="space-y-2">
                                    <label class="text-xs font-bold text-enterprise-400 uppercase">Customer</label>
                                    <select class="w-full p-3 bg-enterprise-50 border border-enterprise-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-enterprise-accent/20">
                                        <option>Select Customer...</option>
                                        ${MOCK_DATA.crm.map(l => `<option>${l.company}</option>`).join('')}
                                    </select>
                                </div>
                                <div class="space-y-2">
                                    <label class="text-xs font-bold text-enterprise-400 uppercase">Project Ref</label>
                                    <input type="text" placeholder="e.g. Q-9921" class="w-full p-3 bg-enterprise-50 border border-enterprise-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-enterprise-accent/20">
                                </div>
                            </div>
                            
                            <hr class="border-enterprise-100">
                            
                            <div class="space-y-4">
                                <div class="flex justify-between items-center">
                                    <h4 class="font-bold text-enterprise-700">Line Items</h4>
                                    <button class="text-enterprise-accent text-sm font-bold">+ Add Line</button>
                                </div>
                                <div class="space-y-3">
                                    <div class="flex items-center space-x-4 p-4 bg-enterprise-50 rounded-xl border border-enterprise-200">
                                        <div class="flex-1">
                                            <p class="text-sm font-bold">Custom Component Machining</p>
                                            <p class="text-xs text-enterprise-500">Precision milling and finishing</p>
                                        </div>
                                        <div class="w-20">
                                            <input type="number" value="10" class="w-full bg-white border border-enterprise-200 rounded p-1 text-center text-sm">
                                        </div>
                                        <div class="w-32 text-right">
                                            <p class="text-sm font-bold">$12,400.00</p>
                                        </div>
                                        <button class="text-enterprise-300 hover:text-red-500"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                                    </div>
                                    <div class="flex items-center space-x-4 p-4 bg-enterprise-50 rounded-xl border border-enterprise-200">
                                        <div class="flex-1">
                                            <p class="text-sm font-bold">Material Sourcing (Titanium)</p>
                                            <p class="text-xs text-enterprise-500">Certified Grade 5 plates</p>
                                        </div>
                                        <div class="w-20">
                                            <input type="number" value="2" class="w-full bg-white border border-enterprise-200 rounded p-1 text-center text-sm">
                                        </div>
                                        <div class="w-32 text-right">
                                            <p class="text-sm font-bold">$4,800.00</p>
                                        </div>
                                        <button class="text-enterprise-300 hover:text-red-500"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="space-y-6">
                    <div class="bg-enterprise-900 text-white p-8 rounded-2xl shadow-xl">
                        <h3 class="font-bold text-lg mb-6">Summary</h3>
                        <div class="space-y-4 text-sm">
                            <div class="flex justify-between">
                                <span class="text-enterprise-400">Subtotal</span>
                                <span>$17,200.00</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-enterprise-400">GST (10%)</span>
                                <span>$1,720.00</span>
                            </div>
                            <div class="h-px bg-white/10 my-4"></div>
                            <div class="flex justify-between text-xl font-bold">
                                <span>Total</span>
                                <span class="text-enterprise-accent">$18,920.00</span>
                            </div>
                        </div>
                        <button onclick="app.showToast('Quote Generated', 'PDF has been sent to client portal.')" class="w-full mt-8 py-4 bg-enterprise-accent hover:bg-blue-600 transition-all rounded-xl font-bold">
                            Generate & Send
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    renderWorkforce() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="space-y-8">
                <div class="bg-white p-6 rounded-2xl border border-enterprise-200 shadow-sm">
                    <div class="flex justify-between items-center mb-8">
                        <h3 class="font-bold text-lg">Team Capacity Planning</h3>
                        <div class="flex space-x-2">
                            <button class="p-2 border rounded-lg"><i data-lucide="chevron-left" class="w-4 h-4"></i></button>
                            <button class="px-4 py-2 border rounded-lg text-sm font-bold">May 2024</button>
                            <button class="p-2 border rounded-lg"><i data-lucide="chevron-right" class="w-4 h-4"></i></button>
                        </div>
                    </div>
                    
                    <div class="space-y-6">
                        ${MOCK_DATA.workforce.map(member => `
                            <div class="flex items-center space-x-6">
                                <div class="w-48">
                                    <p class="font-bold text-enterprise-800">${member.name}</p>
                                    <p class="text-xs text-enterprise-500">${member.role}</p>
                                </div>
                                <div class="flex-1 h-8 bg-enterprise-50 rounded-lg overflow-hidden flex relative">
                                    ${member.availability === 'busy' ? `
                                        <div class="absolute inset-y-0 left-[20%] w-[40%] bg-enterprise-accent/30 border-x border-enterprise-accent flex items-center justify-center">
                                            <span class="text-[10px] font-bold text-enterprise-accent">${member.currentJob}</span>
                                        </div>
                                    ` : member.availability === 'on-leave' ? `
                                        <div class="absolute inset-0 bg-red-50 flex items-center justify-center">
                                            <span class="text-[10px] font-bold text-red-400 uppercase tracking-widest">Out of Office</span>
                                        </div>
                                    ` : ''}
                                    <div class="flex-1 grid grid-cols-7 divide-x divide-enterprise-100 h-full">
                                        ${Array(7).fill(0).map(() => `<div></div>`).join('')}
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    },

    renderReports() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div class="bg-white p-6 rounded-2xl border border-enterprise-200 shadow-sm lg:col-span-2">
                    <h3 class="font-bold mb-6">Financial Overview (Annual)</h3>
                    <div class="h-80 flex items-end justify-between space-x-4 px-4">
                        ${[65, 45, 75, 55, 85, 40, 95, 70, 60, 80, 50, 90].map(h => `
                            <div class="group relative flex-1">
                                <div class="bg-enterprise-accent/10 group-hover:bg-enterprise-accent/20 transition-all rounded-t-lg w-full" style="height: ${h}%"></div>
                                <div class="absolute bottom-[-24px] left-1/2 -translate-x-1/2 text-[10px] text-enterprise-400 uppercase font-bold">M</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="bg-white p-6 rounded-2xl border border-enterprise-200 shadow-sm">
                    <h3 class="font-bold mb-6">Operations Mix</h3>
                    <div class="space-y-6">
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-medium">Manufacturing</span>
                            <span class="text-sm font-bold">42%</span>
                        </div>
                        <div class="w-full h-2 bg-enterprise-100 rounded-full">
                            <div class="w-[42%] h-full bg-enterprise-accent rounded-full"></div>
                        </div>
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-medium">Research & Dev</span>
                            <span class="text-sm font-bold">28%</span>
                        </div>
                        <div class="w-full h-2 bg-enterprise-100 rounded-full">
                            <div class="w-[28%] h-full bg-enterprise-600 rounded-full"></div>
                        </div>
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-medium">Sales & Mktg</span>
                            <span class="text-sm font-bold">30%</span>
                        </div>
                        <div class="w-full h-2 bg-enterprise-100 rounded-full">
                            <div class="w-[30%] h-full bg-enterprise-400 rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    renderSettings() {
        const container = document.getElementById('module-container');
        container.innerHTML = `
            <div class="max-w-4xl space-y-8">
                <div class="bg-white rounded-2xl border border-enterprise-200 shadow-sm">
                    <div class="p-8 space-y-8">
                        <div class="flex items-center space-x-4">
                            <div class="w-20 h-20 bg-enterprise-100 rounded-2xl flex items-center justify-center text-enterprise-400">
                                <i data-lucide="image" class="w-8 h-8"></i>
                            </div>
                            <div>
                                <h4 class="font-bold text-lg">Company Profile</h4>
                                <button class="text-sm text-enterprise-accent font-bold">Change Logo</button>
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-2 gap-6">
                            <div class="space-y-2">
                                <label class="text-xs font-bold text-enterprise-400 uppercase">Entity Name</label>
                                <input type="text" value="Odoo Implementation Specialists AU" class="w-full p-3 bg-enterprise-50 border border-enterprise-200 rounded-xl">
                            </div>
                            <div class="space-y-2">
                                <label class="text-xs font-bold text-enterprise-400 uppercase">ABN / Tax ID</label>
                                <input type="text" value="45 123 456 789" class="w-full p-3 bg-enterprise-50 border border-enterprise-200 rounded-xl">
                            </div>
                        </div>
                        
                        <div class="space-y-4">
                            <h4 class="font-bold text-enterprise-700">Integrations</h4>
                            <div class="flex items-center justify-between p-4 bg-enterprise-50 rounded-xl border border-enterprise-200">
                                <div class="flex items-center space-x-4">
                                    <div class="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-bold text-enterprise-900 border shadow-sm">X</div>
                                    <div>
                                        <p class="text-sm font-bold">Xero Accounting</p>
                                        <p class="text-xs text-enterprise-500">Last synced 2 hours ago</p>
                                    </div>
                                </div>
                                <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold uppercase">Connected</span>
                            </div>
                        </div>
                    </div>
                    <div class="p-8 bg-enterprise-50 border-t border-enterprise-200 flex justify-end">
                        <button onclick="app.showToast('Settings Saved', 'System configuration has been updated.')" class="px-6 py-2 bg-enterprise-accent text-white rounded-lg font-bold hover:bg-blue-600">Save Changes</button>
                    </div>
                </div>
            </div>
        `;
    },

    // --- UI UTILS ---

    showToast(title, message) {
        const toast = document.getElementById('toast');
        document.getElementById('toast-title').innerText = title;
        document.getElementById('toast-message').innerText = message;
        
        gsap.to(toast, { 
            y: 0, 
            opacity: 1, 
            duration: 0.5, 
            ease: "back.out(1.7)",
            onComplete: () => {
                setTimeout(() => {
                    gsap.to(toast, { y: 100, opacity: 0, duration: 0.5, ease: "power2.in" });
                }, 3000);
            }
        });
    },

    showLeadDetail(id) {
        const lead = MOCK_DATA.crm.find(l => l.id === id);
        if (!lead) return;
        
        const backdrop = document.getElementById('modal-backdrop');
        const content = document.getElementById('modal-content');
        
        content.innerHTML = `
            <div class="p-8">
                <div class="flex justify-between items-start mb-6">
                    <div>
                        <span class="text-xs font-bold text-enterprise-accent uppercase tracking-widest">${lead.industry}</span>
                        <h2 class="text-2xl font-bold text-enterprise-900">${lead.company}</h2>
                    </div>
                    <button onclick="app.closeModal()" class="p-2 hover:bg-enterprise-50 rounded-full"><i data-lucide="x" class="w-5 h-5"></i></button>
                </div>
                
                <div class="grid grid-cols-2 gap-8 mb-8">
                    <div>
                        <p class="text-xs font-bold text-enterprise-400 uppercase mb-1">Primary Contact</p>
                        <p class="font-medium">${lead.contact}</p>
                    </div>
                    <div>
                        <p class="text-xs font-bold text-enterprise-400 uppercase mb-1">Deal Value</p>
                        <p class="font-bold text-enterprise-accent text-lg">${lead.value}</p>
                    </div>
                </div>
                
                <div class="space-y-4">
                    <p class="text-xs font-bold text-enterprise-400 uppercase">Recent Activity</p>
                    <div class="space-y-3">
                        <div class="flex space-x-3">
                            <div class="w-2 h-2 bg-enterprise-accent rounded-full mt-1.5"></div>
                            <div>
                                <p class="text-sm font-bold">Proposal Sent</p>
                                <p class="text-xs text-enterprise-500">May 5, 2024 at 10:30 AM</p>
                            </div>
                        </div>
                        <div class="flex space-x-3">
                            <div class="w-2 h-2 bg-enterprise-200 rounded-full mt-1.5"></div>
                            <div>
                                <p class="text-sm">Discovery Meeting</p>
                                <p class="text-xs text-enterprise-500">May 1, 2024 at 2:00 PM</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="mt-8 flex space-x-4">
                    <button onclick="app.closeModal(); app.showToast('Updated', 'Lead status changed to Proposal.')" class="flex-1 py-3 bg-enterprise-accent text-white rounded-xl font-bold">Promote Stage</button>
                    <button class="flex-1 py-3 border border-enterprise-200 rounded-xl font-bold hover:bg-enterprise-50">Edit Detail</button>
                </div>
            </div>
        `;
        
        backdrop.classList.remove('hidden');
        gsap.to(backdrop, { opacity: 1, duration: 0.3 });
        gsap.to(content, { scale: 1, duration: 0.4, ease: "back.out(1.2)" });
        
        lucide.createIcons();
    },

    closeModal() {
        const backdrop = document.getElementById('modal-backdrop');
        const content = document.getElementById('modal-content');
        
        gsap.to(content, { scale: 0.95, duration: 0.2 });
        gsap.to(backdrop, { 
            opacity: 0, 
            duration: 0.3, 
            onComplete: () => {
                backdrop.classList.add('hidden');
            } 
        });
    }
};

// Start the app when window loads
window.addEventListener('load', () => app.init());
