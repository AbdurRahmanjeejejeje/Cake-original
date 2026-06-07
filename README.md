# L'Artisan Boutique - React + Tailwind CSS Project

A premium bakery website built with **React**, **React Router**, and **Tailwind CSS**. Features multiple pages, responsive design, and Google Apps Script integration for form submissions.

## 📋 Project Structure

```
artisan-bakery/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation component
│   │   ├── Footer.jsx          # Footer component
│   │   └── OrderForm.jsx       # Form with Google Apps Script integration
│   ├── pages/
│   │   ├── Home.jsx            # Home page (hero, menu, offers, reviews, FAQ)
│   │   ├── Menu.jsx            # Full menu page
│   │   ├── Provenance.jsx      # Ingredient sourcing page
│   │   ├── SpecialOffers.jsx   # Promotions and offers page
│   │   ├── Reviews.jsx         # Customer testimonials page
│   │   └── FAQ.jsx             # Frequently asked questions page
│   ├── App.jsx                 # Main app component with routing
│   ├── index.js                # React entry point
│   └── index.css               # Global styles
├── package.json                # Dependencies and scripts
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
└── Code.gs                     # Google Apps Script for form handling

```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   cd artisan-bakery
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

### Build for Production
```bash
npm run build
```
This creates an optimized production build in the `build/` folder.

## 📄 Pages Overview

### 1. **Home** (`/`)
- Hero section with call-to-action
- Artisanal masterpieces (bento grid with images)
- Special offer section
- Custom order form
- Achievement statistics
- Customer reviews
- FAQ section

### 2. **Menu** (`/menu`)
- Full product catalog
- Organized by categories:
  - Celebration Cakes
  - Artisan Breads
  - Fresh Pastries
  - Cookies & Biscuits
- Pricing and descriptions

### 3. **Provenance** (`/provenance`)
- Ingredient sourcing story
- Trusted supplier partnerships
- Company values and philosophy
- Direct farm information

### 4. **Special Offers** (`/special-offers`)
- Baker's Box subscription
- Wedding cake packages
- Bread Lover's Club
- Baking workshops
- Promotional cards with links

### 5. **Reviews** (`/reviews`)
- Customer testimonials
- 5-star ratings
- Verified purchase badges
- Filter by rating
- Rating summary statistics

### 6. **FAQ** (`/faq`)
- 20+ frequently asked questions
- Organized by category
- Expandable/collapsible sections
- Contact information

## 🔗 Form Integration with Google Apps Script

### OrderForm Component
The `OrderForm` component (`src/components/OrderForm.jsx`) handles form submissions:

- **Fields**: Name, Email, Phone
- **Integration**: Google Apps Script via GET request
- **Script URL**: Replace with your deployed Google Apps Script URL in `OrderForm.jsx`

```javascript
const SCRIPT_URL = 'https://script.googleapis.com/macros/d/YOUR_SCRIPT_ID/exec';
```

### How It Works
1. User fills out the form with name, email, and phone
2. Form data is sent as URL parameters to Google Apps Script
3. Script appends data to Google Sheet with timestamp
4. Sheet is automatically created with headers if it doesn't exist
5. Success message is displayed to user

### Setting Up Google Apps Script
1. Go to [Google Apps Script](https://script.google.com)
2. Create a new project
3. Paste the code from `Code.gs`
4. Deploy as Web App:
   - Click **Deploy** → **New Deployment**
   - Type: **Web App**
   - Execute as: Your Google Account
   - Who has access: **Anyone**
5. Copy the deployment URL and paste into `OrderForm.jsx`

## 🎨 Design & Styling

### Tailwind CSS Configuration
Custom color scheme in `tailwind.config.js`:
- Cream: `#fff8f5` (background)
- Dark Brown: `#110402` (text/buttons)
- Light Brown: `#f7ece5` (cards)
- Tan: `#b37a55` (accents)
- Grey Brown: `#5f5e5b` (secondary text)

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Mobile menu toggle in header

### Custom Fonts
- **Display**: EB Garamond (serif, headings)
- **Body**: DM Sans (sans-serif, text)
- Loaded from Google Fonts in `public/index.html`

## 🖼️ Image Handling

Images from Figma are referenced as constants at the top of components:

```javascript
const IMAGES = {
  hero: 'https://www.figma.com/api/mcp/asset/...',
  cakes: 'https://www.figma.com/api/mcp/asset/...',
  // ... more images
};
```

**Note**: Figma asset URLs are temporary (7-day expiration). For production, download images and store locally in `public/images/`.

## 🛣️ Navigation

Header navigation links:
- Our Menu (`/menu`)
- Provenance (`/provenance`)
- Special Offers (`/special-offers`)
- Reviews (`/reviews`)
- FAQ (`/faq`)
- Order Now (button)

All links use React Router for client-side navigation with no page reloads.

## 📱 Mobile Optimization

- Hamburger menu for mobile navigation
- Responsive grid layouts
- Touch-friendly buttons and links
- Optimized font sizes and spacing
- Mobile-first CSS approach

## 🔐 Security Considerations

- Form data sent via GET to Google Apps Script (no sensitive data in this form)
- No API keys or secrets in frontend code
- Google Apps Script validates and sanitizes input
- All external links open safely

## 🚀 Deployment Options

### Netlify (Recommended)
1. Push code to GitHub
2. Connect to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build/`
5. Deploy automatically on push

### Vercel
1. Import project
2. Configure build settings
3. Deploy with one click

### Traditional Hosting
1. Run `npm run build`
2. Upload `build/` folder to your hosting
3. Configure server for SPA (single-page application)

## 📝 Customization

### Change Colors
Edit `tailwind.config.js` theme colors

### Add New Pages
1. Create new file in `src/pages/`
2. Add route in `App.jsx`
3. Add link in `Header.jsx`

### Update Product List
Edit product arrays in respective page components

### Modify Form Fields
Edit `OrderForm.jsx` component and update Google Apps Script accordingly

## 🤝 Support

For questions or issues:
- Email: hello@artisanboutique.com
- Phone: (555) 123-4567
- Visit: 123 Baker Street, Your City

## 📄 License

This project is proprietary to L'Artisan Boutique.

---

**Last Updated**: 2024
**Version**: 1.0.0
