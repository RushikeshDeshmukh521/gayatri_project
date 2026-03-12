const bcrypt = require('bcryptjs');
const sequelize = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');

const seedData = async () => {
    try {
        console.log('Starting data seeding...');

        // Check connection
        await sequelize.authenticate();

        // Create admin user
        const adminExists = await User.findOne({ where: { email: 'admin@bakery.com' } });

        if (!adminExists) {
            const hashedPassword = await bcrypt.hash('admin123', 10);
            await User.create({
                name: 'Admin',
                email: 'admin@bakery.com',
                password: hashedPassword,
                role: 'admin'
            });
            console.log('✓ Admin user created (admin@bakery.com / admin123)');
        } else {
            console.log('✓ Admin user already exists');
        }

        // Check if products already exist
        const productCount = await Product.count();

        if (productCount === 0) {
            // Create sample products
            const products = [
                {
                    name: 'Dutch Truffle Cake',
                    category: 'Cake',
                    price: 850,
                    weight: '500g',
                    image_url: 'https://placehold.co/400x400/333/fff?text=Dutch+Truffle',
                    dietary_type: 'Veg',
                    is_bestseller: true
                },
                {
                    name: 'Fresh Fruit Pastry',
                    category: 'Pastry',
                    price: 150,
                    weight: '1pc',
                    image_url: 'https://placehold.co/400x400/eee/333?text=Fruit+Pastry',
                    dietary_type: 'Veg',
                    is_bestseller: false
                },
                {
                    name: 'Walnut Brownie',
                    category: 'Brownie',
                    price: 120,
                    weight: '1pc',
                    image_url: 'https://placehold.co/400x400/5c3a21/fff?text=Brownie',
                    dietary_type: 'Eggless',
                    is_bestseller: true
                },
                {
                    name: 'Chicken Puff',
                    category: 'Savoury',
                    price: 90,
                    weight: '1pc',
                    image_url: 'https://placehold.co/400x400/f5deb3/333?text=Puff',
                    dietary_type: 'Non-Veg',
                    is_bestseller: false
                },
                {
                    name: 'Red Velvet Cake',
                    category: 'Cake',
                    price: 900,
                    weight: '500g',
                    image_url: 'https://placehold.co/400x400/990000/fff?text=Red+Velvet',
                    dietary_type: 'Veg',
                    is_bestseller: false
                },
                {
                    name: 'Assorted Cookie Box',
                    category: 'Gifting',
                    price: 550,
                    weight: '300g',
                    image_url: 'https://placehold.co/400x400/d4af37/fff?text=Cookies',
                    dietary_type: 'Eggless',
                    is_bestseller: true
                },
                {
                    name: 'Hazelnut Crunch',
                    category: 'Cake',
                    price: 950,
                    weight: '500g',
                    image_url: 'https://placehold.co/400x400/654321/fff?text=Hazelnut',
                    dietary_type: 'Veg',
                    is_bestseller: true
                },
                {
                    name: 'Blueberry Cheesecake',
                    category: 'Pastry',
                    price: 180,
                    weight: '1pc',
                    image_url: 'https://placehold.co/400x400/4b0082/fff?text=Cheesecake',
                    dietary_type: 'Veg',
                    is_bestseller: false
                },
                {
                    name: 'Festive Hamper',
                    category: 'Gifting',
                    price: 1200,
                    weight: 'Set',
                    image_url: 'https://placehold.co/400x400/ff9900/fff?text=Hamper',
                    dietary_type: 'Veg',
                    is_bestseller: true
                },
                {
                    name: 'Macaron Box (6pc)',
                    category: 'Gifting',
                    price: 450,
                    weight: 'Box',
                    image_url: 'https://placehold.co/400x400/ff69b4/fff?text=Macarons',
                    dietary_type: 'Eggless',
                    is_bestseller: false
                },
                {
                    name: 'Chocolate Truffle Box',
                    category: 'Gifting',
                    price: 350,
                    weight: '200g',
                    image_url: 'https://placehold.co/400x400/000/fff?text=Truffles',
                    dietary_type: 'Veg',
                    is_bestseller: false
                },
                {
                    name: 'Veg Cheese Burger',
                    category: 'Savoury',
                    price: 110,
                    weight: '1pc',
                    image_url: 'https://placehold.co/400x400/008000/fff?text=Burger',
                    dietary_type: 'Veg',
                    is_bestseller: false
                }
            ];

            await Product.bulkCreate(products);
            console.log(`✓ ${products.length} products created`);
        } else {
            console.log(`✓ ${productCount} products already exist`);
        }

        console.log('\n✓ Database seeding complete!');
        process.exit(0);
    } catch (error) {
        console.error('✗ Seeding error:', error);
        process.exit(1);
    }
};

seedData();
