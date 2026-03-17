// Properties Database Array
// You can easily edit sizes, prices, images, and text here.
const properties = [
    { id: 1, title: "TP2 Premium Residential Plot", zone: "Residential", size: "300 Sq Yards", price: 3500000, priceText: "₹35 Lakhs", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500&q=80" },
    { id: 2, title: "Activation Area Commercial", zone: "Commercial", size: "500 Sq Yards", price: 8500000, priceText: "₹85 Lakhs", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&q=80" },
    { id: 3, title: "Phase 1 Industrial Land", zone: "Industrial", size: "2000 Sq Yards", price: 15000000, priceText: "₹1.5 Crore", img: "https://images.unsplash.com/photo-1580982335165-22d7de629398?w=500&q=80" },
    { id: 4, title: "City Center Residential", zone: "Residential", size: "250 Sq Yards", price: 2800000, priceText: "₹28 Lakhs", img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&q=80" },
    { id: 5, title: "High Street Retail Plot", zone: "Commercial", size: "400 Sq Yards", price: 6500000, priceText: "₹65 Lakhs", img: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=500&q=80" },
    { id: 6, title: "Logistics Park Plot", zone: "Industrial", size: "5000 Sq Yards", price: 30000000, priceText: "₹3 Crore", img: "https://images.unsplash.com/photo-1586528116311-ad8ed7453635?w=500&q=80" },
    { id: 7, title: "Smart Villa Plot", zone: "Residential", size: "400 Sq Yards", price: 4800000, priceText: "₹48 Lakhs", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&q=80" },
    { id: 8, title: "IT Park Office Space", zone: "Commercial", size: "1000 Sq Yards", price: 12000000, priceText: "₹1.2 Crore", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80" },
    { id: 9, title: "Green Zone Eco Plot", zone: "Residential", size: "500 Sq Yards", price: 5500000, priceText: "₹55 Lakhs", img: "https://images.unsplash.com/photo-1501183638710-841dd1904471?w=500&q=80" },
    { id: 10, title: "Expressway Facing Commercial", zone: "Commercial", size: "800 Sq Yards", price: 9500000, priceText: "₹95 Lakhs", img: "https://images.unsplash.com/photo-1430285561322-780c604715ce?w=500&q=80" }
];

const grid = document.getElementById('propertyGrid');

// Function to generate the properties on the screen
function renderProperties(data) {
    grid.innerHTML = '';
    data.forEach(prop => {
        const card = `
            <div class="property-card">
                <img src="${prop.img}" alt="${prop.title}" class="property-img">
                <div class="property-info">
                    <span class="zone-badge">${prop.zone}</span>
                    <h3 class="property-title">${prop.title}</h3>
                    <p class="property-details">Plot Size: ${prop.size}</p>
                    <p class="property-price">${prop.priceText}</p>
                    <a href="#contact" class="btn btn-gold" style="display: block; text-align: center; padding: 8px;">Inquire Now</a>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
}

// Function to filter properties based on user selection
function filterProperties() {
    const zone = document.getElementById('zoneFilter').value;
    const budget = document.getElementById('budgetFilter').value;

    let filtered = properties;

    // Filter by Zone
    if (zone !== 'all') {
        filtered = filtered.filter(p => p.zone === zone);
    }

    // Filter by Budget
    if (budget !== 'all') {
        if (budget === 'low') filtered = filtered.filter(p => p.price <= 5000000); // 50 Lakhs
        if (budget === 'high') filtered = filtered.filter(p => p.price > 5000000);
    }

    renderProperties(filtered);
}

// Initial Load of all properties
renderProperties(properties);