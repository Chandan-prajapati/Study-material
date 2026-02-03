# Quick Start Guide

## 🎯 Overview

This guide will help you get the Study Platform up and running in 15 minutes.

## ⚡ Quick Setup (5 Steps)

### Step 1: Install Dependencies (2 min)

```bash
cd study-platform
npm install
```

### Step 2: Firebase Setup (5 min)

1. **Create Firebase Project**
   - Go to https://console.firebase.google.com/
   - Click "Add project"
   - Name: "study-platform"
   - Disable Google Analytics (optional)
   - Create project

2. **Enable Authentication**
   - Go to Authentication → Get Started
   - Enable "Email/Password"

3. **Create Firestore Database**
   - Go to Firestore Database → Create Database
   - Start in "Test mode"
   - Choose location (closest to your users)

4. **Get Configuration**
   - Go to Project Settings (gear icon)
   - Scroll to "Your apps" → Web app
   - Copy the config object

### Step 3: Razorpay Setup (3 min)

1. **Create Account**
   - Go to https://razorpay.com/
   - Sign up (Use test mode for development)

2. **Get API Keys**
   - Dashboard → Settings → API Keys
   - Generate Test Keys
   - Copy Key ID and Key Secret

### Step 4: Configure Environment (2 min)

Create `.env` file in root directory:

```env
# Firebase
VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXX
VITE_FIREBASE_AUTH_DOMAIN=study-platform-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=study-platform-xxxxx
VITE_FIREBASE_STORAGE_BUCKET=study-platform-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:xxxxxxxxxxxxx

# Razorpay (Test Keys)
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxxx
VITE_RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxx

# Admin (Change these!)
VITE_ADMIN_EMAIL=admin@example.com
VITE_ADMIN_PASSWORD=ChangeThisPassword123!
```

### Step 5: Run Application (1 min)

```bash
npm run dev
```

Open: http://localhost:3000

✅ **You're ready!**

---

## 📊 Import Sample Data (Optional)

### For Testing Without Excel File

1. **Go to Firebase Console → Firestore**

2. **Manually add a test video:**
   - Collection: `videos`
   - Document ID: Auto-generate
   - Fields:
     ```
     subject: "Mathematics"
     chapterTopic: "Relations and Functions"
     contentType: "One Shot"
     shortTitle: "Relations Complete"
     playlistLink: "https://youtube.com/playlist?list=..."
     videoLink: "https://youtube.com/watch?v=..."
     ```

### Import Full Data from Excel

```bash
cd scripts
npm install

# Download serviceAccountKey.json from Firebase:
# Firebase Console → Project Settings → Service Accounts
# → Generate New Private Key

# Place these files in scripts folder:
# - serviceAccountKey.json
# - YouTube_Playlists_Categorized.xlsx

npm run import
```

---

## 🧪 Test the Application

### 1. Test User Registration

1. Click "Get Started"
2. Fill signup form
3. Create account
4. Should redirect to payment page

### 2. Test Payment (Test Mode)

Use Razorpay test cards:
- Card: 4111 1111 1111 1111
- Expiry: Any future date
- CVV: Any 3 digits
- Name: Any name

### 3. Access Dashboard

After payment, you should see:
- Dashboard with 6 subject cards
- Search functionality
- Video statistics

### 4. Create Admin User

1. Register a new user
2. Go to Firestore Console
3. Find user document
4. Add field: `isAdmin: true`
5. Add field: `hasAccess: true`
6. Login and visit `/admin`

---

## 🎨 Customize Your Platform

### Change Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: {
    600: '#your-color',
    // ...
  }
}
```

### Change Logo/Name

Edit `src/components/Navbar.jsx`:

```javascript
<span className="text-xl font-bold gradient-text">
  Your Platform Name
</span>
```

### Change Price

Edit `src/config/razorpay.js`:

```javascript
amount: 9900, // Change to your price in paise
```

Update mentions in:
- LandingPage.jsx
- PaymentPage.jsx

### Add More Subjects

Edit `src/pages/DashboardPage.jsx` and `SubjectPage.jsx`

---

## 🐛 Common Issues

### "Firebase: Error (auth/...)"

**Solution:** Check Firebase config in `.env`

### Payment Not Opening

**Solution:** 
1. Check Razorpay key in `.env`
2. Open browser console for errors
3. Ensure internet connection

### Videos Not Loading

**Solution:**
1. Import data to Firestore
2. Check Firestore rules (should be in test mode for now)
3. Ensure user has `hasAccess: true`

### Page Not Found on Refresh

**Solution:** This is normal in dev. In production, Vercel handles routing.

---

## 📱 Test on Mobile

1. Find your local IP:
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig
   ```

2. Access from phone: `http://YOUR-IP:3000`

---

## 🚀 Next Steps

1. ✅ Complete setup
2. ✅ Test all features
3. ✅ Import your data
4. ✅ Customize branding
5. ✅ Set up production Firebase
6. ✅ Get Razorpay live keys
7. ✅ Deploy to Vercel
8. ✅ Add custom domain

---

## 💡 Tips

- Keep test mode active until everything works
- Test payment flow multiple times
- Create multiple test users
- Test on different devices
- Check Firebase Console for data
- Monitor Razorpay Dashboard for payments

---

## 🆘 Need Help?

1. Check browser console (F12)
2. Check Firebase Console
3. Check Razorpay Dashboard
4. Read the full README.md
5. Check DEPLOYMENT.md for production setup

---

## 🎉 You're All Set!

Your Study Platform is now running locally. Test all features before deploying to production.

**Happy Learning! 📚**
