// --- LIGHT / DARK THEME PERSISTENCE ---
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

// --- 70 UNIQUE VEHICLES DATASET: EXACTLY 10 PER CATEGORY ---
// Categories: 'SUV' (10), 'Sedan' (10), 'Luxury' (10), 'Pickup Truck' (10), 'Coupe' (10), 'Electric / Hybrid' (10), 'Hatchback' (10)
let vehicles = [
    // ================= SUV (10 VEHICLES) =================
    {
        id: 101,
        vin: "JTMCY7AJ9P4118902",
        year: 2024,
        make: "Toyota",
        model: "Land Cruiser 300",
        trim: "GR Sport Twin-Turbo",
        condition: "Low Mileage",
        category: "SUV",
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
        featuredRank: 70,
        images: [
            "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Front & Rear Diff Locks", "E-KDSS Suspension", "360° Multi-Terrain Monitor", "Cool Box"],
        description: "Flagship off-road capability paired with executive refinement. Features Electronic Kinetic Dynamic Suspension, triple locking differentials, JBL 14-speaker audio, and full dealership service stamps."
    },
    {
        id: 102,
        vin: "SALGS2SE9PA489201",
        year: 2023,
        make: "Land Rover",
        model: "Defender 110 V8",
        trim: "Carpathian Edition",
        condition: "Certified Pre-Owned",
        category: "SUV",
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
        featuredRank: 69,
        images: [
            "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Factory Satin Protective Film", "Electronic Air Suspension", "Meridian Surround", "Terrain Response 2"],
        description: "Rare Carpathian Edition supercharged V8 Defender featuring factory satin protective wrap, quad exhaust outlets, 22-inch gloss black alloys, and heated/cooled Windsor leather seats."
    },
    {
        id: 103,
        vin: "WBA53BH09PCJ77214",
        year: 2022,
        make: "BMW",
        model: "X5 xDrive40i M Sport",
        trim: "Executive & Driver Assist Pro",
        condition: "Certified Pre-Owned",
        category: "SUV",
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
        featuredRank: 68,
        images: [
            "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["M Sport Brakes & Aero", "Sky Lounge LED Roof", "Head-Up Display", "Tow Hitch Package"],
        description: "Powered by BMW's acclaimed B58 mild-hybrid inline-six. Finished in Phytonic Blue over Cognac Vernasca leather with M Sport package, gesture control, and full BMW service history."
    },
    {
        id: 104,
        vin: "1FMDE5DH5PLA83210",
        year: 2024,
        make: "Ford",
        model: "Bronco Raptor",
        trim: "37-Inch Sasquatch HOSS 4.0",
        condition: "Low Mileage",
        category: "SUV",
        body: "SUV",
        price: 83900,
        mileage: 7600,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "3.0L EcoBoost Twin-Turbo V6",
        hp: "418 hp",
        accel: "5.6 sec",
        mpg: "15.2 L/100km",
        colors: "Code Orange / Black Onyx Marine Vinyl",
        featuredRank: 67,
        images: [
            "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["FOX 3.1 Live Valve Dampers", "Front & Rear Locking Axles", "Sway-Bar Disconnect", "Removable Hardtop"],
        description: "Desert-bred Bronco Raptor with widened Dana axles, 13.1 inches of ground clearance, beadlock-capable wheels, and B&O 10-speaker sound system."
    },
    {
        id: 105,
        vin: "WP1AA2AY9PDA41908",
        year: 2024,
        make: "Porsche",
        model: "Cayenne S",
        trim: "V8 Twin-Turbo Sport Chrono",
        condition: "Certified Pre-Owned",
        category: "SUV",
        body: "SUV",
        price: 96500,
        mileage: 13400,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "4.0L Twin-Turbo V8",
        hp: "468 hp",
        accel: "4.7 sec",
        mpg: "11.9 L/100km",
        colors: "Quartzite Grey / Mojave Beige Leather",
        featuredRank: 66,
        images: [
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Adaptive Air Suspension", "HD-Matrix LED Headlights", "Rear-Axle Steering", "14-Way Comfort Seats"],
        description: "Re-engineered Cayenne S powered by a twin-turbo V8, featuring Porsche Active Suspension Management, panoramic roof, and passenger touchscreen display."
    },
    {
        id: 106,
        vin: "JTJBM7FX2P5319402",
        year: 2024,
        make: "Lexus",
        model: "GX 550 Overtrail+",
        trim: "E-KDSS Off-Road Flagship",
        condition: "New",
        category: "SUV",
        body: "SUV",
        price: 81200,
        mileage: 980,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "3.4L Twin-Turbo V6",
        hp: "349 hp / 650 Nm",
        accel: "6.5 sec",
        mpg: "13.1 L/100km",
        colors: "Earth Bi-Tone / Chateau-Olive Ultrasuede",
        featuredRank: 65,
        images: [
            "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["33-Inch Toyo Open Country", "Rear Locking Differential", "Mark Levinson 21-Speaker", "Massaging Front Seats"],
        description: "Body-on-frame luxury adventurer in signature Earth two-tone paint with 3,628 kg towing capacity, Multi-Terrain Select, and refrigerated center console."
    },
    {
        id: 107,
        vin: "W1N4M4HB3PW298115",
        year: 2023,
        make: "Mercedes-Benz",
        model: "GLE 450 4MATIC",
        trim: "AMG Line & Night Package",
        condition: "Certified Pre-Owned",
        category: "SUV",
        body: "SUV",
        price: 64200,
        mileage: 24100,
        fuel: "Hybrid",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "3.0L Inline-6 Turbo + EQ Boost",
        hp: "362 hp",
        accel: "5.5 sec",
        mpg: "9.8 L/100km",
        colors: "Mojave Silver / Espresso Brown Leather",
        featuredRank: 64,
        images: [
            "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["AIRMATIC Air Suspension", "3rd-Row Seating Package", "MBUX Augmented Video", "21-Inch AMG Wheels"],
        description: "Versatile 7-passenger luxury SUV equipped with EQ Boost mild-hybrid smoothness, acoustic comfort glass, heated steering wheel, and surround-view camera."
    },
    {
        id: 108,
        vin: "WA1BVAF14PD018723",
        year: 2023,
        make: "Audi",
        model: "SQ7 Prestige",
        trim: "4.0L V8 Twin-Turbo Quattro",
        condition: "Certified Pre-Owned",
        category: "SUV",
        body: "SUV",
        price: 73500,
        mileage: 27800,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "4.0L TFSI Twin-Turbo V8",
        hp: "500 hp",
        accel: "4.3 sec",
        mpg: "12.4 L/100km",
        colors: "Mythos Black / Arras Red Diamond Stitch",
        featuredRank: 63,
        images: [
            "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["All-Wheel Steering", "Sport Rear Differential", "Valcona Leather Valet", "Bang & Olufsen Advanced"],
        description: "Three-row performance SUV delivering supercar acceleration with active roll stabilization, soft-close doors, and night vision assistant."
    },
    {
        id: 109,
        vin: "YV4062JE7P1942081",
        year: 2024,
        make: "Volvo",
        model: "XC90 Recharge Ultimate",
        trim: "T8 eAWD Plug-In Hybrid 7-Seat",
        condition: "Low Mileage",
        category: "SUV",
        body: "SUV",
        price: 68400,
        mileage: 10900,
        fuel: "Hybrid",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "2.0L Turbo + Electric Rear Axle",
        hp: "455 hp",
        accel: "5.0 sec",
        mpg: "3.6 L/100km eq.",
        colors: "Crystal White / Blond Nappa Leather",
        featuredRank: 62,
        images: [
            "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Bowers & Wilkins 19-Speaker", "Orrefors Crystal Shifter", "4-Corner Air Suspension", "Pilot Assist"],
        description: "Scandinavian sanctuary with 455 combined horsepower, ventilated Nappa leather, integrated booster cushion, and 58 km pure electric range."
    },
    {
        id: 110,
        vin: "4S4BTANC5P3210944",
        year: 2024,
        make: "Subaru",
        model: "Outback Wilderness",
        trim: "2.4L Turbo Symmetrical AWD",
        condition: "Low Mileage",
        category: "SUV",
        body: "SUV",
        price: 38900,
        mileage: 14200,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "2.4L Turbocharged Boxer-4",
        hp: "260 hp",
        accel: "6.1 sec",
        mpg: "9.5 L/100km",
        colors: "Geyser Blue / Gray StarTex Water-Repellent",
        featuredRank: 61,
        images: [
            "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["241 mm Ground Clearance", "Dual-Function X-MODE", "Yokohama Geolandar A/T", "317 kg Roof Rack Load"],
        description: "Trail-ready Outback Wilderness with factory lift, front skid plate, anodized copper tow hooks, and EyeSight driver assist technology."
    },

    // ================= SEDAN (10 VEHICLES) =================
    {
        id: 201,
        vin: "WBS33AY04PFL88310",
        year: 2023,
        make: "BMW",
        model: "M3 Competition",
        trim: "xDrive Carbon Pack",
        condition: "Certified Pre-Owned",
        category: "Sedan",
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
        featuredRank: 60,
        images: [
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["M Carbon Bucket Seats", "M xDrive AWD", "Harman Kardon", "Carbon Fiber Roof"],
        description: "Blistering all-weather performance sedan with switchable 4WD/2WD M xDrive, M Carbon exterior package, laser headlights, and fresh Michelin Pilot Sport 4S tires."
    },
    {
        id: 202,
        vin: "JF1VBAC62P9810455",
        year: 2023,
        make: "Subaru",
        model: "WRX tS Performance",
        trim: "6-Speed Manual Symmetrical AWD",
        condition: "Low Mileage",
        category: "Sedan",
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
        featuredRank: 59,
        images: [
            "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["6-Speed Close-Ratio Manual", "Brembo 6-Piston Brakes", "STI-Tuned Dampers", "Symmetrical AWD"],
        description: "Enthusiast-spec 6-speed manual WRX equipped with Brembo gold calipers, STI-tuned adaptive dampers, short-throw shifter, and unmolested factory powertrain."
    },
    {
        id: 203,
        vin: "WAU8DAF82PN011490",
        year: 2024,
        make: "Audi",
        model: "RS3 Sedan",
        trim: "2.5L 5-Cylinder Torque Splitter",
        condition: "Low Mileage",
        category: "Sedan",
        body: "Sedan",
        price: 65900,
        mileage: 7200,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "2.5L TFSI Turbo Inline-5",
        hp: "401 hp",
        accel: "3.6 sec",
        mpg: "9.3 L/100km",
        colors: "Kyalami Green / Black Micrommata Stitch",
        featuredRank: 58,
        images: [
            "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["RS Torque Splitter Rear Axle", "1-2-4-5-3 Firing Order", "Carbon Ceramic Front Brakes", "RS Sport Exhaust"],
        description: "Pocket super-sedan powered by Audi's legendary 5-cylinder turbo engine with active rear torque vectoring and RS Individual drift mode."
    },
    {
        id: 204,
        vin: "W1KAF4HB8PR114209",
        year: 2024,
        make: "Mercedes-Benz",
        model: "C 300 4MATIC",
        trim: "AMG Line Pinnacle Trim",
        condition: "Certified Pre-Owned",
        category: "Sedan",
        body: "Sedan",
        price: 49800,
        mileage: 15800,
        fuel: "Hybrid",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "2.0L Turbo + 48V Mild Hybrid",
        hp: "255 hp",
        accel: "5.9 sec",
        mpg: "7.6 L/100km",
        colors: "Cirrus Silver / Sienna Brown-Black",
        featuredRank: 57,
        images: [
            "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["11.9-Inch OLED Center Display", "DIGITAL LIGHT Headlamps", "Burmester 3D Sound", "Panoramic Sunroof"],
        description: "S-Class inspired cabin architecture in a nimble all-wheel-drive sports sedan with 64-color ambient lighting and biometric fingerprint authentication."
    },
    {
        id: 205,
        vin: "JTHGZ1B28P5064812",
        year: 2024,
        make: "Lexus",
        model: "IS 500 F SPORT",
        trim: "Performance 5.0L V8",
        condition: "Low Mileage",
        category: "Sedan",
        body: "Sedan",
        price: 62500,
        mileage: 8900,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "RWD",
        engine: "5.0L Naturally Aspirated V8",
        hp: "472 hp",
        accel: "4.4 sec",
        mpg: "11.4 L/100km",
        colors: "Incognito Grey / Circuit Red NuLuxe",
        featuredRank: 56,
        images: [
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Yamaha Rear Performance Dampers", "Enkei 19-Inch Forged Wheels", "Mark Levinson 17-Speaker", "Stacked Quad Exhaust"],
        description: "One of the last naturally aspirated V8 rear-wheel-drive sport sedans, combining 7,300 RPM throttle response with Lexus build durability."
    },
    {
        id: 206,
        vin: "4T1K61AK4PU128945",
        year: 2025,
        make: "Toyota",
        model: "Camry XSE AWD",
        trim: "2.5L Hybrid Sport Tuned",
        condition: "New",
        category: "Sedan",
        body: "Sedan",
        price: 37800,
        mileage: 420,
        fuel: "Hybrid",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "2.5L 5th-Gen Toyota Hybrid System",
        hp: "232 hp",
        accel: "6.8 sec",
        mpg: "5.1 L/100km",
        colors: "Ocean Gem / Cockpit Red Leather",
        featuredRank: 55,
        images: [
            "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Electronic On-Demand AWD", "Dual 12.3-Inch Displays", "JBL 9-Speaker Audio", "Toyota Safety Sense 3.0"],
        description: "Next-generation all-hybrid Camry XSE delivering 5.1 L/100km efficiency, sport-tuned suspension, acoustic laminated glass, and dual-tip exhaust."
    },
    {
        id: 207,
        vin: "1HGFE1F94PA041877",
        year: 2024,
        make: "Honda",
        model: "Civic Si Sedan",
        trim: "6-Speed Helical LSD",
        condition: "Certified Pre-Owned",
        category: "Sedan",
        body: "Sedan",
        price: 31200,
        mileage: 13500,
        fuel: "Petrol",
        transmission: "Manual",
        drivetrain: "FWD",
        engine: "1.5L VTEC Turbocharged 4-Cyl",
        hp: "200 hp",
        accel: "6.6 sec",
        mpg: "7.4 L/100km",
        colors: "Blazing Orange Pearl / Black-Red Sport",
        featuredRank: 54,
        images: [
            "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Helical Limited-Slip Diff", "Rev-Match Control System", "Bose 12-Speaker Premium", "Lightweight Flywheel"],
        description: "Precision-engineered sport compact featuring Type R-derived rev-matching 6-speed manual, single-mass flywheel, and bolstered Si sport seats."
    },
    {
        id: 208,
        vin: "WBA53BJ01PCW92041",
        year: 2024,
        make: "BMW",
        model: "540i xDrive Sedan",
        trim: "M Sport Pro & Executive",
        condition: "Low Mileage",
        category: "Sedan",
        body: "Sedan",
        price: 67900,
        mileage: 9400,
        fuel: "Hybrid",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "3.0L B58 TwinPower Mild-Hybrid",
        hp: "375 hp",
        accel: "4.5 sec",
        mpg: "8.2 L/100km",
        colors: "Brooklyn Grey / Black Veganza",
        featuredRank: 53,
        images: [
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["BMW Curved Display", "Bowers & Wilkins Surround", "Sky Lounge Panoramic Roof", "Highway Assistant"],
        description: "Redesigned G60 540i xDrive combining 375 hp inline-six authority with Interaction Bar ambient lighting and hands-free highway driving."
    },
    {
        id: 209,
        vin: "3VW5T7BU6PM029184",
        year: 2023,
        make: "Volkswagen",
        model: "Jetta GLI Autobahn",
        trim: "2.0T 6-Speed DCC",
        condition: "Certified Pre-Owned",
        category: "Sedan",
        body: "Sedan",
        price: 29800,
        mileage: 21400,
        fuel: "Petrol",
        transmission: "Manual",
        drivetrain: "FWD",
        engine: "2.0L TSI Turbocharged 4-Cyl",
        hp: "228 hp",
        accel: "6.1 sec",
        mpg: "7.8 L/100km",
        colors: "Pure Gray Black Roof / Titan Black",
        featuredRank: 52,
        images: [
            "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["DCC Adaptive Chassis", "VAQ Electronic Front Diff", "BeatsAudio 400W", "Ventilated Leather Seats"],
        description: "GTI-powered four-door sports sedan with adaptive damping, red brake calipers, digital cockpit pro, and full service documentation."
    },
    {
        id: 210,
        vin: "KMHL34JA9PA289012",
        year: 2024,
        make: "Hyundai",
        model: "Elantra N",
        trim: "2.0T N Grin Shift 8-DCT",
        condition: "Low Mileage",
        category: "Sedan",
        body: "Sedan",
        price: 34500,
        mileage: 8100,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "FWD",
        engine: "2.0L Flat-Power Turbo GDI",
        hp: "276 hp (286 Overboost)",
        accel: "5.1 sec",
        mpg: "8.9 L/100km",
        colors: "Performance Blue / Black Suede-Leather",
        featuredRank: 51,
        images: [
            "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["N Corner Carving e-LSD", "Variable Exhaust Valve", "N Light Sport Bucket Seats", "Michelin Pilot Sport 4S"],
        description: "Nürburgring-developed sport compact featuring N Grin Shift overboost button, launch control, and real-time oil/lap telemetry."
    },

    // ================= LUXURY (10 VEHICLES) =================
    {
        id: 301,
        vin: "W1K6G7GB5PA219044",
        year: 2024,
        make: "Mercedes-Benz",
        model: "S 580 4MATIC",
        trim: "Executive Rear Seat & Maybach Tech",
        condition: "Certified Pre-Owned",
        category: "Luxury",
        body: "Sedan",
        price: 129500,
        mileage: 9200,
        fuel: "Hybrid",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "4.0L V8 Biturbo + EQ Boost",
        hp: "496 hp / 700 Nm",
        accel: "4.4 sec",
        mpg: "10.8 L/100km",
        colors: "Nautical Blue / Sienna Brown Exclusive Nappa",
        featuredRank: 50,
        images: [
            "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Burmester 4D 31-Speaker", "Rear-Axle 10° Steering", "E-Active Body Control", "Chauffeur Calf-Rest Seat"],
        description: "Benchmark executive limousine featuring 3D instrument cluster, active road noise compensation, heated neck cushions, and executive rear tablets."
    },
    {
        id: 302,
        vin: "SALKP9E78PA084312",
        year: 2024,
        make: "Land Rover",
        model: "Range Rover Autobiography",
        trim: "P530 V8 Long Wheelbase",
        condition: "Low Mileage",
        category: "Luxury",
        body: "SUV",
        price: 154900,
        mileage: 6800,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "4.4L Twin-Turbo V8",
        hp: "523 hp",
        accel: "4.5 sec",
        mpg: "12.6 L/100km",
        colors: "Belgravia Green / Perlino Semi-Aniline",
        featuredRank: 49,
        images: [
            "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Meridian Signature 35-Speaker", "Executive Class Rear Seats", "24-Way Hot-Stone Massage", "All-Wheel Steering"],
        description: "Bespoke Autobiography finished in Belgravia Green with deployable center console club table, refrigerator compartment, and 23-inch diamond-turned alloys."
    },
    {
        id: 303,
        vin: "SCBCR7ZA6PC091284",
        year: 2023,
        make: "Bentley",
        model: "Continental GT Speed",
        trim: "6.0L Twin-Turbo W12 Mulliner",
        condition: "Certified Pre-Owned",
        category: "Luxury",
        body: "Coupe",
        price: 239000,
        mileage: 7400,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "6.0L Hand-Built Twin-Turbo W12",
        hp: "650 hp / 900 Nm",
        accel: "3.5 sec",
        mpg: "13.7 L/100km",
        colors: "Verdant Green / Saddle Quilted Hide",
        featuredRank: 48,
        images: [
            "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Bentley Rotating Display", "Naim 2,200W Audio", "Carbon Ceramic Brakes", "Mulliner Diamond Quilting"],
        description: "Handcrafted Crewe grand tourer housing the legendary 650-hp W12 engine, electronic all-wheel steering, and three-sided analog/digital rotating dashboard."
    },
    {
        id: 304,
        vin: "SCFHMBAW6PGN08411",
        year: 2024,
        make: "Aston Martin",
        model: "DB12 Coupe",
        trim: "4.0L V8 Super Tourer",
        condition: "Low Mileage",
        category: "Luxury",
        body: "Coupe",
        price: 224500,
        mileage: 3100,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "RWD",
        engine: "4.0L Twin-Turbo V8",
        hp: "671 hp / 800 Nm",
        accel: "3.5 sec",
        mpg: "12.2 L/100km",
        colors: "Aston Martin Racing Green / Oxford Tan",
        featuredRank: 47,
        images: [
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Bowers & Wilkins 1,170W", "Electronic Rear Diff (E-Diff)", "Bridge of Weir Semi-Aniline", "21-Inch Forged Y-Spoke"],
        description: "The world's first Super Tourer—combining 671 hp twin-turbo V8 performance with bespoke British leatherwork and next-generation Aston Martin infotainment."
    },
    {
        id: 305,
        vin: "WBA33EJ05PCN54218",
        year: 2024,
        make: "BMW",
        model: "760i xDrive",
        trim: "Executive Lounge Theater Screen",
        condition: "Certified Pre-Owned",
        category: "Luxury",
        body: "Sedan",
        price: 114800,
        mileage: 11500,
        fuel: "Hybrid",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "4.4L M TwinPower V8 Mild-Hybrid",
        hp: "536 hp",
        accel: "4.1 sec",
        mpg: "11.1 L/100km",
        colors: "Oxide Silver / Amarone Merino Leather",
        featuredRank: 46,
        images: [
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["31-Inch 8K Rear Theater Screen", "Bowers & Wilkins Diamond 4D", "Automatic Power Doors", "Crystal Headlights"],
        description: "Flagship 7 Series featuring drop-down 8K cinema display, reclining lounge ottoman seating, cashmere-wool upholstery blend, and 36-speaker audio."
    },
    {
        id: 306,
        vin: "WP0AF2A94PS279012",
        year: 2024,
        make: "Porsche",
        model: "Panamera Turbo E-Hybrid",
        trim: "Executive Active Ride",
        condition: "Low Mileage",
        category: "Luxury",
        body: "Sedan",
        price: 168900,
        mileage: 5400,
        fuel: "Hybrid",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "4.0L Twin-Turbo V8 + E-Motor",
        hp: "670 hp / 930 Nm",
        accel: "3.0 sec",
        mpg: "3.4 L/100km eq.",
        colors: "Madeira Gold Metallic / Truffle Brown Club",
        featuredRank: 45,
        images: [
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Porsche Active Ride Hydraulics", "Burmester 3D High-End", "Rear-Axle Steering", "91 km Pure EV Range"],
        description: "Four-door luxury sports limousine with active hydraulic suspension that counteracts pitch and roll while offering 670 hybrid horsepower."
    },
    {
        id: 307,
        vin: "JTJHY7AX8P4381920",
        year: 2024,
        make: "Lexus",
        model: "LX 600 Ultra Luxury",
        trim: "4-Seat VIP Executive SUV",
        condition: "Low Mileage",
        category: "Luxury",
        body: "SUV",
        price: 119400,
        mileage: 8700,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "3.4L Twin-Turbo V6",
        hp: "409 hp / 650 Nm",
        accel: "6.4 sec",
        mpg: "12.8 L/100km",
        colors: "Manganese Luster / Sunflare Semi-Aniline",
        featuredRank: 44,
        images: [
            "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["4-Seat VIP Ottoman Cabin", "Mark Levinson 25-Speaker", "Active Height Control", "Takanoha Wood Trim"],
        description: "First-class airline seating in a twin-turbo flagship SUV with 48-degree reclining rear captain's chair, dual rear screens, and hand-pleated door trim."
    },
    {
        id: 308,
        vin: "WAUL2AF85PN009814",
        year: 2024,
        make: "Audi",
        model: "S8 Quattro",
        trim: "4.0L V8 Predictive Active",
        condition: "Certified Pre-Owned",
        category: "Luxury",
        body: "Sedan",
        price: 108900,
        mileage: 12100,
        fuel: "Hybrid",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "4.0L TFSI Twin-Turbo V8",
        hp: "563 hp / 800 Nm",
        accel: "3.8 sec",
        mpg: "11.5 L/100km",
        colors: "District Green / Cognac Valcona Leather",
        featuredRank: 43,
        images: [
            "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Predictive Active Suspension", "Dynamic All-Wheel Steering", "HD Matrix Laser Lights", "Bang & Olufsen 3D"],
        description: "Understated V8 flagship sleeper whose electromechanical suspension scans the road ahead with cameras to level bumps before arrival."
    },
    {
        id: 309,
        vin: "W1N4M8HB8PW310944",
        year: 2024,
        make: "Mercedes-Benz",
        model: "AMG G 63",
        trim: "MANUFAKTUR Night Package Magno",
        condition: "Low Mileage",
        category: "Luxury",
        body: "SUV",
        price: 194500,
        mileage: 6300,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "4.0L Handcrafted AMG Biturbo V8",
        hp: "577 hp / 850 Nm",
        accel: "4.4 sec",
        mpg: "14.8 L/100km",
        colors: "MANUFAKTUR Platinum Magno / Classic Red",
        featuredRank: 42,
        images: [
            "https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Three 100% Locking Diffs", "Side-Exit AMG Exhaust", "22-Inch Forged Cross-Spoke", "Active Multicontour Seats"],
        description: "Iconic hand-built Graz G-Wagon finished in MANUFAKTUR matte Platinum Magno with red-stitched Nappa leather and AMG carbon trim."
    },
    {
        id: 310,
        vin: "50EA1GGA8PA004192",
        year: 2024,
        make: "Lucid",
        model: "Air Grand Touring",
        trim: "830 km Range Dual-Motor AWD",
        condition: "Electric",
        category: "Luxury",
        body: "Electric / Hybrid",
        price: 112500,
        mileage: 5900,
        fuel: "Electric",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "Dual Silicon-Carbide Motors (924V)",
        hp: "819 hp",
        accel: "3.0 sec",
        mpg: "830 km Range",
        colors: "Zenith Red / Santa Cruz Full-Grain",
        featuredRank: 41,
        images: [
            "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Glass Canopy Roof", "34-Inch 5K Curved Cockpit", "Surreal Sound Pro 21-Speaker", "300 kW Ultra-Fast Charge"],
        description: "California-engineered electric luxury flagship boasting an industry-leading 830 km range, limousine rear legroom, and 819 hp."
    },

    // ================= PICKUP TRUCK (10 VEHICLES) =================
    {
        id: 401,
        vin: "1FTFW1RG6PFA40219",
        year: 2024,
        make: "Ford",
        model: "F-150 Raptor",
        trim: "37 Performance Package",
        condition: "Low Mileage",
        category: "Pickup Truck",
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
        featuredRank: 40,
        images: [
            "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["FOX Live Valve Shocks", "37-Inch BFGoodrich KO2", "Pro Power Onboard 2kW", "Torsen Front Diff"],
        description: "Factory 37 Performance Package Raptor equipped with FOX Dual-Live Valve internal bypass dampers, beadlock-capable forged wheels, and heated/ventilated Recaro sport seats."
    },
    {
        id: 402,
        vin: "1C6SRFU95PN518294",
        year: 2024,
        make: "RAM",
        model: "1500 TRX",
        trim: "Final Edition 702HP Supercharged",
        condition: "Low Mileage",
        category: "Pickup Truck",
        body: "Pickup Truck",
        price: 104500,
        mileage: 6400,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "6.2L Supercharged HEMI V8",
        hp: "702 hp / 881 Nm",
        accel: "4.5 sec",
        mpg: "19.6 L/100km",
        colors: "Delmonico Red / Black-Patina Leather",
        featuredRank: 39,
        images: [
            "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Bilstein Black Hawk e2 Shocks", "Harman Kardon 19-Speaker", "35-Inch Goodyear Territory", "Launch Control"],
        description: "Apex predator supercharged V8 pickup truck featuring 11.8 inches of ground clearance, matte carbon interior accents, and head-up display."
    },
    {
        id: 403,
        vin: "5TFMA5DB4PX084192",
        year: 2024,
        make: "Toyota",
        model: "Tundra TRD Pro",
        trim: "i-FORCE MAX Hybrid 4x4",
        condition: "Certified Pre-Owned",
        category: "Pickup Truck",
        body: "Pickup Truck",
        price: 71900,
        mileage: 14200,
        fuel: "Hybrid",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "3.4L Twin-Turbo V6 Hybrid",
        hp: "437 hp / 790 Nm",
        accel: "5.7 sec",
        mpg: "11.8 L/100km",
        colors: "Terra / Cockpit Red Camo SofTex",
        featuredRank: 38,
        images: [
            "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["FOX 2.5 Internal Bypass", "14-Inch Touchscreen", "Multi-Terrain Select", "12-Speaker JBL Audio"],
        description: "Torque-rich i-FORCE MAX hybrid Tundra TRD Pro with integrated heritage LED lightbar, BBS forged wheels, and aluminum front skid plate."
    },
    {
        id: 404,
        vin: "1GTU9EED9PZ198420",
        year: 2024,
        make: "GMC",
        model: "Sierra 1500 Denali Ultimate",
        trim: "6.2L V8 Super Cruise",
        condition: "Certified Pre-Owned",
        category: "Pickup Truck",
        body: "Pickup Truck",
        price: 76400,
        mileage: 17300,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "6.2L EcoTec3 V8",
        hp: "420 hp",
        accel: "5.8 sec",
        mpg: "13.4 L/100km",
        colors: "Titanium Rush / Alpine Umber Full-Grain",
        featuredRank: 37,
        images: [
            "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Super Cruise Hands-Free", "CarbonPro Composite Bed", "MultiPro 6-Function Tailgate", "Bose 12-Speaker Centerpoint"],
        description: "Executive-grade Denali Ultimate trimmed in open-pore Paldao wood, full-grain Alpine Umber leather, and 16-way massaging front seats."
    },
    {
        id: 405,
        vin: "7FCTGAAA4PN014892",
        year: 2024,
        make: "Rivian",
        model: "R1T Quad-Motor AWD",
        trim: "Large Pack Adventure",
        condition: "Electric",
        category: "Pickup Truck",
        body: "Pickup Truck",
        price: 78500,
        mileage: 8900,
        fuel: "Electric",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "Quad Independent Electric Motors",
        hp: "835 hp / 1,231 Nm",
        accel: "3.0 sec",
        mpg: "528 km Range",
        colors: "Rivian Blue / Ocean Coast Ash Wood",
        featuredRank: 36,
        images: [
            "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Lockable Gear Tunnel", "Adjustable Air Suspension", "Built-In Air Compressor", "Meridian Elevation Audio"],
        description: "835-hp all-electric adventure truck capable of 0–100 km/h in 3.0 seconds, 900 mm water fording, and 4,989 kg towing."
    },
    {
        id: 406,
        vin: "3GCUDHEL1PG294018",
        year: 2023,
        make: "Chevrolet",
        model: "Silverado 1500 ZR2",
        trim: "6.2L V8 Multimatic DSSV",
        condition: "Certified Pre-Owned",
        category: "Pickup Truck",
        body: "Pickup Truck",
        price: 63900,
        mileage: 21500,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "6.2L EcoTec3 V8",
        hp: "420 hp",
        accel: "5.9 sec",
        mpg: "13.9 L/100km",
        colors: "Sand Dune Metallic / Jet Black-Graystone",
        featuredRank: 35,
        images: [
            "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Multimatic DSSV Spool-Valve", "Front & Rear E-Lockers", "33-Inch Goodyear MT Tires", "13.4-Inch Google Built-In"],
        description: "Factory rock-crawling and desert-running ZR2 fitted with Multimatic spool-valve dampers, high-approach steel bumper, and dual-outlet exhaust."
    },
    {
        id: 407,
        vin: "3TYLB5JN3RT029184",
        year: 2025,
        make: "Toyota",
        model: "Tacoma Trailhunter",
        trim: "i-FORCE MAX Overland 4x4",
        condition: "New",
        category: "Pickup Truck",
        body: "Pickup Truck",
        price: 62800,
        mileage: 280,
        fuel: "Hybrid",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "2.4L i-FORCE MAX Turbo Hybrid",
        hp: "326 hp / 630 Nm",
        accel: "6.7 sec",
        mpg: "9.9 L/100km",
        colors: "Bronze Oxide / Mineral SofTex",
        featuredRank: 34,
        images: [
            "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Old Man Emu Forged Shocks", "ARB Steel Rear Bumper", "High-Clearance Air Intake", "2400W AC Bed Inverter"],
        description: "Turnkey overland mid-size pickup co-developed with ARB and Old Man Emu, featuring onboard air compressor and bronze-finished 18-inch wheels."
    },
    {
        id: 408,
        vin: "1FTFW1ED9PFA77201",
        year: 2024,
        make: "Ford",
        model: "F-150 Lightning Platinum",
        trim: "Extended Range 131 kWh EV",
        condition: "Electric",
        category: "Pickup Truck",
        body: "Pickup Truck",
        price: 72400,
        mileage: 11200,
        fuel: "Electric",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "Dual eMotors + 131 kWh Battery",
        hp: "580 hp / 1,050 Nm",
        accel: "4.0 sec",
        mpg: "483 km Range",
        colors: "Antimatter Blue / Smoked Truffle Nirvana",
        featuredRank: 33,
        images: [
            "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["9.6 kW Pro Power Onboard", "Mega Power Front Trunk", "BlueCruise Hands-Free", "B&O Unleashed 18-Speaker"],
        description: "Full-size electric pickup delivering 1,050 Nm of instant torque, 400-liter lockable front trunk, and whole-home backup power capability."
    },
    {
        id: 409,
        vin: "1FT8W3BT5PED41890",
        year: 2023,
        make: "Ford",
        model: "F-350 Super Duty Lariat",
        trim: "6.7L Power Stroke High-Output",
        condition: "Certified Pre-Owned",
        category: "Pickup Truck",
        body: "Pickup Truck",
        price: 79200,
        mileage: 26800,
        fuel: "Diesel",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "6.7L High-Output Power Stroke V8",
        hp: "500 hp / 1,627 Nm",
        accel: "7.2 sec",
        mpg: "14.2 L/100km",
        colors: "Star White Metallic / Baja Tan Leather",
        featuredRank: 32,
        images: [
            "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["1,627 Nm Diesel Torque", "Pro Trailer Hitch Assist", "5th-Wheel/Gooseneck Prep", "Onboard Bed Scales"],
        description: "Heavy-duty towing powerhouse producing 1,627 Nm of torque with TorqShift 10-speed transmission, FX4 off-road package, and 360-degree trailer cameras."
    },
    {
        id: 410,
        vin: "1C6SRFHT2PN619044",
        year: 2023,
        make: "RAM",
        model: "1500 Rebel G/T",
        trim: "5.7L HEMI eTorque 4x4",
        condition: "Certified Pre-Owned",
        category: "Pickup Truck",
        body: "Pickup Truck",
        price: 53900,
        mileage: 24900,
        fuel: "Hybrid",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "5.7L HEMI V8 + eTorque Mild-Hybrid",
        hp: "395 hp",
        accel: "6.3 sec",
        mpg: "12.9 L/100km",
        colors: "Hydro Blue Pearl / Black-Red Rebel",
        featuredRank: 31,
        images: [
            "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Factory 1-Inch Suspension Lift", "Bilstein Off-Road Shocks", "Electronic Locking Rear Axle", "RamBox Cargo Management"],
        description: "Off-road-tuned RAM 1500 Rebel with Mopar cold-air intake, cat-back performance exhaust, console-mounted performance shifter, and 12-inch Uconnect."
    },

    // ================= COUPE (10 VEHICLES) =================
    {
        id: 501,
        vin: "WP0AB2A98PS221094",
        year: 2024,
        make: "Porsche",
        model: "911 Carrera S",
        trim: "Sport Chrono PDK",
        condition: "Certified Pre-Owned",
        category: "Coupe",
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
        featuredRank: 30,
        images: [
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Sport Chrono Package", "PASM Sport Suspension", "BOSE Surround", "18-Way Adaptive Seats"],
        description: "Immaculate 1-owner 992 Carrera S finished in GT Silver Metallic. Equipped with Sport Exhaust, Sport Chrono Package, and full front-end PPF. Certified by Porsche master technicians."
    },
    {
        id: 502,
        vin: "WBS43AZ08PCM61204",
        year: 2024,
        make: "BMW",
        model: "M4 Competition",
        trim: "xDrive Carbon Exterior",
        condition: "Certified Pre-Owned",
        category: "Coupe",
        body: "Coupe",
        price: 88900,
        mileage: 11400,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "3.0L M TwinPower Inline-6",
        hp: "503 hp",
        accel: "3.4 sec",
        mpg: "10.1 L/100km",
        colors: "Sao Paulo Yellow / Yas Marina Blue",
        featuredRank: 29,
        images: [
            "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["M Carbon Bucket Seats", "M Drift Analyzer", "Laserlight Headlamps", "Harman Kardon"],
        description: "Track-honed M4 Competition xDrive featuring exposed carbon fiber roof, forged bi-color 826M wheels, and adaptive M suspension."
    },
    {
        id: 503,
        vin: "WZ1DB0C04PW058192",
        year: 2024,
        make: "Toyota",
        model: "GR Supra 3.0",
        trim: "Premium 6-Speed Manual",
        condition: "Low Mileage",
        category: "Coupe",
        body: "Coupe",
        price: 57900,
        mileage: 6150,
        fuel: "Petrol",
        transmission: "Manual",
        drivetrain: "RWD",
        engine: "3.0L Twin-Scroll Turbo Inline-6",
        hp: "382 hp",
        accel: "3.9 sec",
        mpg: "9.2 L/100km",
        colors: "Stratosphere Blue / Hazelnut Leather",
        featuredRank: 28,
        images: [
            "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["6-Speed Intelligent Manual", "Active Rear Sport Diff", "JBL 12-Speaker Audio", "Brembo Brakes"],
        description: "Enthusiast-configured GR Supra 3.0 with factory 6-speed manual transmission, active differential, and adaptive variable suspension."
    },
    {
        id: 504,
        vin: "1FA6P8CF6R5410982",
        year: 2025,
        make: "Ford",
        model: "Mustang Dark Horse",
        trim: "5.0L Coyote Tremec 6-Speed",
        condition: "New",
        category: "Coupe",
        body: "Coupe",
        price: 66500,
        mileage: 320,
        fuel: "Petrol",
        transmission: "Manual",
        drivetrain: "RWD",
        engine: "5.0L Gen-4 Coyote V8",
        hp: "500 hp",
        accel: "4.1 sec",
        mpg: "13.6 L/100km",
        colors: "Blue Ember Metallic / Deep Indigo",
        featuredRank: 27,
        images: [
            "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["TREMEC 6-Speed Manual", "MagneRide Damping", "Torsen 3.73 Rear Axle", "Active Valve Exhaust"],
        description: "Naturally aspirated 500-horsepower V8 track coupe with titanium shift knob, Brembo 6-piston front brakes, and Recaro sport seats."
    },
    {
        id: 505,
        vin: "1G1Y82D49P5114730",
        year: 2023,
        make: "Chevrolet",
        model: "Corvette Stingray Z51",
        trim: "3LT Mid-Engine Coupe",
        condition: "Low Mileage",
        category: "Coupe",
        body: "Coupe",
        price: 79800,
        mileage: 7850,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "RWD",
        engine: "6.2L LT2 Naturally Aspirated V8",
        hp: "495 hp",
        accel: "2.9 sec",
        mpg: "11.8 L/100km",
        colors: "Torch Red / Adrenaline Red Nappa",
        featuredRank: 26,
        images: [
            "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Z51 Performance Package", "Front Axle Lift", "Performance Data Recorder", "Bose 14-Speaker"],
        description: "Mid-engine C8 Stingray 3LT equipped with Z51 performance exhaust, magnetic selective ride control, and removable carbon roof panel."
    },
    {
        id: 506,
        vin: "JN1AR5EF5PM290411",
        year: 2023,
        make: "Nissan",
        model: "GT-R Premium",
        trim: "Hand-Built VR38 Twin-Turbo",
        condition: "Certified Pre-Owned",
        category: "Coupe",
        body: "Coupe",
        price: 118500,
        mileage: 12900,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "3.8L Hand-Built Twin-Turbo V6",
        hp: "565 hp",
        accel: "2.8 sec",
        mpg: "12.9 L/100km",
        colors: "Bayside Blue / Black Semi-Aniline",
        featuredRank: 25,
        images: [
            "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["ATTESA E-TS AWD", "Bilstein DampTronic", "Titanium Exhaust", "RAYS Forged 20s"],
        description: "Iconic Takumi hand-assembled twin-turbo V6 supercar finished in heritage Bayside Blue with carbon rear diffuser and Brembo monoblock brakes."
    },
    {
        id: 507,
        vin: "WUAC6AFG7PN004819",
        year: 2023,
        make: "Audi",
        model: "RS5 Coupe",
        trim: "Competition Plus Pack",
        condition: "Certified Pre-Owned",
        category: "Coupe",
        body: "Coupe",
        price: 76400,
        mileage: 15300,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "2.9L TFSI Twin-Turbo V6",
        hp: "444 hp",
        accel: "3.7 sec",
        mpg: "10.4 L/100km",
        colors: "Nardo Gray / Black Fine Nappa",
        featuredRank: 24,
        images: [
            "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["RS Sport Exhaust", "Quattro Sport Rear Diff", "Dynamic Steering", "Bang & Olufsen 3D"],
        description: "All-season grand touring coupe in Nardo Gray featuring matte carbon optics, coilover sport suspension, and honeycomb-stitched RS sport seats."
    },
    {
        id: 508,
        vin: "WP0AB2A89PK271905",
        year: 2024,
        make: "Porsche",
        model: "718 Cayman GTS 4.0",
        trim: "Naturally Aspirated Flat-6",
        condition: "Low Mileage",
        category: "Coupe",
        body: "Coupe",
        price: 102500,
        mileage: 4900,
        fuel: "Petrol",
        transmission: "Manual",
        drivetrain: "RWD",
        engine: "4.0L Naturally Aspirated Flat-6",
        hp: "394 hp",
        accel: "4.3 sec",
        mpg: "10.6 L/100km",
        colors: "Chalk / Carmine Red Race-Tex",
        featuredRank: 23,
        images: [
            "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["7,800 RPM Redline", "Porsche Torque Vectoring", "PASM -20mm Chassis", "GTS Interior Pack"],
        description: "Mid-engine driver's benchmark pairing a 4.0-liter naturally aspirated flat-six with a crisp 6-speed manual gearbox and mechanical limited-slip differential."
    },
    {
        id: 509,
        vin: "W1K5J6BB8PF193044",
        year: 2023,
        make: "Mercedes-Benz",
        model: "AMG C 63 S Coupe",
        trim: "Handcrafted Biturbo V8",
        condition: "Certified Pre-Owned",
        category: "Coupe",
        body: "Coupe",
        price: 74900,
        mileage: 18700,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "RWD",
        engine: "4.0L Handcrafted AMG Biturbo V8",
        hp: "503 hp",
        accel: "3.8 sec",
        mpg: "11.5 L/100km",
        colors: "Selenite Grey Magno / Black-Red Nappa",
        featuredRank: 22,
        images: [
            "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["AMG Performance Exhaust", "Electronic Rear LSD", "AMG Track Pace", "Burmester Surround"],
        description: "Final-edition V8 C 63 S Coupe in satin Selenite Grey Magno with AMG Performance bucket seats, 9-stage traction control, and forged cross-spoke wheels."
    },
    {
        id: 510,
        vin: "JF1ZNBE12P8753201",
        year: 2024,
        make: "Subaru",
        model: "BRZ tS Limited",
        trim: "STI-Tuned 6-Speed Coupe",
        condition: "New",
        category: "Coupe",
        body: "Coupe",
        price: 36400,
        mileage: 610,
        fuel: "Petrol",
        transmission: "Manual",
        drivetrain: "RWD",
        engine: "2.4L Naturally Aspirated Boxer-4",
        hp: "228 hp",
        accel: "6.0 sec",
        mpg: "8.9 L/100km",
        colors: "Ignition Red / Black-Blue Ultrasuede",
        featuredRank: 21,
        images: [
            "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Brembo Gold 4-Piston Brakes", "Hitachi STI Dampers", "Torsen Limited-Slip Diff", "1,280 kg Curb Weight"],
        description: "Lightweight rear-wheel-drive sports coupe upgraded with STI suspension tuning, Brembo brakes, and Michelin Pilot Sport 4 summer tires."
    },

    // ================= ELECTRIC / HYBRID (10 VEHICLES) =================
    {
        id: 601,
        vin: "W1KZF8DB2PA094412",
        year: 2024,
        make: "Mercedes-Benz",
        model: "E 350e AMG Line",
        trim: "Plug-In Hybrid Executive",
        condition: "Certified Pre-Owned",
        category: "Electric / Hybrid",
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
        featuredRank: 20,
        images: [
            "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["100 km Pure EV Range", "Burmester 4D Sound", "AIRMATIC Air Suspension", "Panoramic Roof"],
        description: "Effortless plug-in hybrid luxury offering up to 100 km of silent all-electric commuting plus long-distance grand touring comfort with MBUX Superscreen and Driver Assistance Plus."
    },
    {
        id: 602,
        vin: "WA1E2AFY8P2077145",
        year: 2025,
        make: "Audi",
        model: "e-tron GT quattro",
        trim: "Prestige Performance EV",
        condition: "Electric",
        category: "Electric / Hybrid",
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
        featuredRank: 19,
        images: [
            "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["270 kW DC Fast Charge", "All-Wheel Steering", "Matrix LED Laser Lights", "Bang & Olufsen 3D"],
        description: "Sculpted 800-volt electric grand tourer capable of charging 5% to 80% in 22 minutes. Includes rear-axle steering, adaptive three-chamber air suspension, and carbon matte inlays."
    },
    {
        id: 603,
        vin: "WP0BB2Y15PSA61820",
        year: 2024,
        make: "Porsche",
        model: "Taycan 4S Cross Turismo",
        trim: "Performance Battery Plus 800V",
        condition: "Electric",
        category: "Electric / Hybrid",
        body: "Electric / Hybrid",
        price: 112900,
        mileage: 8900,
        fuel: "Electric",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "Dual-Motor 93.4 kWh (800V)",
        hp: "562 hp",
        accel: "3.9 sec",
        mpg: "456 km Range",
        colors: "Mamba Green Metallic / Chalk-Black",
        featuredRank: 18,
        images: [
            "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Gravel Mode Air Lift", "2-Speed Rear Transmission", "Panoramic Fixed Glass Roof", "BOSE Surround Sound"],
        description: "All-weather electric shooting brake combining Porsche sports car dynamics with extended cargo versatility and 270 kW fast charging."
    },
    {
        id: 604,
        vin: "5YJ3E1EC5PF492018",
        year: 2024,
        make: "Tesla",
        model: "Model 3 Performance",
        trim: "Highland Ludicrous Dual-Motor",
        condition: "Electric",
        category: "Electric / Hybrid",
        body: "Electric / Hybrid",
        price: 51900,
        mileage: 5400,
        fuel: "Electric",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "Dual Performance Drive Units",
        hp: "510 hp",
        accel: "3.1 sec",
        mpg: "528 km Range",
        colors: "Ultra Red / White Ventilated Sport",
        featuredRank: 17,
        images: [
            "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Adaptive Damping Track Mode V3", "Ventilated Sport Bucket Seats", "17-Speaker Studio Audio", "250 kW Supercharging"],
        description: "Refreshed Highland Model 3 Performance with adaptive suspension, forged 20-inch Warp wheels, acoustic 360° glass, and rear passenger touchscreen."
    },
    {
        id: 605,
        vin: "WBY33AW01PFN82410",
        year: 2024,
        make: "BMW",
        model: "i4 M50 Gran Coupe",
        trim: "Dual-Motor M Performance EV",
        condition: "Electric",
        category: "Electric / Hybrid",
        body: "Electric / Hybrid",
        price: 63800,
        mileage: 11800,
        fuel: "Electric",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "Dual 5th-Gen BMW eDrive Motors",
        hp: "536 hp / 795 Nm",
        accel: "3.7 sec",
        mpg: "435 km Range",
        colors: "Frozen Portimao Blue / Tacora Red",
        featuredRank: 16,
        images: [
            "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Adaptive M Suspension", "Hans Zimmer IconicSounds", "Harman Kardon 17-Speaker", "Shadowline Carbon Pack"],
        description: "536-hp electric M Performance fastback delivering M3-rivalling acceleration, practical liftback tailgate, and zero-emission daily refinement."
    },
    {
        id: 606,
        vin: "KM8KRDAF9PU198421",
        year: 2024,
        make: "Hyundai",
        model: "IONIQ 5 N",
        trim: "641HP Track-Ready 800V EV",
        condition: "Electric",
        category: "Electric / Hybrid",
        body: "Electric / Hybrid",
        price: 66900,
        mileage: 4100,
        fuel: "Electric",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "Dual High-RPM Motors (84 kWh)",
        hp: "641 hp (N Grin Boost)",
        accel: "3.4 sec",
        mpg: "448 km Range",
        colors: "Performance Blue Matte / Black Alcantara",
        featuredRank: 15,
        images: [
            "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["N e-Shift Simulated 8-Speed", "N Drift Optimizer", "400mm Front Brakes", "10–80% Charge in 18 Min"],
        description: "World Performance Car winner engineered for racetrack endurance with battery pre-conditioning, simulated dual-clutch paddle shifts, and 21-inch forged alloys."
    },
    {
        id: 607,
        vin: "JTDKN3DP9R3048192",
        year: 2025,
        make: "Toyota",
        model: "Prius Prime XSE Premium",
        trim: "220HP Plug-In Hybrid + Solar Roof",
        condition: "New",
        category: "Electric / Hybrid",
        body: "Electric / Hybrid",
        price: 41500,
        mileage: 390,
        fuel: "Hybrid",
        transmission: "Automatic",
        drivetrain: "FWD",
        engine: "2.0L Atkinson + 120kW Drive Motor",
        hp: "220 hp",
        accel: "6.6 sec",
        mpg: "1.8 L/100km eq.",
        colors: "Guardian Gray / Black-Red SofTex",
        featuredRank: 14,
        images: [
            "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["71 km Pure EV Commute", "Solar Charging Roof", "12.3-Inch Multimedia", "Digital Rearview Mirror"],
        description: "Sleek, aerodynamic plug-in hybrid achieving 0–100 km/h in 6.6 seconds while covering daily commutes purely on electricity."
    },
    {
        id: 608,
        vin: "LPSVSE3E0PL084912",
        year: 2024,
        make: "Polestar",
        model: "Polestar 2 BST Edition 230",
        trim: "Ohlins Dampers & Brembo EV",
        condition: "Electric",
        category: "Electric / Hybrid",
        body: "Electric / Hybrid",
        price: 58900,
        mileage: 7300,
        fuel: "Electric",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "Dual-Motor 78 kWh Long Range",
        hp: "476 hp / 680 Nm",
        accel: "4.2 sec",
        mpg: "440 km Range",
        colors: "Space Black / Charcoal MicroTech",
        featuredRank: 13,
        images: [
            "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Öhlins Dual-Flow Valve Dampers", "Swedish Gold Brembo Brakes", "Harman Kardon 13-Speaker", "Pixel LED Headlights"],
        description: "Limited-production Swedish electric fastback tuned with manually adjustable Öhlins dampers, 25mm lowered ride height, and 21-inch forged wheels."
    },
    {
        id: 609,
        vin: "4T3RWRFV8PU092418",
        year: 2024,
        make: "Toyota",
        model: "RAV4 Prime XSE",
        trim: "302HP Plug-In Hybrid AWD",
        condition: "Low Mileage",
        category: "Electric / Hybrid",
        body: "Electric / Hybrid",
        price: 47900,
        mileage: 11600,
        fuel: "Hybrid",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "2.5L Dynamic Force + Dual eMotors",
        hp: "302 hp",
        accel: "5.7 sec",
        mpg: "2.5 L/100km eq.",
        colors: "Supersonic Red Bi-Tone / Black SofTex",
        featuredRank: 12,
        images: [
            "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["68 km Pure EV Range", "302 HP Quickest RAV4", "1500W AC Power Outlet", "Panoramic Glass Roof"],
        description: "High-demand RAV4 Prime XSE combining 302-hp all-wheel-drive sprint capability with 68 km of zero-emission EV range."
    },
    {
        id: 610,
        vin: "7SAYGDEE5PF782014",
        year: 2024,
        make: "Tesla",
        model: "Model Y Long Range AWD",
        trim: "7-Seat Dual-Motor Autopilot",
        condition: "Electric",
        category: "Electric / Hybrid",
        body: "Electric / Hybrid",
        price: 46500,
        mileage: 13900,
        fuel: "Electric",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "Dual-Motor All-Wheel Drive",
        hp: "384 hp",
        accel: "4.8 sec",
        mpg: "531 km Range",
        colors: "Quicksilver / All-Black Vegan Leather",
        featuredRank: 11,
        images: [
            "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["2,158L Max Cargo Space", "Heat Pump Thermal System", "HEPA Bioweapon Defense", "20-Inch Induction Wheels"],
        description: "Versatile all-electric family crossover finished in Quicksilver metallic with Supercharger network access and 5-star Euro NCAP safety rating."
    },

    // ================= HATCHBACK (10 VEHICLES) =================
    {
        id: 701,
        vin: "JTDKN3DP4P3091288",
        year: 2025,
        make: "Toyota",
        model: "GR Corolla Circuit",
        trim: "1.6L Turbo 300HP Manual",
        condition: "New",
        category: "Hatchback",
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
        featuredRank: 10,
        images: [
            "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["GR-FOUR Adjustable AWD", "Front & Rear Torsen LSDs", "Forged Carbon Roof", "Triple Exhaust"],
        description: "Delivery-mileage GR Corolla Circuit Edition built at the Motomachi GR Factory. Features front and rear Torsen limited-slip differentials, forged carbon roof, and selectable torque split."
    },
    {
        id: 702,
        vin: "JHMFL5G44PX004918",
        year: 2024,
        make: "Honda",
        model: "Civic Type R (FL5)",
        trim: "2.0L VTEC Turbo 315HP",
        condition: "Low Mileage",
        category: "Hatchback",
        body: "Hatchback",
        price: 49900,
        mileage: 4200,
        fuel: "Petrol",
        transmission: "Manual",
        drivetrain: "FWD",
        engine: "2.0L K20C1 VTEC Turbocharged",
        hp: "315 hp / 420 Nm",
        accel: "5.0 sec",
        mpg: "9.2 L/100km",
        colors: "Championship White / Red Suede Buckets",
        featuredRank: 9,
        images: [
            "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Nürburgring FWD Record Holder", "Brembo 4-Piston Brakes", "Honda LogR Telemetry", "Michelin Pilot Sport 4S"],
        description: "Suzuka-built FL5 Civic Type R in iconic Championship White with dual-axis front suspension, serialized aluminum plaque, and crimson suede bucket seats."
    },
    {
        id: 703,
        vin: "WVWEB7CD9PW184290",
        year: 2024,
        make: "Volkswagen",
        model: "Golf R 20th Anniversary",
        trim: "315HP Torque-Vectoring 4MOTION",
        condition: "Certified Pre-Owned",
        category: "Hatchback",
        body: "Hatchback",
        price: 46200,
        mileage: 9600,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "2.0L EA888 evo4 Turbo 4-Cyl",
        hp: "315 hp",
        accel: "4.6 sec",
        mpg: "8.8 L/100km",
        colors: "Lapiz Blue Metallic / Nappa Carbon Leather",
        featuredRank: 8,
        images: [
            "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["R-Performance Torque Vectoring", "Special Drift & Nürburgring Modes", "Genuine Carbon Fiber Trim", "Harman Kardon 480W"],
        description: "All-wheel-drive hot hatch benchmark featuring twin-clutch rear differential, blue R brake calipers, and ventilated Nappa leather sport seats."
    },
    {
        id: 704,
        vin: "W1K3G5DB8PN291044",
        year: 2023,
        make: "Mercedes-Benz",
        model: "AMG A 45 S 4MATIC+",
        trim: "416HP Handcrafted Hyper-Hatch",
        condition: "Certified Pre-Owned",
        category: "Hatchback",
        body: "Hatchback",
        price: 59800,
        mileage: 14800,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "2.0L Handcrafted M139 Turbo",
        hp: "416 hp / 500 Nm",
        accel: "3.9 sec",
        mpg: "8.9 L/100km",
        colors: "Sun Yellow / Black-Yellow AMG Leather",
        featuredRank: 7,
        images: [
            "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["World's Strongest 2.0L 4-Cyl", "AMG Torque Control Drift Mode", "AMG Aerodynamics Package", "AMG Performance Seats"],
        description: "416-hp hyper-hatch with handcrafted 'One Man, One Engine' turbo four-cylinder, AMG Ride Control adaptive dampers, and fixed rear aero wing."
    },
    {
        id: 705,
        vin: "WUA8DGFG2PN904812",
        year: 2024,
        make: "Audi",
        model: "RS3 Sportback",
        trim: "2.5L 5-Cylinder Quattro",
        condition: "Low Mileage",
        category: "Hatchback",
        body: "Hatchback",
        price: 67500,
        mileage: 6800,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "2.5L TFSI Turbo Inline-5",
        hp: "401 hp / 500 Nm",
        accel: "3.7 sec",
        mpg: "9.1 L/100km",
        colors: "Turbo Blue / Fine Nappa Honeycomb",
        featuredRank: 6,
        images: [
            "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["5-Cylinder Soundtrack", "RS Torque Splitter", "Matrix LED Headlamps", "Bang & Olufsen 3D"],
        description: "European-spec five-door RS3 Sportback pairing unmatched inline-five character with practical hatchback cargo utility."
    },
    {
        id: 706,
        vin: "JTDAF4E34P0018942",
        year: 2024,
        make: "Toyota",
        model: "GR Yaris Rallye",
        trim: "1.6L Turbo Homologation Special",
        condition: "Low Mileage",
        category: "Hatchback",
        body: "Hatchback",
        price: 48500,
        mileage: 5900,
        fuel: "Petrol",
        transmission: "Manual",
        drivetrain: "AWD/4WD",
        engine: "1.6L G16E-GTS Turbo 3-Cyl",
        hp: "268 hp",
        accel: "5.2 sec",
        mpg: "8.2 L/100km",
        colors: "Platinum White Pearl / Black-Red Suede",
        featuredRank: 5,
        images: [
            "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["WRC Homologation Chassis", "Carbon Fiber Roof & Aluminum Doors", "BBS Forged 18-Inch Wheels", "Dual Torsen LSDs"],
        description: "Bespoke 3-door rally homologation special weighing just 1,280 kg, equipped with Circuit Pack differentials and intercooler water spray."
    },
    {
        id: 707,
        vin: "WMW73DH04P2T81904",
        year: 2024,
        make: "BMW",
        model: "MINI John Cooper Works GP",
        trim: "2.0L TwinPower Turbo 301HP",
        condition: "Low Mileage",
        category: "Hatchback",
        body: "Hatchback",
        price: 42900,
        mileage: 7800,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "FWD",
        engine: "2.0L TwinPower Turbo 4-Cyl",
        hp: "301 hp / 450 Nm",
        accel: "5.1 sec",
        mpg: "8.1 L/100km",
        colors: "Racing Grey Metallic / Chili Red Accents",
        featuredRank: 4,
        images: [
            "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Carbon Fiber Wheel Arch Spats", "Mechanical Torsen Front Diff", "2-Seat Rear Strut Brace", "GP Sport Suspension"],
        description: "Numbered limited-edition JCW GP featuring carbon-fiber wheel extensions, red chassis cross-brace, and razor-sharp go-kart handling."
    },
    {
        id: 708,
        vin: "JM1BPBMM8P1619420",
        year: 2024,
        make: "Mazda",
        model: "Mazda3 2.5 Turbo Premium Plus",
        trim: "i-Activ AWD Hatchback",
        condition: "Certified Pre-Owned",
        category: "Hatchback",
        body: "Hatchback",
        price: 33400,
        mileage: 11200,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "2.5L Skyactiv-G Dynamic Pressure Turbo",
        hp: "250 hp / 434 Nm",
        accel: "5.6 sec",
        mpg: "8.6 L/100km",
        colors: "Polymetal Gray / Red Leather",
        featuredRank: 3,
        images: [
            "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["i-Activ Predictive AWD", "Bose 12-Speaker Audio", "360° View Monitor", "G-Vectoring Control Plus"],
        description: "Refined all-wheel-drive turbo hatchback offering near-luxury cabin materials, 434 Nm of low-end torque, and aero roof spoiler."
    },
    {
        id: 709,
        vin: "WVWZZZCD9PW084192",
        year: 2024,
        make: "Volkswagen",
        model: "Golf GTI 380 Autobahn",
        trim: "Final Manual Edition DCC",
        condition: "New",
        category: "Hatchback",
        body: "Hatchback",
        price: 39200,
        mileage: 310,
        fuel: "Petrol",
        transmission: "Manual",
        drivetrain: "FWD",
        engine: "2.0L TSI Turbocharged 4-Cyl",
        hp: "241 hp",
        accel: "5.9 sec",
        mpg: "8.1 L/100km",
        colors: "Graphite Gray / Scalepaper Plaid Cloth",
        featuredRank: 2,
        images: [
            "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Golf-Ball 6-Speed Shift Knob", "Golf R 19-Inch Multi-Spoke", "DCC Adaptive Damping", "Iconic Plaid Sport Seats"],
        description: "Special GTI 380 celebrating the final year of the manual-transmission Golf GTI, equipped with gloss black roof and adaptive dampers."
    },
    {
        id: 710,
        vin: "WBA7K310807M49102",
        year: 2023,
        make: "BMW",
        model: "M135i xDrive",
        trim: "M Performance Pro Pack",
        condition: "Certified Pre-Owned",
        category: "Hatchback",
        body: "Hatchback",
        price: 41800,
        mileage: 18400,
        fuel: "Petrol",
        transmission: "Automatic",
        drivetrain: "AWD/4WD",
        engine: "2.0L M TwinPower Turbo 4-Cyl",
        hp: "306 hp / 450 Nm",
        accel: "4.7 sec",
        mpg: "7.9 L/100km",
        colors: "Storm Bay Metallic / Black Alcantara",
        featuredRank: 1,
        images: [
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Torsen Mechanical Front LSD", "M Sport Brakes & Seats", "Harman Kardon Surround", "19-Inch V-Spoke Forged"],
        description: "All-wheel-drive M Performance five-door hatchback with launch control, M Sport steering, and Cerium Grey exterior accents."
    }
];

// --- TOP GRID CATEGORY CARDS ---
const CATEGORY_CARDS = [
    { id: 'all', label: 'All Vehicles', subtitle: 'Full Showroom', icon: 'layout-grid', accent: 'text-crimson-600 dark:text-crimson-400' },
    { id: 'SUV', label: 'SUV / 4x4', subtitle: 'All-Terrain & Family', icon: 'compass', accent: 'text-emerald-600 dark:text-emerald-400' },
    { id: 'Sedan', label: 'Sedan', subtitle: 'Sport & Executive', icon: 'car-front', accent: 'text-cobalt-600 dark:text-cobalt-400' },
    { id: 'Luxury', label: 'Luxury', subtitle: 'Prestige & Flagship', icon: 'crown', accent: 'text-amber-500' },
    { id: 'Pickup Truck', label: 'Trucks', subtitle: '4x4 & Heavy Duty', icon: 'truck', accent: 'text-orange-600 dark:text-orange-400' },
    { id: 'Coupe', label: 'Sports Coupe', subtitle: 'Track & GT', icon: 'gauge', accent: 'text-crimson-600 dark:text-crimson-400' },
    { id: 'Electric / Hybrid', label: 'EV / Hybrid', subtitle: 'Zero & Low Emission', icon: 'zap', accent: 'text-cyan-600 dark:text-cyan-400' },
    { id: 'Hatchback', label: 'Hatchback', subtitle: 'Hot Hatch & Agile', icon: 'flame', accent: 'text-rose-600 dark:text-rose-400' }
];

// --- APPLICATION STATE ---
let savedIds = new Set([101, 201]);
let compareIds = new Set([101, 201]);
let activeSpecPills = new Set();
let activeCategory = 'all';
let currentNav = 'browse'; // 'browse' | 'saved' | 'financing'
let currentViewMode = 'grid'; // 'grid' | 'compare'
let activeModalVehicleId = null;
let selectedLoanTerm = 60;

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    populateMakeDropdown();
    renderCategoryGrid();
    lucide.createIcons();
    updateSavedBadge();
    updateCompareBadge();
    applyFilters();
});

function populateMakeDropdown() {
    const select = document.getElementById('filter-make');
    if (!select) return;
    const prev = select.value || 'all';
    const makes = Array.from(new Set(vehicles.map(v => v.make))).sort((a, b) => a.localeCompare(b));
    select.innerHTML = `<option value="all">All Makes & Brands (${makes.length})</option>` +
        makes.map(m => `<option value="${m}">${m}</option>`).join('');
    if (makes.includes(prev)) select.value = prev;
}

// --- TOP CATEGORY QUICK-FILTER GRID ---
function getCategoryCount(catId, pool = vehicles) {
    if (catId === 'all') return pool.length;
    return pool.filter(v => v.category === catId).length;
}

function renderCategoryGrid() {
    const container = document.getElementById('category-quick-grid');
    if (!container) return;

    const pool = currentNav === 'saved'
        ? vehicles.filter(v => savedIds.has(v.id))
        : vehicles;

    container.innerHTML = CATEGORY_CARDS.map(card => {
        const count = getCategoryCount(card.id, pool);
        const isActive = activeCategory === card.id;

        return `
            <button
                type="button"
                onclick="selectCategory('${card.id}')"
                aria-pressed="${isActive}"
                class="category-card surface-card group text-left bg-white rounded-2xl border ${isActive ? 'active border-crimson-600' : 'border-carbon-200 hover:border-carbon-400'} p-3 sm:p-3.5 shadow-sm flex flex-col justify-between"
            >
                <div class="flex items-center justify-between gap-2 mb-2">
                    <div class="w-9 h-9 rounded-xl ${isActive ? 'bg-crimson-600 text-white shadow-md shadow-crimson-600/25' : 'surface-sub bg-carbon-100 ' + card.accent} flex items-center justify-center transition-colors">
                        <i data-lucide="${card.icon}" class="w-4 h-4 stroke-[2.2]"></i>
                    </div>
                    <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${isActive ? 'bg-crimson-600 text-white' : 'surface-sub bg-carbon-100 text-carbon-700'}">
                        ${count}
                    </span>
                </div>
                <div>
                    <span class="text-heading font-display font-bold text-xs sm:text-[13px] text-carbon-950 block leading-tight group-hover:text-crimson-600 transition-colors">
                        ${card.label}
                    </span>
                    <span class="text-muted text-[10px] text-carbon-500 block mt-0.5 truncate">
                        ${card.subtitle}
                    </span>
                </div>
            </button>
        `;
    }).join('');

    const hintEl = document.getElementById('active-category-hint');
    if (hintEl) {
        const activeObj = CATEGORY_CARDS.find(c => c.id === activeCategory);
        hintEl.textContent = activeCategory === 'all'
            ? `${pool.length} vehicles in showroom • 10 per category`
            : `${activeObj ? activeObj.label : activeCategory} (${getCategoryCount(activeCategory, pool)} vehicles)`;
    }
}

function selectCategory(catId) {
    if (activeCategory === catId && catId !== 'all') {
        activeCategory = 'all';
    } else {
        activeCategory = catId;
    }

    // Sync sidebar body style checkboxes
    const bodyCheckboxes = document.querySelectorAll('.body-type-cb');
    const directBodies = ['SUV', 'Sedan', 'Coupe', 'Pickup Truck', 'Hatchback', 'Electric / Hybrid'];

    if (activeCategory === 'all' || activeCategory === 'Luxury') {
        bodyCheckboxes.forEach(cb => cb.checked = true);
    } else if (directBodies.includes(activeCategory)) {
        bodyCheckboxes.forEach(cb => {
            cb.checked = (cb.value === activeCategory);
        });
    }

    renderCategoryGrid();
    lucide.createIcons();
    applyFilters();
}

function handleSidebarBodyChange() {
    const checked = Array.from(document.querySelectorAll('.body-type-cb:checked')).map(cb => cb.value);
    if (checked.length === 1 && activeCategory !== 'Luxury') {
        activeCategory = checked[0];
    } else if (checked.length === 6 && activeCategory !== 'Luxury') {
        activeCategory = 'all';
    }
    renderCategoryGrid();
    lucide.createIcons();
    applyFilters();
}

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
        btn.classList.remove('bg-carbon-800', 'text-white', 'shadow-sm');
        btn.classList.add('text-carbon-300', 'hover:bg-carbon-900', 'hover:text-white');
    });
    const activeBtn = document.getElementById(`nav-${nav}`);
    if (activeBtn) {
        activeBtn.classList.add('bg-carbon-800', 'text-white', 'shadow-sm');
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
        renderCategoryGrid();
        lucide.createIcons();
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
        compareBtn.classList.add('bg-white', 'dark:bg-carbon-900', 'text-carbon-950', 'dark:text-white', 'shadow-sm');
        compareBtn.classList.remove('text-carbon-600');
        gridBtn.classList.remove('bg-white', 'dark:bg-carbon-900', 'text-carbon-950', 'dark:text-white', 'shadow-sm');
        gridBtn.classList.add('text-carbon-600');

        layout.classList.remove('grid-cols-1');
        layout.classList.add('grid-cols-1', 'lg:grid-cols-12');
        grid.classList.remove('md:grid-cols-2', 'xl:grid-cols-3');
        grid.classList.add('lg:col-span-6', 'md:grid-cols-2');
        comparePanel.classList.remove('hidden');
        comparePanel.classList.add('lg:col-span-6');
        renderComparePanel();
    } else {
        gridBtn.classList.add('bg-white', 'dark:bg-carbon-900', 'text-carbon-950', 'dark:text-white', 'shadow-sm');
        gridBtn.classList.remove('text-carbon-600');
        compareBtn.classList.remove('bg-white', 'dark:bg-carbon-900', 'text-carbon-950', 'dark:text-white', 'shadow-sm');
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
    if (num >= 250000) {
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
    if (!num || num >= 250000) {
        slider.value = 250000;
        display.textContent = 'Any Price';
    } else {
        slider.value = Math.max(25000, num);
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
    activeCategory = 'all';
    document.getElementById('search-input').value = '';
    document.getElementById('filter-make').value = 'all';
    document.getElementById('filter-price-slider').value = 250000;
    document.getElementById('price-slider-display').textContent = 'Any Price';
    document.getElementById('filter-min-price').value = '';
    document.getElementById('filter-max-price').value = '';
    document.getElementById('filter-mileage').value = 150000;
    updateMileageLabel(150000);
    document.getElementById('filter-min-year').value = '2020';
    document.getElementById('filter-max-year').value = '2026';
    document.querySelectorAll('.body-type-cb').forEach(cb => cb.checked = true);
    activeSpecPills.clear();
    document.querySelectorAll('.spec-pill').forEach(btn => {
        btn.classList.remove('bg-crimson-600', 'text-white', 'border-crimson-500', 'font-semibold');
        btn.classList.add('bg-carbon-900', 'text-carbon-300', 'border-carbon-700');
    });
    renderCategoryGrid();
    lucide.createIcons();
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
    const minYear = parseInt(document.getElementById('filter-min-year').value, 10) || 2020;
    const maxYear = parseInt(document.getElementById('filter-max-year').value, 10) || 2026;
    const sortBy = document.getElementById('sort-select').value;
    const checkedBodies = Array.from(document.querySelectorAll('.body-type-cb:checked')).map(cb => cb.value);

    let filtered = vehicles.filter(v => {
        if (currentNav === 'saved' && !savedIds.has(v.id)) return false;

        // Category card filter (each category has 10 dedicated vehicles)
        if (activeCategory !== 'all' && v.category !== activeCategory) return false;

        if (make !== 'all' && v.make !== make) return false;
        if (v.price < minPrice || v.price > maxPrice) return false;
        if (v.mileage > maxMileage) return false;
        if (v.year < minYear || v.year > maxYear) return false;

        // Apply body style checkboxes unless browsing the Luxury category
        if (activeCategory !== 'Luxury' && !checkedBodies.includes(v.body)) return false;

        for (let pill of activeSpecPills) {
            const tags = [v.fuel, v.transmission, v.drivetrain];
            if (!tags.includes(pill)) return false;
        }

        if (query) {
            const haystack = `${v.year} ${v.make} ${v.model} ${v.trim} ${v.category} ${v.body} ${v.fuel} ${v.engine} ${v.colors} ${v.description}`.toLowerCase();
            if (!haystack.includes(query)) return false;
        }

        return true;
    });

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

    if (activeCategory !== 'all') {
        const catObj = CATEGORY_CARDS.find(c => c.id === activeCategory);
        chips.push(`Category: ${catObj ? catObj.label : activeCategory}`);
    }
    if (make !== 'all') chips.push(`Make: ${make}`);
    if (minPrice > 0) chips.push(`Min: ${formatCurrency(minPrice)}`);
    if (maxPrice < Infinity) chips.push(`Max: ${formatCurrency(maxPrice)}`);
    if (maxMileage < 150000) chips.push(`≤ ${maxMileage.toLocaleString()} km`);
    if (minYear > 2020 || maxYear < 2026) chips.push(`Years: ${minYear}–${maxYear}`);
    activeSpecPills.forEach(p => chips.push(p));

    if (chips.length === 0) {
        container.innerHTML = '';
        return;
    }

    container.innerHTML = chips.map(label => `
        <span class="surface-sub inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-carbon-200/80 text-carbon-800 text-xs font-semibold">
            <span>${label}</span>
        </span>
    `).join('') + `
        <button onclick="resetFilters()" class="text-xs text-crimson-600 dark:text-crimson-400 hover:underline font-semibold ml-1">Clear all</button>
    `;
}

// --- RENDER VEHICLE CARDS & COMPARE PANEL ---
function formatCurrency(num) {
    return '$' + Math.round(num).toLocaleString('en-US');
}

function estimateMonthly(price) {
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
            <article class="surface-card group bg-white rounded-2xl border border-carbon-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-carbon-400 transition-all duration-300 flex flex-col">
                <!-- Vehicle Image Header -->
                <div class="relative h-52 overflow-hidden bg-carbon-900 cursor-pointer" onclick="openDetailModal(${v.id})">
                    <img src="${v.images[0]}" alt="${v.year} ${v.make} ${v.model}" loading="lazy" onerror="this.src='https://placehold.co/800x500/0f172a/ffffff?text=${encodeURIComponent(v.year + ' ' + v.make + ' ' + v.model)}'" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    <div class="absolute inset-0 bg-gradient-to-t from-carbon-950/80 via-transparent to-carbon-950/20"></div>

                    <!-- Top Left Badges -->
                    <div class="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-1.5">
                        <span class="px-2.5 py-1 rounded-full ${getConditionBadgeStyle(v.condition)} font-display font-bold text-[11px] shadow-md">
                            ${v.condition}
                        </span>
                        <span class="px-2.5 py-1 rounded-full bg-carbon-950/80 backdrop-blur-sm text-carbon-100 font-medium text-[11px] border border-white/15">
                            ${v.category}
                        </span>
                    </div>

                    <!-- Top Right Favorite Button -->
                    <button onclick="event.stopPropagation(); toggleSave(${v.id})" aria-label="Save vehicle" class="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 hover:bg-white flex items-center justify-center shadow-md transition-transform active:scale-90">
                        <i data-lucide="heart" class="w-4 h-4 ${isSaved ? 'fill-crimson-600 text-crimson-600' : 'text-carbon-800'}"></i>
                    </button>

                    <!-- Bottom Price & Monthly Estimate -->
                    <div class="absolute bottom-3 left-3.5 right-3.5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 text-white">
                        <span class="font-display font-extrabold text-2xl tracking-tight">${formatCurrency(v.price)}</span>
                        <span class="text-xs font-semibold bg-carbon-950/75 backdrop-blur-sm px-2.5 py-0.5 rounded-md text-cobalt-400 border border-white/10">
                            Est. ${formatCurrency(estMo)}/mo
                        </span>
                    </div>
                </div>

                <!-- Card Body -->
                <div class="p-5 flex-1 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between text-xs text-carbon-500 mb-0.5">
                            <span class="font-bold text-crimson-600 dark:text-crimson-400 uppercase tracking-wider">${v.year} • ${v.make}</span>
                            <span class="text-muted font-mono text-[11px] text-carbon-400">${v.hp}</span>
                        </div>
                        <h3 onclick="openDetailModal(${v.id})" class="text-heading font-display font-extrabold text-lg text-carbon-950 group-hover:text-crimson-600 transition-colors cursor-pointer line-clamp-1">
                            ${v.model} <span class="text-muted font-medium text-carbon-500 text-sm">${v.trim}</span>
                        </h3>

                        <!-- Key Specs 4-Cell Strip -->
                        <div class="surface-sub grid grid-cols-2 gap-2 mt-3.5 bg-carbon-50 p-2.5 rounded-xl border border-carbon-200/80 text-xs text-carbon-700">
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

                    <!-- Card Footer -->
                    <div class="mt-4 pt-3.5 border-t border-carbon-200 dark:border-carbon-800 flex items-center justify-between">
                        <label class="text-muted inline-flex items-center gap-2 text-xs font-medium text-carbon-600 hover:text-carbon-950 cursor-pointer select-none">
                            <input type="checkbox" ${isCompared ? 'checked' : ''} onchange="toggleCompare(${v.id})" class="rounded border-carbon-300 text-cobalt-600 focus:ring-cobalt-500 cursor-pointer">
                            <span>Compare</span>
                        </label>

                        <button onclick="openDetailModal(${v.id})" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-carbon-900 hover:bg-crimson-600 text-white text-xs font-semibold transition-colors shadow-sm">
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
        { label: 'Category', fn: v => v.category },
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
                                    <img src="${v.images[0]}" class="w-full h-full object-cover" onerror="this.src='https://placehold.co/300x150/1e293b/ffffff?text=${encodeURIComponent(v.make)}'">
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
    renderCategoryGrid();
    lucide.createIcons();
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

    document.getElementById('modal-body-badge').textContent = v.category;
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
        <span class="surface-sub inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-carbon-100 text-carbon-900 border border-carbon-200 text-xs font-semibold">
            <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-crimson-600 dark:text-crimson-400"></i>
            ${f}
        </span>
    `).join('');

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
    const make = document.getElementById('sell-make').value.trim();
    const model = document.getElementById('sell-model').value.trim();
    const mileage = parseInt(document.getElementById('sell-mileage').value, 10);
    const price = usdFromInput('sell-price');
    const category = document.getElementById('sell-category').value;
    const body = category === 'Luxury' ? 'Sedan' : category;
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
        category,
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
        featuredRank: vehicles.length + 20,
        images: [
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
        ],
        features: ["Verified Title", "160-Point Inspected", "Service Records"],
        description: desc
    };

    vehicles.unshift(newCar);
    populateMakeDropdown();
    renderCategoryGrid();
    lucide.createIcons();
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

// --- CURRENCY SWITCHER & RATE OVERRIDE ---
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
    const sidebarHeader = document.querySelector('#sidebar > div');
    if (sidebarHeader) sidebarHeader.after(box);

    const select = box.querySelector('#currency-select');
    const rateInput = box.querySelector('#currency-rate');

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
