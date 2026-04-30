const mockProducts = [
    {
        id: 'p1',
        name: 'Maize Meal 10kg',
        sku: 'MZ-10',
        price: 95.00,
        category: 'Groceries'
    },
    {
        id: 'p2',
        name: 'Cooking Oil 2L',
        sku: 'CO-2L',
        price: 45.50,
        category: 'Groceries'
    },
    {
        id: 'p3',
        name: 'Sugar 5kg',
        sku: 'SG-5K',
        price: 85.00,
        category: 'Groceries'
    },
    {
        id: 'p4',
        name: 'Baked Beans 410g',
        sku: 'BB-C12',
        price: 140.00, // Price per case/pack as seen in admin
        category: 'Groceries'
    },
    {
        id: 'p5',
        name: 'Cola Drink 2L',
        sku: 'CD-2L',
        price: 22.00,
        category: 'Beverages'
    },
    {
        id: 'p6',
        name: 'Energy Drink 500ml',
        sku: 'ED-500',
        price: 15.00,
        category: 'Beverages'
    },
    {
        id: 'p7',
        name: 'Washing Powder 2kg',
        sku: 'WP-2K',
        price: 65.00,
        category: 'Cleaning'
    },
    {
        id: 'p8',
        name: 'Dishwashing Liquid 750ml',
        sku: 'DL-750',
        price: 25.00,
        category: 'Cleaning'
    }
];

// Seed local storage with mock data if not exists
if (!localStorage.getItem('kasiProducts')) {
    localStorage.setItem('kasiProducts', JSON.stringify(mockProducts));
}

const getProducts = () => JSON.parse(localStorage.getItem('kasiProducts'));
