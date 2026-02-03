# 12th Commerce Study Platform

A complete web application for selling organized educational content to 12th standard Commerce students. Students pay ₹99 one-time to access organized YouTube playlists for their subjects.

## 🎯 Features

- **Landing Page** with hero section, features showcase, and pricing
- **Authentication** using Firebase (Email/Password)
- **Payment Integration** with Razorpay (₹99 one-time)
- **Dashboard** with subject-wise organization
- **Subject Pages** with video listings, search, and filters
- **Admin Panel** for managing videos and viewing statistics
- **Mobile Responsive** design with modern UI

## 🏗️ Tech Stack

- **Frontend**: React.js + Vite
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Authentication + Firestore)
- **Payment**: Razorpay
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## 📁 Project Structure

```
study-platform/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── SignupPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── PaymentPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── SubjectPage.jsx
│   │   └── AdminPage.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── config/
│   │   ├── firebase.js
│   │   └── razorpay.js
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── scripts/
│   ├── importData.js
│   └── package.json
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase account
- Razorpay account

### 1. Clone and Install

```bash
cd study-platform
npm install
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication** → Email/Password
4. Create **Firestore Database** (start in test mode)
5. Get your Firebase config from Project Settings

### 3. Razorpay Setup

1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Sign up and get your API keys
3. Enable payment methods

### 4. Environment Variables

Create a `.env` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
VITE_RAZORPAY_KEY_SECRET=your_key_secret

VITE_ADMIN_EMAIL=admin@yourdomain.com
VITE_ADMIN_PASSWORD=your_secure_password
```

### 5. Import Data to Firestore

```bash
cd scripts
npm install
# Place your serviceAccountKey.json and Excel file here
npm run import
```

**To get serviceAccountKey.json:**
1. Firebase Console → Project Settings → Service Accounts
2. Click "Generate New Private Key"
3. Save as `serviceAccountKey.json` in scripts folder

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📊 Database Structure

### Firestore Collections

#### users
```javascript
{
  name: "John Doe",
  email: "john@example.com",
  phone: "9876543210",
  class: "12th Commerce",
  hasAccess: false,
  isAdmin: false,
  paymentId: "pay_xxxxx", // After payment
  paymentDate: "2024-01-01T00:00:00Z",
  createdAt: "2024-01-01T00:00:00Z"
}
```

#### videos
```javascript
{
  subject: "Mathematics",
  chapterTopic: "Relations and Functions",
  contentType: "One Shot",
  shortTitle: "Relations One Shot",
  playlistLink: "https://youtube.com/playlist?list=...",
  videoLink: "https://youtube.com/watch?v=...",
  createdAt: "2024-01-01T00:00:00Z"
}
```

## 🔒 Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow create: if request.auth != null;
      allow update: if request.auth != null && 
                      (request.auth.uid == userId || 
                       get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true);
    }
    
    // Videos collection
    match /videos/{videoId} {
      allow read: if request.auth != null && 
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.hasAccess == true;
      allow write: if request.auth != null && 
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }
  }
}
```

## 🎨 Key Features Implementation

### Payment Flow
1. User signs up → Creates user in Firestore with `hasAccess: false`
2. User redirected to payment page
3. Razorpay payment integration
4. On success → Update user `hasAccess: true`
5. Redirect to dashboard

### Admin Access
To make a user admin:
```javascript
// In Firestore Console
users/{userId} → Edit document → Add field
isAdmin: true
```

### Protected Routes
- Dashboard: Requires authentication + `hasAccess: true`
- Admin: Requires authentication + `isAdmin: true`
- Payment: Requires authentication only

## 📱 Mobile Responsive

- Mobile-first design
- Hamburger menu on mobile
- Responsive grid layouts
- Touch-friendly buttons
- Optimized for all screen sizes

## 🚀 Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy

### Alternative: Netlify

```bash
npm run build
# Upload dist folder to Netlify
```

### Firebase Hosting (Optional)

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

## 🔐 Security Checklist

- ✅ Environment variables for sensitive data
- ✅ Firestore security rules
- ✅ Protected routes
- ✅ Payment verification
- ✅ HTTPS only (in production)
- ✅ Input validation
- ✅ XSS protection (React default)

## 🎯 Admin Features

- View total users, paid users, revenue
- Add new videos
- Delete videos
- View user list with payment status
- Real-time statistics

## 📧 Support

For issues or questions:
- Email: support@studyplatform.com
- Phone: +91 9876543210

## 📄 License

Proprietary - All rights reserved

## 🙏 Acknowledgments

- React + Vite for fast development
- Firebase for backend infrastructure
- Razorpay for payment gateway
- Tailwind CSS for styling
- Lucide React for icons
