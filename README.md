# Bhartiya Krishi Seva - Modern Farming Solutions Website

A fully responsive, mobile-friendly website for Bhartiya Krishi Seva, an agricultural services company founded in 2026 by Mr. Alok Raut. The website provides comprehensive agricultural solutions including knowledge services, product sales, and expert support.

## Features

### Frontend
- **Responsive Design**: Mobile-first approach with Bootstrap 5
- **Modern UI**: Clean, professional design with green agriculture theme
- **Interactive Elements**: Smooth scrolling, hover effects, and animations
- **Shopping Cart**: Full e-commerce functionality with cart management
- **Image Gallery**: Responsive gallery with lightbox effect
- **Contact Forms**: Functional contact and newsletter subscription forms
- **SEO Optimized**: Proper meta tags and semantic HTML

### Backend
- **Node.js + Express**: Lightweight server for API endpoints
- **SQLite Database**: Local database for products, orders, and messages
- **Email Integration**: Automated email notifications using Nodemailer
- **RESTful API**: Clean API endpoints for frontend integration

## Pages

1. **Homepage** - Company introduction and service overview
2. **About Us** - Mission, vision, team, and company story
3. **Knowledge Hub** - Farming practices, seasonal guides, government schemes
4. **Products** - Product categories and featured items
5. **Blog** - Articles and farming tips
6. **Gallery** - Image and video gallery with filtering
7. **Shop** - E-commerce page with cart functionality
8. **FAQ** - Frequently asked questions with search
9. **Contact** - Contact form and company information

## Technology Stack

### Frontend
- HTML5
- CSS3 (Custom + Bootstrap 5)
- JavaScript (ES6+)
- Bootstrap 5.3.0
- Bootstrap Icons

### Backend
- Node.js
- Express.js
- SQLite3
- Nodemailer
- CORS

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation Steps

1. **Clone or Download** the project files to your local machine

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Email Settings** (Optional)
   - Create a `.env` file in the root directory
   - Add your email credentials:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   ```

4. **Start the Server**
   ```bash
   npm start
   ```
   For development with auto-restart:
   ```bash
   npm run dev
   ```

5. **Access the Website**
   - Open your browser and go to `http://localhost:3000`
   - The website will be fully functional with all features

## Project Structure

```
bhartiya-krishi-seva/
├── index.html              # Homepage
├── about.html              # About Us page
├── knowledge.html          # Knowledge Hub page
├── products.html           # Products page
├── blog.html               # Blog page
├── gallery.html            # Gallery page
├── shop.html               # E-commerce shop page
├── faq.html                # FAQ page
├── contact.html            # Contact page
├── css/
│   └── style.css           # Custom CSS styles
├── js/
│   └── script.js           # Custom JavaScript
├── server.js               # Node.js server
├── package.json            # Dependencies and scripts
├── database.sqlite         # SQLite database (created automatically)
└── README.md               # This file
```

## API Endpoints

### Products
- `GET /api/products` - Get all products (with optional filtering)
- `GET /api/products/:id` - Get single product

### Contact
- `POST /api/contact` - Submit contact form

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders

### Newsletter
- `POST /api/newsletter` - Subscribe to newsletter

## Customization

### Colors and Branding
- Primary green color: `#198754`
- Light green: `#d1e7dd`
- Dark green: `#0f5132`
- Update colors in `css/style.css` CSS variables

### Content
- Update company information in HTML files
- Modify product data in `server.js`
- Change contact information in all pages

### Images
- Replace placeholder images with actual company photos
- Update image URLs in HTML files and database

## Features in Detail

### Responsive Design
- Mobile-first approach
- Breakpoints: Mobile (576px), Tablet (768px), Desktop (992px+)
- Touch-friendly navigation and buttons

### Shopping Cart
- Add/remove products
- Quantity management
- Price calculation
- Local storage persistence
- Checkout functionality

### Contact Forms
- Form validation
- Email notifications
- Database storage
- Success/error messages

### Image Gallery
- Category filtering
- Lightbox effect
- Responsive grid layout
- Touch/swipe support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- Optimized images
- Minified CSS and JavaScript
- Lazy loading for images
- Efficient database queries
- CDN for Bootstrap and icons

## Security Features

- Input validation
- SQL injection prevention
- CORS configuration
- Email sanitization

## Deployment

### Local Development
1. Run `npm start` or `npm run dev`
2. Access at `http://localhost:3000`

### Production Deployment
1. Set up a VPS or cloud server
2. Install Node.js and dependencies
3. Configure environment variables
4. Set up reverse proxy (nginx)
5. Configure SSL certificate
6. Set up domain and DNS

## Support

For technical support or questions about the website:
- Email: info@bhartiyakrishi.com
- Phone: +91 98765 43210

## License

This project is licensed under the MIT License.

## Credits

- Bootstrap 5 for responsive framework
- Unsplash for placeholder images
- Bootstrap Icons for iconography
- Node.js community for backend libraries

---

**Bhartiya Krishi Seva** - Your Partner in Modern Farming
