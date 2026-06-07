# ⚡ Quick Start Guide (5 Minutes)

## 🎯 Your React Project is Ready!

You have a **complete, production-ready React + Tailwind CSS website** with:
- ✅ 6 fully developed pages
- ✅ Google Sheets form integration
- ✅ Responsive mobile design
- ✅ All images from Figma
- ✅ Professional styling
- ✅ Zero build errors

---

## 🚀 Start in 3 Steps

### Step 1: Download Node.js (if not installed)
👉 Go to [nodejs.org](https://nodejs.org/) and download the LTS version
- Node.js includes npm (Node Package Manager)
- Takes 2 minutes to install

### Step 2: Open Terminal in Project Folder
```bash
# Navigate to your project
cd artisan-bakery

# Install all dependencies
npm install
```
⏱️ This takes 2-3 minutes (downloads packages)

### Step 3: Start the Server
```bash
npm start
```
✅ Opens automatically at `http://localhost:3000`

---

## 📄 What You Have

| File | Purpose |
|------|---------|
| `src/pages/Home.jsx` | Home page with all sections |
| `src/pages/Menu.jsx` | Product menu page |
| `src/pages/Provenance.jsx` | Ingredient sourcing page |
| `src/pages/SpecialOffers.jsx` | Promotions & offers page |
| `src/pages/Reviews.jsx` | Customer reviews page |
| `src/pages/FAQ.jsx` | FAQ page with 20+ questions |
| `src/components/Header.jsx` | Navigation header |
| `src/components/Footer.jsx` | Footer section |
| `src/components/OrderForm.jsx` | Contact form (Google Sheets) |
| `tailwind.config.js` | Color & font configuration |
| `Code.gs` | Google Apps Script (already deployed) |

---

## 🔗 Navigation Links

Click these in the header to navigate:
- **Logo** → Home
- **OUR MENU** → Menu page
- **PROVENANCE** → Ingredient sourcing
- **SPECIAL OFFERS** → Promotions
- **REVIEWS** → Customer testimonials
- **FAQ** → Frequently asked questions
- **ORDER NOW** button → Scrolls to form

---

## ✉️ Test the Form

1. Go to home page
2. Scroll down to "Let's Bake Something Special"
3. Fill in:
   - **Name**: John Doe
   - **Email**: john@example.com
   - **Phone**: 555-1234
4. Click "REQUEST MY ORDER"
5. See success message ✅
6. Check your Google Sheet → Data was saved!

---

## 📱 Test Mobile Design

1. Open browser DevTools: `F12` or `Right-click → Inspect`
2. Click device icon (top-left corner)
3. Toggle device type: `Ctrl+Shift+M`
4. See hamburger menu on mobile

---

## 🎨 Customization Examples

### Change Company Name
**File**: `src/components/Header.jsx`
```javascript
// Line 37 - Change this:
<h1>L'Artisan Boutique</h1>
// To your company name
```

### Change Colors
**File**: `tailwind.config.js`
```javascript
colors: {
  'cream': '#fff8f5',    // Background color
  'dark-brown': '#110402', // Text color
  'tan': '#b37a55',      // Accent color
}
```

### Update Products
**File**: `src/pages/Menu.jsx`
```javascript
// Edit the menuCategories array
const menuCategories = [
  {
    name: 'Your Category',
    items: [
      { name: 'Product Name', price: '$XX', desc: 'Description' }
    ]
  }
];
```

### Change Images
**File**: `src/pages/Home.jsx`
```javascript
const IMAGES = {
  hero: 'YOUR_IMAGE_URL',
  cakes: 'YOUR_IMAGE_URL',
  // ... more images
};
```

---

## 🚀 Deploy to the Internet

### Option 1: Netlify (FREE, Easiest)

1. **Build the project**:
   ```bash
   npm run build
   ```
   Creates a `build/` folder

2. **Upload to Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Sign up (free)
   - Drag & drop the `build/` folder
   - Done! ✅ Your site is live

   **Your URL**: `https://your-site-name.netlify.app`

### Option 2: Vercel (Also FREE)

1. **Sign up** at [vercel.com](https://vercel.com)
2. **Import project** from GitHub
3. **Deploy** - automatic
4. Your site is live instantly

### Option 3: Traditional Hosting (Bluehost, GoDaddy, etc.)

1. **Build**: `npm run build`
2. **Upload** `build/` folder via FTP
3. **Ask hosting provider** to configure for React SPA

---

## ❓ Common Issues

### Issue: "npm command not found"
**Fix**: Install [Node.js](https://nodejs.org/)

### Issue: Port 3000 already in use
**Fix**: 
```bash
npm start -- --port 3001
```

### Issue: Images not loading
**Fix**: Figma CDN URLs expire after 7 days
- Download images from Figma
- Save to `public/images/` folder
- Update URLs in components

### Issue: Form not submitting
**Fix**: Check that Google Apps Script URL is correct in `src/components/OrderForm.jsx`

---

## 📚 File Locations

```
artisan-bakery/
├── src/
│   ├── pages/           ← Edit page content here
│   ├── components/      ← Edit header/footer here
│   └── index.css        ← Global styles
├── tailwind.config.js   ← Change colors/fonts
├── public/              ← Add images here
└── package.json         ← Dependencies
```

---

## 🛠️ Useful Commands

| Command | Does |
|---------|------|
| `npm start` | Start dev server (localhost:3000) |
| `npm run build` | Create production build |
| `npm test` | Run tests |
| `Ctrl+C` | Stop dev server |
| `F12` | Open browser DevTools |
| `Ctrl+Shift+M` | Toggle mobile view |

---

## ✅ Pre-Deployment Checklist

- [ ] All pages load without errors
- [ ] Navigation works (all links clickable)
- [ ] Form submits successfully
- [ ] Mobile design looks good (test on F12)
- [ ] Images display properly
- [ ] No console errors (F12 → Console tab)
- [ ] Google Sheet receives form data
- [ ] Company name is updated (if needed)

---

## 📞 Support Resources

| Topic | Where to Find |
|-------|---------------|
| Setup help | Read `SETUP_GUIDE.md` |
| Full docs | Read `README.md` |
| File structure | Read `FILE_TREE.txt` |
| Project overview | Read `PROJECT_SUMMARY.md` |
| Code comments | Open any `.jsx` file |

---

## 🎯 What's Next?

1. ✅ **Read** `PROJECT_SUMMARY.md` (quick overview)
2. ✅ **Follow** `SETUP_GUIDE.md` (detailed setup)
3. ✅ **Run** `npm install && npm start`
4. ✅ **Customize** content, colors, images
5. ✅ **Test** all pages and form
6. ✅ **Deploy** to Netlify/Vercel
7. ✅ **Share** your live website!

---

## 🎉 You're All Set!

Your React website is:
- ✅ Fully functional
- ✅ Mobile responsive
- ✅ Form integrated
- ✅ Design complete
- ✅ Ready to customize
- ✅ Ready to deploy

**Happy coding! 🚀**

---

**Questions?** Check the documentation files or review the code comments in each file.

**Next Step**: Run `npm install` and `npm start` now!
