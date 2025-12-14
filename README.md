# Systech - Professional Engineering Services Website

A modern, production-ready multi-page website built with React 18, Vite, Tailwind CSS, and React Three Fiber. Features stunning 3D visualizations, responsive design, and optimized performance.

## 🏗️ Project Structure

This project is organized into **client** (frontend) and **server** (backend) folders:

```
systech-website/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── utils/         # Utilities & constants
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/            # Static assets
│   ├── package.json
│   └── vite.config.js
├── server/                # Backend PHP API
│   ├── config.php
│   ├── contact.php
│   ├── quote.php
│   ├── newsletter.php
│   ├── database.sql
│   └── README.md
├── README.md              # This file
├── DEPLOYMENT.md
└── QUICKSTART.md
```

## 🚀 Quick Start

### Frontend (Client)

```bash
# Navigate to client folder
cd client

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` in your browser! 🎉

### Backend (Server)

See `server/README.md` for PHP backend setup instructions.

## 📋 Features

- **6 Pages**: Home, Services, Portfolio, About, Contact, Blog
- **3D Interactive Elements**: Globe with IoT nodes, PCB viewer, Robot arm demo
- **Fully Responsive**: Mobile-first design with Tailwind CSS
- **Production-Ready**: Optimized builds, lazy loading, code splitting
- **SEO Optimized**: React Helmet for meta tags
- **Performance**: Lighthouse 95+ score target

## 🛠️ Development

### Frontend Commands

```bash
cd client

# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Check for issues
npm run format       # Format code
```

### Project Scripts Explained

- `npm run dev` - Starts Vite development server with hot reload
- `npm run build` - Creates optimized production build in `dist/`
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality
- `npm run format` - Format code with Prettier

## 📦 Tech Stack

**Frontend:**
- React 18
- Vite
- React Router 6
- Tailwind CSS
- React Three Fiber + Drei
- Framer Motion
- React Hook Form
- Lucide Icons

**Backend:**
- PHP 7.4+
- MySQL
- RESTful API

## 🌐 Deployment

### Deploy Frontend to Hostinger

1. **Build the project**
   ```bash
   cd client
   npm run build
   ```

2. **Upload to Hostinger**
   - Upload contents of `client/dist/` to `public_html/`
   - Upload `client/public/.htaccess` to `public_html/`

3. **Done!** Your site is live.

**Detailed deployment guide:** See `DEPLOYMENT.md`

### Deploy Backend to Hostinger

1. Upload `server/` files to `public_html/api/`
2. Create MySQL database in Hostinger panel
3. Import `server/database.sql`
4. Update `server/config.php` with credentials

**Detailed backend guide:** See `server/README.md`

## 📚 Documentation

- **README.md** (this file) - Project overview
- **QUICKSTART.md** - Get started in 5 minutes
- **DEPLOYMENT.md** - Detailed deployment instructions
- **client/README.md** - Frontend documentation (to be created)
- **server/README.md** - Backend API documentation

## 🎨 Customization

### Update Company Info

Edit `client/src/utils/constants.js`:
```javascript
export const COMPANY_INFO = {
  name: 'Systech',
  email: 'info@systech.in',
  phone: '+91-XXXX-XXXXXX',
  address: 'Bangalore, Karnataka, India',
  // ... etc
}
```

### Change Colors

Edit `client/tailwind.config.js`:
```javascript
colors: {
  primary: {
    DEFAULT: '#1e3a8a',  // Your primary color
    dark: '#1e40af',
    light: '#3b82f6'
  }
}
```

### Add New Pages

1. Create page component in `client/src/pages/NewPage.jsx`
2. Add route in `client/src/App.jsx`
3. Add navigation link in `client/src/utils/constants.js`

## 🔍 Testing

### Test Frontend

```bash
cd client
npm run dev
```

Then test:
- All 6 pages load correctly
- Navigation works
- 3D elements render
- Forms validate
- Responsive design on mobile

### Test Backend

After deploying PHP files:
```bash
# Test contact form
curl -X POST https://yourdomain.com/api/contact.php \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","projectType":"iot","message":"Test message with sufficient length"}'
```

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

### Frontend Issues

**Port 3000 in use:**
```bash
npm run dev -- --port 3001
```

**Dependencies errors:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Build errors:**
- Check browser console (F12)
- Ensure all imports are correct
- Run `npm run lint` to check for issues

### Backend Issues

**CORS errors:**
- Update `ALLOWED_ORIGINS` in `server/config.php`

**Database connection failed:**
- Check credentials in `server/config.php`
- Verify database exists in phpMyAdmin

## 📄 License

This project is proprietary software for Systech.

## 🤝 Support

- Email: info@systech.in
- Documentation: See docs folder

## 🎯 Roadmap

- [ ] Add CMS integration
- [ ] Implement blog search
- [ ] Multi-language support
- [ ] CRM integration
- [ ] Analytics dashboard

---

**Built with ❤️ by Systech Engineering Team**
