const mysql = require('mysql2');
const dotenv = require('dotenv');
dotenv.config();

console.log(`Attempting connection with:
User: ${process.env.DB_USER}
Host: ${process.env.DB_HOST}
Password: ${process.env.DB_PASSWORD ? '******' : '(empty)'}
`);

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

connection.connect((err) => {
    if (err) {
        console.error('Authentication Failed:', err.message);
    } else {
        console.log('Authentication Successful! Now checking for database...');

        connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`, (err, results) => {
            if (err) {
                console.error('Error creating database:', err.message);
            } else {
                console.log(`Database '${process.env.DB_NAME}' ensured/created.`);
            }
            connection.end();
        });
    }
});
