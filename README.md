# DECSI Microfinance Website

A modern, multi-language financial services website built with React, Vite, and Tailwind CSS.

## Features

- **Multi-language Support**: English and Amharic (አማርኛ) language support with easy switching
- **Modern UI**: Built with Tailwind CSS and Framer Motion animations
- **Responsive Design**: Fully responsive across all devices
- **Payment Services**: Instant transfers, bill payments, airtime & data purchase
- **Loan Products**: 9 different loan types including agricultural, medical, education, and business loans
- **Account Management**: View balances, transaction history, and statements
- **Secure**: Advanced encryption and two-factor authentication

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **i18next** - Internationalization framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
cd decsimfi-app
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Deployment to Vercel

1. Install Vercel CLI (if not already installed)
```bash
npm install -g vercel
```

2. Deploy to Vercel
```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

## Project Structure

```
decsimfi-app/
├── src/
│   ├── components/
│   │   ├── layout/          # Navbar, Footer
│   │   ├── home/            # Hero section
│   │   ├── features/        # Feature cards
│   │   ├── loans/           # Loan cards
│   │   └── common/          # Reusable components
│   ├── pages/               # Page components
│   │   ├── Home.jsx
│   │   ├── Features.jsx
│   │   ├── Loans.jsx
│   │   ├── About.jsx
│   │   ├── FAQ.jsx
│   │   ├── Contact.jsx
│   │   └── Download.jsx
│   ├── i18n/                # Internationalization
│   │   ├── locales/
│   │   │   ├── en.json      # English translations
│   │   │   └── am.json      # Amharic translations
│   │   └── index.js
│   ├── App.jsx              # Main app component with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── tailwind.config.js       # Tailwind configuration
├── vercel.json              # Vercel deployment config
└── package.json
```

## Pages

- **Home** - Hero section, features overview, loan products
- **Features** - Detailed features and services
- **Loans** - All 9 loan products with descriptions
- **About** - Company information, mission, vision, values
- **FAQ** - Frequently asked questions
- **Contact** - Contact form and information
- **Download** - Mobile app download page

## Language Support

The application supports:
- **English (en)** - Default language
- **Amharic (am)** - አማርኛ

Switch languages using the globe icon in the navigation bar.

## Backend Requirements

For full functionality, you'll need to set up backend services for:

1. **Contact Form**: POST endpoint to handle form submissions
2. **Loan Applications**: API to process loan applications
3. **User Authentication**: For account management features
4. **Transaction Processing**: For payment features

### Recommended Backend Setup (Google Cloud)

- **Cloud Functions** or **Cloud Run** for API endpoints
- **Firestore** or **Cloud SQL** for database
- **Cloud Storage** for document uploads
- **Firebase Authentication** for user auth
- **SendGrid** or similar for email notifications

### Example API Endpoints Needed

```
POST /api/contact           # Contact form submission
POST /api/loans/apply       # Loan application
POST /api/auth/register     # User registration
POST /api/auth/login        # User login
GET  /api/account/balance   # Get account balance
GET  /api/transactions      # Get transaction history
POST /api/transfer          # Money transfer
POST /api/bills/pay         # Bill payment
POST /api/airtime/purchase  # Airtime purchase
```

## Customization

### Colors

Edit the color scheme in tailwind.config.js:

```javascript
colors: {
  primary: '#f2525a',    // Main brand color
  secondary: '#02112e',  // Dark blue
  dark: '#0b1b43',       // Footer background
  text: '#223645',       // Text color
}
```

### Content

Update translations in:
- src/i18n/locales/en.json - English
- src/i18n/locales/am.json - Amharic

## License

Copyright © 2026 DECSI Microfinance. All rights reserved.

## Contact

For questions or support, contact:
- Email: info@decsimfi.com
- Phone: +251 123 456 789
- Address: Mekelle, Tigray, Ethiopia
