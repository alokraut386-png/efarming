const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('.'));

// Database setup
const db = new sqlite3.Database('./database.sqlite');

// Initialize database tables
db.serialize(() => {
    // Products table
    db.run(`CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        price REAL NOT NULL,
        category TEXT NOT NULL,
        image_url TEXT,
        stock INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Contact messages table
    db.run(`CREATE TABLE IF NOT EXISTS contact_messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        first_name TEXT NOT NULL,
        last_name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT,
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Orders table
    db.run(`CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_name TEXT NOT NULL,
        customer_email TEXT NOT NULL,
        customer_phone TEXT,
        total_amount REAL NOT NULL,
        items TEXT NOT NULL,
        status TEXT DEFAULT 'pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Insert sample products
    const products = [
        {
            name: 'Premium Rice Seeds',
            description: 'High-yield, disease-resistant rice seeds for optimal harvest.',
            price: 450,
            category: 'seeds',
            image_url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
            stock: 100
        },
        {
            name: 'Drip Irrigation Kit',
            description: 'Complete drip irrigation system for efficient water management.',
            price: 2500,
            category: 'tools',
            image_url: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
            stock: 50
        },
        {
            name: 'Organic Compost',
            description: 'Nutrient-rich organic compost for healthy soil and plants.',
            price: 180,
            category: 'fertilizers',
            image_url: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
            stock: 200
        },
        {
            name: 'Cattle Feed',
            description: 'Nutritionally balanced feed for healthy livestock growth.',
            price: 320,
            category: 'livestock',
            image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
            stock: 150
        },
        {
            name: 'Wheat Seeds',
            description: 'High-quality wheat seeds for winter cultivation.',
            price: 380,
            category: 'seeds',
            image_url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
            stock: 80
        },
        {
            name: 'Hand Tools Set',
            description: 'Complete set of essential hand tools for farming.',
            price: 1500,
            category: 'tools',
            image_url: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
            stock: 30
        },
        {
            name: 'NPK Fertilizer',
            description: 'Balanced NPK fertilizer for optimal plant growth.',
            price: 250,
            category: 'fertilizers',
            image_url: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
            stock: 120
        },
        {
            name: 'Poultry Feed',
            description: 'High-protein feed for healthy poultry growth.',
            price: 450,
            category: 'livestock',
            image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
            stock: 90
        }
    ];

    // Check if products already exist
    db.get("SELECT COUNT(*) as count FROM products", (err, row) => {
        if (row.count === 0) {
            const stmt = db.prepare("INSERT INTO products (name, description, price, category, image_url, stock) VALUES (?, ?, ?, ?, ?, ?)");
            products.forEach(product => {
                stmt.run(product.name, product.description, product.price, product.category, product.image_url, product.stock);
            });
            stmt.finalize();
        }
    });
});

// Email configuration
const transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER || 'your-email@gmail.com',
        pass: process.env.EMAIL_PASS || 'your-app-password'
    }
});

// Routes

// Get all products
app.get('/api/products', (req, res) => {
    const { category, search, minPrice, maxPrice } = req.query;
    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (category) {
        query += ' AND category = ?';
        params.push(category);
    }

    if (search) {
        query += ' AND (name LIKE ? OR description LIKE ?)';
        params.push(`%${search}%`, `%${search}%`);
    }

    if (minPrice) {
        query += ' AND price >= ?';
        params.push(minPrice);
    }

    if (maxPrice) {
        query += ' AND price <= ?';
        params.push(maxPrice);
    }

    query += ' ORDER BY created_at DESC';

    db.all(query, params, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Get single product
app.get('/api/products/:id', (req, res) => {
    const { id } = req.params;
    db.get('SELECT * FROM products WHERE id = ?', [id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (!row) {
            res.status(404).json({ error: 'Product not found' });
            return;
        }
        res.json(row);
    });
});

// Submit contact form
app.post('/api/contact', (req, res) => {
    const { firstName, lastName, email, phone, subject, message } = req.body;

    if (!firstName || !lastName || !email || !subject || !message) {
        return res.status(400).json({ error: 'All required fields must be filled' });
    }

    // Save to database
    db.run(
        'INSERT INTO contact_messages (first_name, last_name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?, ?)',
        [firstName, lastName, email, phone, subject, message],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }

            // Send email notification
            const mailOptions = {
                from: process.env.EMAIL_USER || 'your-email@gmail.com',
                to: 'info@bhartiyakrishi.com',
                subject: `New Contact Form Submission: ${subject}`,
                html: `
                    <h3>New Contact Form Submission</h3>
                    <p><strong>Name:</strong> ${firstName} ${lastName}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
                    <p><strong>Subject:</strong> ${subject}</p>
                    <p><strong>Message:</strong></p>
                    <p>${message}</p>
                `
            };

            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    console.log('Email error:', error);
                } else {
                    console.log('Email sent:', info.response);
                }
            });

            res.json({ message: 'Message sent successfully!', id: this.lastID });
        }
    );
});

// Create order
app.post('/api/orders', (req, res) => {
    const { customerName, customerEmail, customerPhone, items, totalAmount } = req.body;

    if (!customerName || !customerEmail || !items || !totalAmount) {
        return res.status(400).json({ error: 'All required fields must be filled' });
    }

    db.run(
        'INSERT INTO orders (customer_name, customer_email, customer_phone, total_amount, items) VALUES (?, ?, ?, ?, ?)',
        [customerName, customerEmail, customerPhone, totalAmount, JSON.stringify(items)],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }

            // Send order confirmation email
            const mailOptions = {
                from: process.env.EMAIL_USER || 'your-email@gmail.com',
                to: customerEmail,
                subject: 'Order Confirmation - Bhartiya Krishi Seva',
                html: `
                    <h3>Thank you for your order!</h3>
                    <p>Order ID: #${this.lastID}</p>
                    <p>Total Amount: ₹${totalAmount}</p>
                    <p>We will process your order and contact you soon for delivery details.</p>
                    <p>Thank you for choosing Bhartiya Krishi Seva!</p>
                `
            };

            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    console.log('Email error:', error);
                } else {
                    console.log('Order confirmation email sent:', info.response);
                }
            });

            res.json({ message: 'Order created successfully!', orderId: this.lastID });
        }
    );
});

// Get orders
app.get('/api/orders', (req, res) => {
    db.all('SELECT * FROM orders ORDER BY created_at DESC', (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Newsletter subscription
app.post('/api/newsletter', (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ error: 'Email is required' });
    }

    // In a real application, you would save this to a database
    // For now, we'll just send a confirmation email
    const mailOptions = {
        from: process.env.EMAIL_USER || 'your-email@gmail.com',
        to: email,
        subject: 'Welcome to Bhartiya Krishi Seva Newsletter!',
        html: `
            <h3>Thank you for subscribing!</h3>
            <p>You will now receive our latest farming tips, product updates, and agricultural news.</p>
            <p>Best regards,<br>Bhartiya Krishi Seva Team</p>
        `
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            res.status(500).json({ error: 'Failed to subscribe to newsletter' });
            return;
        }
        res.json({ message: 'Successfully subscribed to newsletter!' });
    });
});

// Serve static files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT} to view the website`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\nShutting down server...');
    db.close((err) => {
        if (err) {
            console.error(err.message);
        }
        console.log('Database connection closed.');
        process.exit(0);
    });
});
