# 🎓 SOCMACS - School of Commerce, Management & Computer Studies

A modern, responsive website for SOCMACS, a premier educational institute in India. Built with React, Vite, Tailwind CSS, and Framer Motion for a seamless user experience.

**Live URL**: https://socmacs.edu.in

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Available Pages](#available-pages)
- [Design System](#design-system)
- [Development](#development)
- [Building for Production](#building-for-production)
- [Contributing](#contributing)

---

## 🎯 Project Overview

SOCMACS website redesign focuses on modernizing the institution's online presence with:
- ✨ Modern, engaging UI/UX design
- 📱 Fully responsive across all devices
- 🎨 Vibrant color scheme and smooth animations
- 🚀 Fast performance with Vite
- ♿ Clean, semantic HTML structure

The website serves as a comprehensive platform for prospective students to learn about SOCMACS, explore academic programs, understand campus life, and submit admission applications.

---

## ✨ Features

### Core Features
- **Modern Hero Section** - Eye-catching homepage with background imagery and animations
- **Admission Form** - Complete multi-section form for student applications
- **Program Showcase** - Detailed information about BCA, B.Com, M.Com, and MBA programs
- **About Section** - Comprehensive institutional information with mission, vision, and values
- **Navigation** - Responsive header with mobile-friendly menu
- **Smooth Animations** - Scroll-triggered animations and transitions throughout

### Specific Pages
1. **Home** - Welcome page with CTAs and key information
2. **About** - Institution details, achievements, and core values
3. **Programs** - Academic offerings with detailed descriptions
4. **Admissions** - Multi-section admission form
5. **Scholarships** - Scholarship information
6. **Contact** - Contact form and information
7. **Login** - User login page

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 | UI Component Library |
| Vite 8 | Fast Build Tool & Dev Server |
| React Router v7 | Client-side Routing |
| Tailwind CSS v4 | Utility-first Styling |
| Framer Motion | Animation Library |
| Lucide React | Icon Library |
| React Icons | Additional Icons |

---

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Setup Steps

1. **Clone/Open the Repository**
   ```bash
   cd c:\Users\files\socmacs
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   
   The app will be available at: `http://localhost:5173`

4. **Build for Production**
   ```bash
   npm run build
   ```

5. **Preview Built Version**
   ```bash
   npm run preview
   ```

---

## 📁 Project Structure

```
socmacs/
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Navigation bar with responsive menu
│   │   └── Footer.jsx           # Footer component
│   ├── pages/
│   │   ├── home.jsx             # Homepage with hero section
│   │   ├── About.jsx            # Institution information
│   │   ├── Programs.jsx         # Academic programs showcase
│   │   ├── apply.jsx            # Admission form
│   │   ├── Scholarships.jsx     # Scholarship information
│   │   ├── ContactUs.jsx        # Contact page
│   │   ├── Login.jsx            # Login page
│   │   ├── CounterSection.jsx   # Statistics section
│   │   ├── Opportunities.jsx    # Campus features
│   │   ├── FeatureSection.jsx   # Why choose SOCMACS
│   │   └── Scholarshipcard.jsx  # Scholarship cards
│   ├── assets/
│   │   └── cat.json             # Asset data
│   ├── App.jsx                  # Main app component & routing
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── public/                      # Static assets
├── package.json                 # Dependencies & scripts
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── eslint.config.js            # ESLint configuration
└── README.md                   # Project documentation
```

---

## 📄 Available Pages

### 1. **Home Page** (`/`)
- Hero section with CTA buttons
- Statistics counter
- Campus features showcase
- Why Choose SOCMACS section
- Feature highlights

### 2. **About Page** (`/about`)
- Mission & Vision statements
- Institution statistics
- Core values (Innovation, Inclusivity, Global Focus, Excellence)
- Achievements section
- Institutional history

### 3. **Programs Page** (`/programs`)
- 4 academic programs with cards
- Program details (duration, placements, highlights)
- Facilities section (Labs, Faculty, Certifications, Internships)
- Call-to-action buttons

### 4. **Admission Form** (`/apply`)
- Personal Details section
- Guardian Information
- Academic Background
- Motivation Statement
- Form validation
- Success confirmation

### 5. **Scholarships Page** (`/scholarships`)
- Scholarship information and options
- Application benefits

### 6. **Contact Page** (`/contact`)
- Contact form
- Contact information
- Location details

---

## 🎨 Design System

### Color Palette
```
Primary Blue: #2563eb
Dark Blue: #1e40af
Cyan Accent: #06b6d4
Light Blue Gradient: from-blue-50 to-blue-100
Success Green: #10b981
```

### Typography
- **Headings**: Bold, large sizes (text-4xl to text-6xl)
- **Body Text**: Regular weight, good contrast ratio
- **Labels**: Medium weight, smaller sizes

### Spacing
- **Section Padding**: py-16 to py-20
- **Horizontal Padding**: px-4 (mobile) to px-8 (desktop)
- **Gap Between Elements**: gap-6 to gap-8

### Components
- **Cards**: Rounded corners (rounded-xl to rounded-3xl), borders, shadows
- **Buttons**: Gradient backgrounds, smooth hover effects
- **Forms**: Rounded inputs with focus states, clear labels
- **Navigation**: Fixed header with smooth scroll effects

### Animations
- **Entrance**: Fade-in and slide-up effects
- **Scroll Triggers**: Elements animate when they come into view
- **Hover States**: Scale and color transitions
- **Transitions**: 0.3s to 0.8s duration for smooth effects

---

## 🚀 Development

### Available Commands

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run ESLint
npm run lint
```

### Development Workflow

1. **Create/Modify Components** in `src/pages/` or `src/components/`
2. **Update Styles** using Tailwind CSS classes
3. **Add Animations** using Framer Motion
4. **Test in Browser** at `http://localhost:5175`
5. **Hot Reload** automatically updates changes

### Useful Tips

- **Tailwind Classes**: Use responsive prefixes (sm:, md:, lg:)
- **Animations**: Use `whileInView` for scroll-triggered animations
- **Icons**: Import from `lucide-react` or `react-icons`
- **Routing**: Use `useNavigate()` hook for programmatic navigation

---

## 🏗️ Building for Production

### Build Process

```bash
# Create optimized production build
npm run build

# Build outputs to: dist/
```

### Before Deployment

1. ✅ Test all pages in production build
2. ✅ Check responsive design on all device sizes
3. ✅ Validate forms and submissions
4. ✅ Test navigation and routing
5. ✅ Verify all images and assets load correctly
6. ✅ Check accessibility (alt text, ARIA labels)

### Deployment

Deploy the `dist/` folder to your hosting provider (Vercel, Netlify, GitHub Pages, etc.)

---

## 📊 Performance

- **Vite**: Fast cold start and HMR (Hot Module Replacement)
- **Code Splitting**: Automatic chunk splitting for optimal loading
- **Tree Shaking**: Unused code is removed in production
- **Lazy Loading**: Components can be lazy-loaded with React.lazy()
- **Tailwind Purging**: Unused CSS is removed in production

---

## 🔧 Configuration Files

### `vite.config.js`
- Vite configuration and plugins
- Build optimization settings

### `tailwind.config.js`
- Custom Tailwind colors and extensions
- Font customization

### `eslint.config.js`
- Code quality rules
- Style guidelines

---

## 📱 Browser Support

- ✅ Chrome (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)
- ✅ Mobile Browsers (iOS Safari, Chrome Mobile)

---

## 🎯 Roadmap / Pending Tasks

- [ ] Campus Life page (infrastructure showcase, student activities, hostel amenities)
- [ ] Enhanced Scholarships page
- [ ] Contact form backend integration
- [ ] Application form email notifications
- [ ] Student testimonials section
- [ ] Virtual campus tour
- [ ] Blog/News section
- [ ] Event calendar

---

## 👥 Team & Credits

**Project**: SOCMACS Website Redesign  
**Institute**: School of Commerce, Management & Computer Studies  
**Design Philosophy**: Modern, Student-Focused, Responsive

---

## 📞 Support & Contact

For issues, questions, or feedback:
- **Website**: https://socmacs.edu.in
- **Email**: admissions@socmacs.edu.in
- **Phone**: [Contact Number]

---

## 📄 License

This project is the property of SOCMACS and is protected by copyright.

---

## 🚀 Quick Start Checklist

- [ ] Clone/open repository
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Open `http://localhost:5173` in browser
- [ ] Test all pages and features
- [ ] Make changes and see hot reload
- [ ] Build with `npm run build` when ready

---

**Last Updated**: April 10, 2026  
**Happy Coding! 🎓**

