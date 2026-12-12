// Theme: light / dark, remembered in this browser
(function () {
    const root = document.documentElement;
    const button = document.getElementById('theme-toggle');
    const key = 'apexmotors-theme';
    function apply(theme) {
        root.classList.toggle('dark', theme === 'dark');
        root.classList.toggle('light', theme === 'light');
        button.textContent = theme === 'dark' ? '☀️' : '🌙';
        button.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
        button.setAttribute('aria-label', button.title);
    }
    let saved = null;
    try { saved = localStorage.getItem(key); } catch (e) {}
    apply(saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
    button.addEventListener('click', () => {
        const next = root.classList.contains('dark') ? 'light' : 'dark';
        apply(next);
        try { localStorage.setItem(key, next); } catch (e) {}
    });
})();

// --- REALISTIC AUTOMOTIVE INVENTORY DATASET (10 VEHICLES) ---
let vehicles = [
    {
        id: 1,
        vin: "WP0AB2A98PS221094",
        year: 2024,
        make: "Porsche",
        model: "911 Carrera S",
        trim: "Sport Chrono PDK",
        condition: "Certified Pre-Owned",
        body: "Coupe",
        price: 134900,
        mileage: 8420,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "RWD",
        engine: "3.0L Twin-Turbo Flat-6",
        hp: "443 hp",
        accel: "3.5 sec",
        mpg: "9.4 L/100km",
        colors: "GT Silver Metallic / Black Leather",
        featuredRank: 10,
        images: [
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Sport Chrono Package", "PASM Sport Suspension", "BOSE Surround", "18-Way Adaptive Seats"],
        description: "Immaculate 1-owner 992 Carrera S finished in GT Silver Metallic. Equipped with Sport Exhaust, Sport Chrono Package, and full front-end PPF. Certified by Porsche master technicians."
    },
    {
        id: 2,
        vin: "JTMCY7AJ9P4118902",
        year: 2024,
        make: "Toyota",
        model: "Land Cruiser 300",
        trim: "GR Sport Twin-Turbo",
        condition: "Low Mileage",
        body: "SUV",
        price: 89500,
        mileage: 11200,
        fuel: "Diesel",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "3.3L V6 Twin-Turbo Diesel",
        hp: "304 hp / 700 Nm",
        accel: "6.9 sec",
        mpg: "8.9 L/100km",
        colors: "Precious White Pearl / Black-Crimson Leather",
        featuredRank: 9,
        images: [
            "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Front & Rear Diff Locks", "E-KDSS Suspension", "360° Multi-Terrain Monitor", "Cool Box"],
        description: "Flagship off-road capability paired with executive refinement. Features Electronic Kinetic Dynamic Suspension, triple locking differentials, JBL 14-speaker audio, and full dealership service stamps."
    },
    {
        id: 3,
        vin: "WBS33AY04PFL88310",
        year: 2023,
        make: "BMW",
        model: "M3 Competition",
        trim: "xDrive Carbon Pack",
        condition: "Certified Pre-Owned",
        body: "Sedan",
        price: 82400,
        mileage: 16800,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "3.0L M TwinPower Inline-6",
        hp: "503 hp",
        accel: "3.4 sec",
        mpg: "10.2 L/100km",
        colors: "Isle of Man Green / Kyalami Orange",
        featuredRank: 8,
        images: [
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["M Carbon Bucket Seats", "M xDrive AWD", "Harman Kardon", "Carbon Fiber Roof"],
        description: "Blistering all-weather performance sedan with switchable 4WD/2WD M xDrive, M Carbon exterior package, laser headlights, and fresh Michelin Pilot Sport 4S tires."
    },
    {
        id: 4,
        vin: "W1KZF8DB2PA094412",
        year: 2024,
        make: "Mercedes-Benz",
        model: "E 350e AMG Line",
        trim: "Plug-In Hybrid Executive",
        condition: "Certified Pre-Owned",
        body: "Electric / Hybrid",
        price: 64900,
        mileage: 14500,
        fuel: "Hybrid",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "2.0L Turbo + 95kW Electric Motor",
        hp: "313 hp",
        accel: "6.4 sec",
        mpg: "2.1 L/100km eq.",
        colors: "Obsidian Black / Macchiato Beige",
        featuredRank: 7,
        images: [
            "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["100 km Pure EV Range", "Burmester 4D Sound", "AIRMATIC Air Suspension", "Panoramic Roof"],
        description: "Effortless plug-in hybrid luxury offering up to 100 km of silent all-electric commuting plus long-distance grand touring comfort with MBUX Superscreen and Driver Assistance Plus."
    },
    {
        id: 5,
        vin: "1FTFW1RG6PFA40219",
        year: 2024,
        make: "Ford",
        model: "F-150 Raptor",
        trim: "37 Performance Package",
        condition: "Low Mileage",
        body: "Pickup Truck",
        price: 86800,
        mileage: 9800,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "3.5L High-Output EcoBoost V6",
        hp: "450 hp",
        accel: "5.2 sec",
        mpg: "14.7 L/100km",
        colors: "Avalanche Grey / Recaro Blue-Black",
        featuredRank: 6,
        images: [
            "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["FOX Live Valve Shocks", "37-Inch BFGoodrich KO2", "Pro Power Onboard 2kW", "Torsen Front Diff"],
        description: "Factory 37 Performance Package Raptor equipped with FOX Dual-Live Valve internal bypass dampers, beadlock-capable forged wheels, and heated/ventilated Recaro sport seats."
    },
    {
        id: 6,
        vin: "WA1E2AFY8P2077145",
        year: 2025,
        make: "Audi",
        model: "e-tron GT quattro",
        trim: "Prestige Performance EV",
        condition: "Electric",
        body: "Electric / Hybrid",
        price: 94500,
        mileage: 3200,
        fuel: "Electric",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "Dual Synchronous Motors (800V)",
        hp: "522 hp (Overboost)",
        accel: "3.9 sec",
        mpg: "410 km Range",
        colors: "Daytona Gray Pearl / Arras Red",
        featuredRank: 5,
        images: [
            "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["270 kW DC Fast Charge", "All-Wheel Steering", "Matrix LED Laser Lights", "Bang & Olufsen 3D"],
        description: "Sculpted 800-volt electric grand tourer capable of charging 5% to 80% in 22 minutes. Includes rear-axle steering, adaptive three-chamber air suspension, and carbon matte inlays."
    },
    {
        id: 7,
        vin: "SALGS2SE9PA489201",
        year: 2023,
        make: "Land Rover",
        model: "Defender 110 V8",
        trim: "Carpathian Edition",
        condition: "Certified Pre-Owned",
        body: "SUV",
        price: 98900,
        mileage: 22400,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "5.0L Supercharged V8",
        hp: "518 hp",
        accel: "5.1 sec",
        mpg: "13.8 L/100km",
        colors: "Carpathian Grey Satin / Ebony Dinamica",
        featuredRank: 4,
        images: [
            "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Factory Satin Protective Film", "Electronic Air Suspension", "Meridian Surround", "Terrain Response 2"],
        description: "Rare Carpathian Edition supercharged V8 Defender featuring factory satin protective wrap, quad exhaust outlets, 22-inch gloss black alloys, and heated/cooled Windsor leather seats."
    },
    {
        id: 8,
        vin: "JF1VBAC62P9810455",
        year: 2023,
        make: "Subaru",
        model: "WRX tS Performance",
        trim: "6-Speed Manual Symmetrical AWD",
        condition: "Low Mileage",
        body: "Sedan",
        price: 36900,
        mileage: 19100,
        fuel: "Petrol",
        transmission: "Manual",
        drivetrain: "AWD/4WD",
        engine: "2.4L Turbocharged Boxer-4",
        hp: "271 hp",
        accel: "5.5 sec",
        mpg: "9.8 L/100km",
        colors: "WR Blue Pearl / Ultrasuede Recaro",
        featuredRank: 3,
        images: [
            "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["6-Speed Close-Ratio Manual", "Brembo 6-Piston Brakes", "STI-Tuned Dampers", "Symmetrical AWD"],
        description: "Enthusiast-spec 6-speed manual WRX equipped with Brembo gold calipers, STI-tuned adaptive dampers, short-throw shifter, and unmolested factory powertrain."
    },
    {
        id: 9,
        vin: "JTDKN3DP4P3091288",
        year: 2025,
        make: "Toyota",
        model: "GR Corolla Circuit",
        trim: "1.6L Turbo 300HP Manual",
        condition: "New",
        body: "Hatchback",
        price: 45800,
        mileage: 450,
        fuel: "Petrol",
        transmission: "Manual",
        drivetrain: "AWD/4WD",
        engine: "1.6L G16E-GTS Turbo 3-Cyl",
        hp: "300 hp",
        accel: "4.9 sec",
        mpg: "8.7 L/100km",
        colors: "Supersonic Red / Brin Naub Suede",
        featuredRank: 2,
        images: [
            "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["GR-FOUR Adjustable AWD", "Front & Rear Torsen LSDs", "Forged Carbon Roof", "Triple Exhaust"],
        description: "Delivery-mileage GR Corolla Circuit Edition built at the Motomachi GR Factory. Features front and rear Torsen limited-slip differentials, forged carbon roof, and selectable torque split."
    },
    {
        id: 10,
        vin: "WBA53BH09PCJ77214",
        year: 2022,
        make: "BMW",
        model: "X5 xDrive40i M Sport",
        trim: "Executive & Driver Assist Pro",
        condition: "Certified Pre-Owned",
        body: "SUV",
        price: 54900,
        mileage: 38600,
        fuel: "Hybrid",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "3.0L B58 Mild-Hybrid Inline-6",
        hp: "335 hp",
        accel: "5.3 sec",
        mpg: "9.1 L/100km",
        colors: "Phytonic Blue / Cognac Vernasca",
        featuredRank: 1,
        images: [
            "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["M Sport Brakes & Aero", "Sky Lounge LED Roof", "Head-Up Display", "Tow Hitch Package"],
        description: "Powered by BMW's acclaimed B58 mild-hybrid inline-six. Finished in Phytonic Blue over Cognac Vernasca leather with M Sport package, gesture control, and full BMW service history."
    }
];

// --- APPLICATION STATE ---
let savedIds = new Set([1, 3]);
let compareIds = new Set([1, 3]);
let activeSpecPills = new Set();
let currentNav = 'browse'; // 'browse' | 'saved' | 'financing'
let currentViewMode = 'grid'; // 'grid' | 'compare'
let activeModalVehicleId = null;
let selectedLoanTerm = 60;

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    updateSavedBadge();
    updateCompareBadge();
    applyFilters();
});

// --- SIDEBAR & NAVIGATION ---
function toggleSidebar(open) {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (open) {
        sidebar.classList.remove('-translate-x-full');
        backdrop.classList.remove('hidden');
    } else {
        sidebar.classList.add('-translate-x-full');
        backdrop.classList.add('hidden');
    }
}

function switchNav(nav) {
    currentNav = nav;
    toggleSidebar(false);

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('bg-carbon-800', 'text-white', 'shadow-xs');
        btn.classList.add('text-carbon-300', 'hover:bg-carbon-900', 'hover:text-white');
    });
    const activeBtn = document.getElementById(`nav-${nav}`);
    if (activeBtn) {
        activeBtn.classList.add('bg-carbon-800', 'text-white', 'shadow-xs');
        activeBtn.classList.remove('text-carbon-300', 'hover:bg-carbon-900');
    }

    const inventoryView = document.getElementById('view-inventory');
    const financingView = document.getElementById('view-financing');

    if (nav === 'financing') {
        inventoryView.classList.add('hidden');
        financingView.classList.remove('hidden');
    } else {
        financingView.classList.add('hidden');
        inventoryView.classList.remove('hidden');

        if (nav === 'saved') {
            document.getElementById('page-heading').textContent = 'Saved Garage & Watchlist';
            document.getElementById('page-subheading').textContent = 'Vehicles you have bookmarked for test drives, Carfax review, or side-by-side comparison.';
        } else {
            document.getElementById('page-heading').textContent = 'Certified & Performance Inventory';
            document.getElementById('page-subheading').textContent = '160-point inspected vehicles with verified service history, transparent pricing, and instant financing.';
        }
        applyFilters();
    }
}

function setViewMode(mode) {
    currentViewMode = mode;
    const gridBtn = document.getElementById('btn-view-grid');
    const compareBtn = document.getElementById('btn-view-compare');
    const layout = document.getElementById('inventory-layout');
    const grid = document.getElementById('vehicle-grid');
    const comparePanel = document.getElementById('compare-split-panel');

    if (mode === 'compare') {
        compareBtn.classList.add('bg-white', 'text-carbon-950', 'shadow-xs');
        compareBtn.classList.remove('text-carbon-600');
        gridBtn.classList.remove('bg-white', 'text-carbon-950', 'shadow-xs');
        gridBtn.classList.add('text-carbon-600');

        layout.classList.remove('grid-cols-1');
        layout.classList.add('grid-cols-1', 'lg:grid-cols-12');
        grid.classList.remove('md:grid-cols-2', 'xl:grid-cols-3');
        grid.classList.add('lg:col-span-6', 'md:grid-cols-2');
        comparePanel.classList.remove('hidden');
        comparePanel.classList.add('lg:col-span-6');
        renderComparePanel();
    } else {
        gridBtn.classList.add('bg-white', 'text-carbon-950', 'shadow-xs');
        gridBtn.classList.remove('text-carbon-600');
        compareBtn.classList.remove('bg-white', 'text-carbon-950', 'shadow-xs');
        compareBtn.classList.add('text-carbon-600');

        layout.classList.remove('lg:grid-cols-12');
        layout.classList.add('grid-cols-1');
        grid.classList.remove('lg:col-span-6');
        grid.classList.add('md:grid-cols-2', 'xl:grid-cols-3');
        comparePanel.classList.add('hidden');
        comparePanel.classList.remove('lg:col-span-6');
    }
}

// --- FILTER CONTROLS & SYNC ---
function syncPriceSlider(val) {
    const num = parseInt(val, 10);
    const display = document.getElementById('price-slider-display');
    const maxInput = document.getElementById('filter-max-price');
    if (num >= 160000) {
        display.textContent = 'Any Price';
        maxInput.value = '';
    } else {
        display.textContent = `Up to ${formatCurrency(num)}`;
        maxInput.value = localAmount(num);
    }
    applyFilters();
}

function syncMaxPriceInput(val) {
    const num = Math.round(parseFloat(val) / activeRate());
    const slider = document.getElementById('filter-price-slider');
    const display = document.getElementById('price-slider-display');
    if (!num || num >= 160000) {
        slider.value = 160000;
        display.textContent = 'Any Price';
    } else {
        slider.value = Math.max(20000, num);
        display.textContent = `Up to ${formatCurrency(num)}`;
    }
    applyFilters();
}

function updateMileageLabel(val) {
    const num = parseInt(val, 10);
    document.getElementById('mileage-display').textContent = num >= 150000 ? 'Up to 150,000 km' : `Under ${num.toLocaleString()} km`;
}

function toggleSpecPill(btn, spec) {
    if (activeSpecPills.has(spec)) {
        activeSpecPills.delete(spec);
        btn.classList.remove('bg-crimson-600', 'text-white', 'border-crimson-500', 'font-semibold');
        btn.classList.add('bg-carbon-900', 'text-carbon-300', 'border-carbon-700');
    } else {
        activeSpecPills.add(spec);
        btn.classList.add('bg-crimson-600', 'text-white', 'border-crimson-500', 'font-semibold');
        btn.classList.remove('bg-carbon-900', 'text-carbon-300', 'border-carbon-700');
    }
    applyFilters();
}

function resetFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('filter-make').value = 'all';
    document.getElementById('filter-price-slider').value = 160000;
    document.getElementById('price-slider-display').textContent = 'Any Price';
    document.getElementById('filter-min-price').value = '';
    document.getElementById('filter-max-price').value = '';
    document.getElementById('filter-mileage').value = 150000;
    updateMileageLabel(150000);
    document.getElementById('filter-min-year').value = '2018';
    document.getElementById('filter-max-year').value = '2026';
    document.querySelectorAll('.body-type-cb').forEach(cb => cb.checked = true);
    activeSpecPills.clear();
    document.querySelectorAll('.spec-pill').forEach(btn => {
        btn.classList.remove('bg-crimson-600', 'text-white', 'border-crimson-500', 'font-semibold');
        btn.classList.add('bg-carbon-900', 'text-carbon-300', 'border-carbon-700');
    });
    applyFilters();
    showToast('All showroom filters cleared');
}

// --- FILTERING & SORTING ENGINE ---
function applyFilters() {
    const query = document.getElementById('search-input').value.trim().toLowerCase();
    const make = document.getElementById('filter-make').value;
    const minPrice = usdFromInput('filter-min-price') || 0;
    const maxPrice = usdFromInput('filter-max-price') || Infinity;
    const maxMileage = parseInt(document.getElementById('filter-mileage').value, 10) || 150000;
    const minYear = parseInt(document.getElementById('filter-min-year').value, 10) || 2018;
    const maxYear = parseInt(document.getElementById('filter-max-year').value, 10) || 2026;
    const sortBy = document.getElementById('sort-select').value;

    const checkedBodies = Array.from(document.querySelectorAll('.body-type-cb:checked')).map(cb => cb.value);

    let filtered = vehicles.filter(v => {
        if (currentNav === 'saved' && !savedIds.has(v.id)) return false;
        if (make !== 'all' && v.make !== make) return false;
        if (v.price < minPrice || v.price > maxPrice) return false;
        if (v.mileage > maxMileage) return false;
        if (v.year < minYear || v.year > maxYear) return false;
        if (!checkedBodies.includes(v.body)) return false;

        // Check active powertrain/drivetrain pills
        for (let pill of activeSpecPills) {
            const vehicleTags = [v.fuel, v.transmission, v.drivetrain];
            if (!vehicleTags.includes(pill)) return false;
        }

        // Search query match
        if (query) {
            const haystack = `${v.year} ${v.make} ${v.model} ${v.trim} ${v.body} ${v.fuel} ${v.engine} ${v.colors} ${v.description}`.toLowerCase();
            if (!haystack.includes(query)) return false;
        }

        return true;
    });

    // Sort results
    filtered.sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'mileage-asc') return a.mileage - b.mileage;
        if (sortBy === 'year-desc') return b.year - a.year || b.featuredRank - a.featuredRank;
        return b.featuredRank - a.featuredRank;
    });

    renderActiveFilterChips(make, minPrice, maxPrice, maxMileage, minYear, maxYear);
    renderVehicles(filtered);
    updateSummaryStats(filtered);
}

function renderActiveFilterChips(make, minPrice, maxPrice, maxMileage, minYear, maxYear) {
    const container = document.getElementById('active-filter-chips');
    const chips = [];

    if (make !== 'all') chips.push(`Make: ${make}`);
    if (minPrice > 0) chips.push(`Min: ${formatCurrency(minPrice)}`);
    if (maxPrice < Infinity) chips.push(`Max: ${formatCurrency(maxPrice)}`);
    if (maxMileage < 150000) chips.push(`≤ ${maxMileage.toLocaleString()} km`);
    if (minYear > 2018 || maxYear < 2026) chips.push(`Years: ${minYear}–${maxYear}`);
    activeSpecPills.forEach(p => chips.push(p));

    if (chips.length === 0) {
        container.innerHTML = '';
        return;
    }

    container.innerHTML = chips.map(label => `
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-carbon-200/80 text-carbon-800 text-xs font-semibold">
            <span>${label}</span>
        </span>
    `).join('') + `
        <button onclick="resetFilters()" class="text-xs text-crimson-600 hover:text-crimson-700 font-semibold underline ml-1">Clear all</button>
    `;
}

// --- RENDER VEHICLE CARDS & COMPARE PANEL ---
function formatCurrency(num) {
    return '$' + Math.round(num).toLocaleString('en-US');
}

function estimateMonthly(price) {
    // Standard 20% down, 4.99% APR, 60 months
    const p = price * 0.80;
    const r = 0.0499 / 12;
    const n = 60;
    return Math.round(p * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
}

function getConditionBadgeStyle(cond) {
    if (cond === 'Electric') return 'bg-cobalt-600 text-white';
    if (cond === 'New') return 'bg-emerald-600 text-white';
    if (cond === 'Low Mileage') return 'bg-amber-500 text-carbon-950';
    return 'bg-crimson-600 text-white';
}

function renderVehicles(list) {
    const grid = document.getElementById('vehicle-grid');
    const emptyState = document.getElementById('empty-state');
    document.getElementById('nav-total-badge').textContent = vehicles.length;

    if (list.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');
    grid.innerHTML = list.map(v => {
        const isSaved = savedIds.has(v.id);
        const isCompared = compareIds.has(v.id);
        const estMo = estimateMonthly(v.price);

        return `
            <article class="group bg-white rounded-2xl border border-carbon-200 overflow-hidden shadow-2xs hover:shadow-xl hover:border-carbon-400 transition-all duration-300 flex flex-col">
                <!-- Vehicle Image Header -->
                <div class="relative h-52 overflow-hidden bg-carbon-900 cursor-pointer" onclick="openDetailModal(${v.id})">
                    <img src="${v.images[0]}" alt="${v.year} ${v.make} ${v.model}" loading="lazy" onerror="this.src='https://placehold.co/800x500/0f172a/ffffff?text=${v.year}+${v.make}+${v.model}'" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    <div class="absolute inset-0 bg-gradient-to-t from-carbon-950/80 via-transparent to-carbon-950/20"></div>
                    
                    <!-- Top Left Condition Badge -->
                    <div class="absolute top-3.5 left-3.5 flex items-center gap-1.5">
                        <span class="px-2.5 py-1 rounded-full ${getConditionBadgeStyle(v.condition)} font-display font-bold text-[11px] shadow-md">
                            ${v.condition}
                        </span>
                        <span class="px-2.5 py-1 rounded-full bg-carbon-950/80 backdrop-blur-xs text-carbon-100 font-medium text-[11px] border border-white/15">
                            ${v.body}
                        </span>
                    </div>

                    <!-- Top Right Favorite Heart Button -->
                    <button onclick="event.stopPropagation(); toggleSave(${v.id})" aria-label="Save vehicle" class="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 hover:bg-white flex items-center justify-center shadow-md transition-transform active:scale-90">
                        <i data-lucide="heart" class="w-4 h-4 ${isSaved ? 'fill-crimson-600 text-crimson-600' : 'text-carbon-800'}"></i>
                    </button>

                    <!-- Bottom Overlay Price & Monthly Estimate -->
                    <div class="absolute bottom-3 left-3.5 right-3.5 flex items-baseline justify-between text-white">
                        <span class="font-display font-extrabold text-2xl tracking-tight drop-shadow-xs">${formatCurrency(v.price)}</span>
                        <span class="text-xs font-semibold bg-carbon-950/75 backdrop-blur-xs px-2.5 py-0.5 rounded-md text-cobalt-400 border border-white/10">
                            Est. ${formatCurrency(estMo)}/mo
                        </span>
                    </div>
                </div>

                <!-- Card Body -->
                <div class="p-5 flex-1 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between text-xs text-carbon-500 mb-0.5">
                            <span class="font-bold text-crimson-600 uppercase tracking-wider">${v.year} • ${v.make}</span>
                            <span class="font-mono text-[11px] text-carbon-400">${v.hp}</span>
                        </div>
                        <h3 onclick="openDetailModal(${v.id})" class="font-display font-extrabold text-lg text-carbon-950 group-hover:text-crimson-600 transition-colors cursor-pointer line-clamp-1">
                            ${v.model} <span class="font-medium text-carbon-500 text-sm">${v.trim}</span>
                        </h3>

                        <!-- Key Specs 4-Pill Strip -->
                        <div class="grid grid-cols-2 gap-2 mt-3.5 bg-carbon-50 p-2.5 rounded-xl border border-carbon-200/80 text-xs text-carbon-700">
                            <div class="flex items-center gap-1.5">
                                <i data-lucide="gauge" class="w-3.5 h-3.5 text-carbon-400 shrink-0"></i>
                                <span class="font-medium truncate">${v.mileage.toLocaleString()} km</span>
                            </div>
                            <div class="flex items-center gap-1.5">
                                <i data-lucide="cog" class="w-3.5 h-3.5 text-carbon-400 shrink-0"></i>
                                <span class="font-medium truncate">${v.transmission}</span>
                            </div>
                            <div class="flex items-center gap-1.5">
                                <i data-lucide="fuel" class="w-3.5 h-3.5 text-carbon-400 shrink-0"></i>
                                <span class="font-medium truncate">${v.fuel}</span>
                            </div>
                            <div class="flex items-center gap-1.5">
                                <i data-lucide="compass" class="w-3.5 h-3.5 text-carbon-400 shrink-0"></i>
                                <span class="font-medium truncate">${v.drivetrain}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Card Footer: Compare Checkbox & Inspect CTA -->
                    <div class="mt-4 pt-3.5 border-t border-carbon-200 flex items-center justify-between">
                        <label class="inline-flex items-center gap-2 text-xs font-medium text-carbon-600 hover:text-carbon-950 cursor-pointer select-none">
                            <input type="checkbox" ${isCompared ? 'checked' : ''} onchange="toggleCompare(${v.id})" class="rounded border-carbon-300 text-cobalt-600 focus:ring-cobalt-500 cursor-pointer">
                            <span>Compare</span>
                        </label>

                        <button onclick="openDetailModal(${v.id})" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-carbon-900 hover:bg-crimson-600 text-white text-xs font-semibold transition-colors shadow-2xs">
                            <span>Inspect Vehicle</span>
                            <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join('');

    lucide.createIcons();
}

function updateSummaryStats(list) {
    document.getElementById('results-count-pill').textContent = `${list.length} Vehicle${list.length === 1 ? '' : 's'}`;
    const avgPrice = list.length ? list.reduce((sum, v) => sum + v.price, 0) / list.length : 0;
    const avgMileage = list.length ? list.reduce((sum, v) => sum + v.mileage, 0) / list.length : 0;

    document.getElementById('stat-avg-price').textContent = formatCurrency(avgPrice);
    document.getElementById('stat-avg-mileage').textContent = `${Math.round(avgMileage).toLocaleString()} km`;
}

// --- COMPARE SPLIT VIEW LOGIC ---
function toggleCompare(id) {
    if (compareIds.has(id)) {
        compareIds.delete(id);
    } else {
        if (compareIds.size >= 3) {
            showToast('Maximum 3 vehicles can be compared side-by-side');
            applyFilters();
            return;
        }
        compareIds.add(id);
        showToast('Added vehicle to Showroom Comparison');
    }
    updateCompareBadge();
    if (currentViewMode === 'compare') {
        renderComparePanel();
    }
}

function clearCompare() {
    compareIds.clear();
    updateCompareBadge();
    applyFilters();
    renderComparePanel();
}

function updateCompareBadge() {
    document.getElementById('compare-count-pill').textContent = compareIds.size;
}

function renderComparePanel() {
    const container = document.getElementById('compare-content');
    const selected = vehicles.filter(v => compareIds.has(v.id));

    if (selected.length === 0) {
        container.innerHTML = `
            <div class="py-12 text-center text-carbon-400">
                <i data-lucide="columns-3" class="w-8 h-8 mx-auto mb-2 text-carbon-600"></i>
                <p class="text-sm font-medium text-white">No vehicles selected for comparison</p>
                <p class="text-xs mt-1">Check "Compare" on up to 3 vehicle cards to inspect specs side-by-side.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    const rows = [
        { label: 'Asking Price', fn: v => `<span class="font-bold text-white">${formatCurrency(v.price)}</span>` },
        { label: 'Est. Monthly', fn: v => `<span class="text-cobalt-400 font-semibold">${formatCurrency(estimateMonthly(v.price))}/mo</span>` },
        { label: 'Odometer', fn: v => `${v.mileage.toLocaleString()} km` },
        { label: 'Engine / Motor', fn: v => v.engine },
        { label: 'Horsepower', fn: v => `<span class="text-crimson-400 font-semibold">${v.hp}</span>` },
        { label: '0–100 km/h', fn: v => v.accel },
        { label: 'Transmission', fn: v => v.transmission },
        { label: 'Drivetrain', fn: v => v.drivetrain },
        { label: 'Fuel / Range', fn: v => `${v.fuel} (${v.mpg})` }
    ];

    container.innerHTML = `
        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
                <thead>
                    <tr class="border-b border-carbon-800">
                        <th class="py-2 pr-2 text-carbon-400 font-medium w-28">Spec</th>
                        ${selected.map(v => `
                            <th class="py-2 px-2 min-w-[140px]">
                                <div class="relative rounded-xl overflow-hidden h-20 mb-2 bg-carbon-900">
                                    <img src="${v.images[0]}" class="w-full h-full object-cover" onerror="this.src='https://placehold.co/300x150/1e293b/ffffff?text=${v.make}'">
                                    <button onclick="toggleCompare(${v.id}); applyFilters();" class="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-crimson-600">×</button>
                                </div>
                                <span class="text-[10px] text-crimson-400 font-bold block">${v.year} ${v.make}</span>
                                <span class="font-display font-bold text-sm text-white block truncate">${v.model}</span>
                            </th>
                        `).join('')}
                    </tr>
                </thead>
                <tbody class="divide-y divide-carbon-800/70">
                    ${rows.map(r => `
                        <tr>
                            <td class="py-2.5 pr-2 text-carbon-400 font-medium">${r.label}</td>
                            ${selected.map(v => `<td class="py-2.5 px-2 text-carbon-200">${r.fn(v)}</td>`).join('')}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
    lucide.createIcons();
}

// --- SAVE / FAVORITE LOGIC ---
function toggleSave(id) {
    const v = vehicles.find(item => item.id === id);
    if (!v) return;

    if (savedIds.has(id)) {
        savedIds.delete(id);
        showToast(`Removed ${v.year} ${v.make} ${v.model} from Saved Garage`);
    } else {
        savedIds.add(id);
        showToast(`Saved ${v.year} ${v.make} ${v.model} to your garage`);
    }

    updateSavedBadge();
    applyFilters();

    if (activeModalVehicleId === id) {
        updateModalSaveButton(id);
    }
}

function updateSavedBadge() {
    document.getElementById('nav-saved-badge').textContent = savedIds.size;
}

function toggleSaveCurrentModal() {
    if (activeModalVehicleId !== null) {
        toggleSave(activeModalVehicleId);
    }
}

function updateModalSaveButton(id) {
    const btn = document.getElementById('modal-save-btn');
    const isSaved = savedIds.has(id);
    btn.innerHTML = `<i data-lucide="heart" class="w-5 h-5 ${isSaved ? 'fill-crimson-600 text-crimson-600' : 'text-carbon-900'}"></i>`;
    lucide.createIcons();
}

// --- VEHICLE DETAIL MODAL & AUTO LOAN CALCULATOR ---
function openDetailModal(id) {
    const v = vehicles.find(item => item.id === id);
    if (!v) return;
    activeModalVehicleId = id;

    document.getElementById('modal-img').src = v.images[0];
    
    // Gallery Thumbnails
    const thumbsContainer = document.getElementById('modal-gallery-thumbs');
    if (v.images && v.images.length > 1) {
        thumbsContainer.classList.remove('hidden');
        thumbsContainer.innerHTML = v.images.map((imgUrl, idx) => `
            <button type="button" onclick="switchModalImage('${imgUrl}')" class="w-12 h-9 rounded-lg overflow-hidden border-2 ${idx === 0 ? 'border-crimson-500' : 'border-transparent'} hover:border-white transition-all">
                <img src="${imgUrl}" class="w-full h-full object-cover" onerror="this.src='https://placehold.co/150x100/1e293b/ffffff?text=View'">
            </button>
        `).join('');
    } else {
        thumbsContainer.classList.add('hidden');
    }

    const condBadge = document.getElementById('modal-condition-badge');
    condBadge.textContent = v.condition;
    condBadge.className = `px-3 py-1 rounded-full font-bold text-xs shadow-sm ${getConditionBadgeStyle(v.condition)}`;

    document.getElementById('modal-body-badge').textContent = v.body;
    document.getElementById('modal-vin').textContent = `VIN: ${v.vin}`;
    document.getElementById('modal-title').textContent = `${v.year} ${v.make} ${v.model} ${v.trim}`;
    document.getElementById('modal-colors').textContent = v.colors;
    document.getElementById('modal-price').textContent = formatCurrency(v.price);

    document.getElementById('modal-spec-engine').textContent = v.engine;
    document.getElementById('modal-spec-hp').textContent = v.hp;
    document.getElementById('modal-spec-accel').textContent = v.accel;
    document.getElementById('modal-spec-mileage').textContent = `${v.mileage.toLocaleString()} km`;
    document.getElementById('modal-spec-trans').textContent = `${v.transmission} • ${v.drivetrain}`;
    document.getElementById('modal-spec-mpg').textContent = v.mpg;
    document.getElementById('modal-desc').textContent = v.description;

    document.getElementById('modal-features').innerHTML = v.features.map(f => `
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-carbon-100 text-carbon-900 border border-carbon-200 text-xs font-semibold">
            <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-crimson-600"></i>
            ${f}
        </span>
    `).join('');

    // Reset trade-in input for clean estimate
    document.getElementById('calc-tradein').value = 0;
    updateModalSaveButton(id);
    recalculateAutoLoan();

    document.getElementById('detail-modal').classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    lucide.createIcons();
}

function switchModalImage(url) {
    document.getElementById('modal-img').src = url;
}

function closeDetailModal() {
    document.getElementById('detail-modal').classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    activeModalVehicleId = null;
}

function setLoanTerm(months, btn) {
    selectedLoanTerm = months;
    document.querySelectorAll('.term-btn').forEach(b => {
        b.classList.remove('bg-cobalt-600', 'border-cobalt-500', 'text-white');
        b.classList.add('bg-carbon-900', 'border-carbon-700', 'text-carbon-300');
    });
    btn.classList.add('bg-cobalt-600', 'border-cobalt-500', 'text-white');
    btn.classList.remove('bg-carbon-900', 'border-carbon-700', 'text-carbon-300');
    recalculateAutoLoan();
}

function recalculateAutoLoan() {
    const v = vehicles.find(item => item.id === activeModalVehicleId);
    if (!v) return;

    const downPct = parseFloat(document.getElementById('calc-down').value) || 0;
    const tradeIn = usdFromInput('calc-tradein') || 0;
    const apr = parseFloat(document.getElementById('calc-rate').value) || 4.99;
    const months = selectedLoanTerm;

    const downDollars = v.price * (downPct / 100);
    document.getElementById('calc-down-label').textContent = `${downPct}% (${formatCurrency(downDollars)})`;
    document.getElementById('calc-rate-label').textContent = `${apr.toFixed(2)}%`;
    document.getElementById('calc-term-label').textContent = `${months} Months`;

    const docFee = 495;
    const principal = Math.max(0, v.price + docFee - downDollars - tradeIn);
    const monthlyRate = (apr / 100) / 12;

    let monthly = 0;
    if (principal > 0) {
        monthly = principal * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    }

    document.getElementById('calc-principal-output').textContent = formatCurrency(principal);
    document.getElementById('calc-monthly-output').textContent = `${formatCurrency(monthly)}/mo`;
    document.getElementById('modal-est-mo').textContent = `Est. ${formatCurrency(monthly)}/mo`;
}

function handleTestDriveSubmit(e) {
    e.preventDefault();
    closeDetailModal();
    e.target.reset();
    showToast('Test drive & Carfax packet confirmed with Elena Rostova!');
}

// --- SELL / TRADE-IN YOUR CAR MODAL ---
function openSellModal() {
    toggleSidebar(false);
    document.getElementById('sell-modal').classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
}

function closeSellModal() {
    document.getElementById('sell-modal').classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
}

function handleNewVehicleSubmit(e) {
    e.preventDefault();
    const year = parseInt(document.getElementById('sell-year').value, 10);
    const make = document.getElementById('sell-make').value;
    const model = document.getElementById('sell-model').value.trim();
    const mileage = parseInt(document.getElementById('sell-mileage').value, 10);
    const price = usdFromInput('sell-price');
    const body = document.getElementById('sell-body').value;
    const fuel = document.getElementById('sell-fuel').value;
    const trans = document.getElementById('sell-trans').value;
    const drive = document.getElementById('sell-drive').value;
    const desc = document.getElementById('sell-desc').value.trim();

    const newCar = {
        id: Date.now(),
        vin: `APX${year}${Math.floor(1000000 + Math.random() * 8999999)}`,
        year,
        make,
        model,
        trim: "Private / Trade-In",
        condition: mileage < 15000 ? "Low Mileage" : "Certified Pre-Owned",
        body,
        price,
        mileage,
        fuel,
        transmission: trans,
        drivetrain: drive,
        engine: fuel === 'Electric' ? 'Dual Electric Motors' : 'Turbocharged Powertrain',
        hp: "320+ hp",
        accel: "5.4 sec",
        mpg: fuel === 'Electric' ? '420 km Range' : '8.8 L/100km',
        colors: "Metallic Finish / Sport Interior",
        featuredRank: vehicles.length + 10,
        images: [
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Verified Title", "160-Point Inspected", "Service Records"],
        description: desc
    };

    vehicles.unshift(newCar);
    closeSellModal();
    e.target.reset();
    switchNav('browse');
    showToast(`Published ${year} ${make} ${model} to the live showroom!`);
}

// --- CONTACT ADVISOR MODAL ---
function openContactModal() {
    toggleSidebar(false);
    document.getElementById('contact-modal').classList.remove('hidden');
}

function closeContactModal() {
    document.getElementById('contact-modal').classList.add('hidden');
}

function handleContactSubmit(e) {
    e.preventDefault();
    closeContactModal();
    e.target.reset();
    showToast('Inquiry received! A showroom advisor will contact you shortly.');
}

// --- TOAST NOTIFICATION SYSTEM ---
function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'pointer-events-auto flex items-center gap-2.5 bg-carbon-950 text-white px-4 py-3 rounded-xl shadow-xl border border-carbon-700 text-xs sm:text-sm font-medium transition-all duration-300';
    toast.innerHTML = `
        <i data-lucide="check-circle" class="w-4 h-4 text-crimson-500 shrink-0"></i>
        <span>${message}</span>
    `;
    container.appendChild(toast);
    lucide.createIcons();

    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
    }, 3400);
}

// Currency: the app keeps every price in USD; this converts what is shown
const CURRENCIES = {
    USD: { symbol: '$', name: 'US Dollar', rate: 1 },
    KES: { symbol: 'KSh\u00a0', name: 'Kenyan Shilling', rate: 129.5, decimals: 0 },
    EUR: { symbol: '€', name: 'Euro', rate: 0.92 },
    GBP: { symbol: '£', name: 'British Pound', rate: 0.79 },
    AED: { symbol: 'AED\u00a0', name: 'UAE Dirham', rate: 3.67 },
    ZAR: { symbol: 'R\u00a0', name: 'South African Rand', rate: 18.15 }
};
const CURRENCY_KEY = 'apexmotors-currency';
let currencyCode = 'USD';
let customRates = {};
try {
    const saved = JSON.parse(localStorage.getItem(CURRENCY_KEY)) || {};
    if (CURRENCIES[saved.code]) currencyCode = saved.code;
    customRates = saved.rates || {};
} catch (e) {}

function activeRate() {
    return customRates[currencyCode] || CURRENCIES[currencyCode].rate;
}
function localAmount(usd) {
    return Math.round(usd * activeRate());
}
function usdFromInput(id) {
    return parseFloat(document.getElementById(id).value) / activeRate();
}

(function () {
    const originals = new WeakMap();
    const money = /\$\s?(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?/g;

    function convertText(node) {
        const current = node.nodeValue;
        let record = originals.get(node);
        if (!record || record.out !== current) {
            if (!current.includes('$')) return;
            record = { src: current };
        }
        const currency = CURRENCIES[currencyCode];
        let out = record.src;
        if (currencyCode !== 'USD') {
            out = out.replace(money, (match, whole, fraction) => {
                const usd = parseFloat(whole.replace(/,/g, '') + (fraction || ''));
                const digits = currency.decimals ?? (fraction ? fraction.length - 1 : 0);
                return currency.symbol + (usd * activeRate()).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
            }).replace(/\(\$\)/g, `(${currency.symbol.trim()})`).replace(/^(\s*)\$(\s*)$/, `$1${currency.symbol.trim()}$2`);
        }
        record.out = out;
        originals.set(node, record);
        if (out !== current) node.nodeValue = out;
    }

    function convertTree(root) {
        if (root.nodeType === Node.TEXT_NODE) return convertText(root);
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            if (!node.parentElement.closest('script, style, #currency-box')) convertText(node);
        }
    }

    const box = document.createElement('div');
    box.id = 'currency-box';
    box.innerHTML = `
        <label for="currency-select">Currency</label>
        <select id="currency-select">${Object.entries(CURRENCIES).map(([code, c]) => `<option value="${code}">${code} - ${c.name}</option>`).join('')}</select>
        <div id="currency-rate-row">1 USD = <input id="currency-rate" type="number" min="0" step="any" aria-label="Exchange rate"> <span id="currency-rate-code"></span> <button type="button" id="currency-reset">Reset</button></div>`;
    document.querySelector('#sidebar > div').after(box);
    const select = box.querySelector('#currency-select');
    const rateInput = box.querySelector('#currency-rate');

    // Typed price fields hold the selected currency
    const priceInputs = ['filter-min-price', 'filter-max-price', 'sell-price', 'calc-tradein']
        .map(id => document.getElementById(id)).filter(Boolean);
    priceInputs.forEach(input => { input.dataset.min = input.min; input.dataset.step = input.step; });
    let shownRate = 1;

    function refresh() {
        const rate = activeRate();
        const symbol = CURRENCIES[currencyCode].symbol.trim();
        select.value = currencyCode;
        rateInput.value = rate;
        box.querySelector('#currency-rate-code').textContent = currencyCode;
        box.querySelector('#currency-rate-row').hidden = currencyCode === 'USD';
        priceInputs.forEach(input => {
            if (input.value !== '' && Number(input.value) !== 0) input.value = Math.round(input.value / shownRate * rate);
            if (input.dataset.min) input.min = Math.floor(input.dataset.min * rate);
            if (input.dataset.step) input.step = currencyCode === 'USD' ? input.dataset.step : 'any';
            const prefix = input.parentElement.querySelector('span');
            if (prefix) input.style.paddingLeft = symbol.length > 1 ? `${symbol.length * 0.55 + 1}rem` : '';
        });
        shownRate = rate;
        convertTree(document.body);
    }

    function save() {
        try { localStorage.setItem(CURRENCY_KEY, JSON.stringify({ code: currencyCode, rates: customRates })); } catch (e) {}
    }
    select.addEventListener('change', () => { currencyCode = select.value; save(); refresh(); });
    rateInput.addEventListener('change', () => {
        const value = parseFloat(rateInput.value);
        if (value > 0) customRates[currencyCode] = value;
        save(); refresh();
    });
    box.querySelector('#currency-reset').addEventListener('click', () => { delete customRates[currencyCode]; save(); refresh(); });

    new MutationObserver(changes => {
        changes.forEach(change => {
            if (change.type === 'characterData') {
                if (!change.target.parentElement?.closest('#currency-box')) convertText(change.target);
            } else {
                change.addedNodes.forEach(added => { if (added.parentElement && !added.parentElement.closest('#currency-box')) convertTree(added); });
            }
        });
    }).observe(document.body, { childList: true, characterData: true, subtree: true });

    document.addEventListener('DOMContentLoaded', refresh);
})();
