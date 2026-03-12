const sequelize = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const Review = require('./models/Review');

const syncDatabase = async () => {
    try {
        console.log('Starting database synchronization...');

        // Test connection
        await sequelize.authenticate();
        console.log('✓ Database connection established');

        // Sync all models
        await sequelize.sync({ force: false }); // Use {force: true} to drop tables first

        console.log('✓ All models synchronized successfully');
        console.log('\nTables created:');
        console.log('  - Users');
        console.log('  - Products');
        console.log('  - Orders');
        console.log('  - Reviews');

        console.log('\n✓ Database setup complete!');
        process.exit(0);
    } catch (error) {
        console.error('✗ Database sync error:', error);
        process.exit(1);
    }
};

syncDatabase();
