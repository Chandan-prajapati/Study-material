# Deployment Guide

## 🚀 Deploying to Vercel (Recommended)

### Step 1: Prepare Your Repository

1. Initialize git (if not already done):
```bash
git init
git add .
git commit -m "Initial commit"
```

2. Create a new repository on GitHub

3. Push your code:
```bash
git remote add origin https://github.com/yourusername/study-platform.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New Project"
4. Import your repository
5. Configure project:
   - Framework Preset: **Vite**
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `dist`

### Step 3: Add Environment Variables

In Vercel project settings → Environment Variables, add:

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxxx
VITE_RAZORPAY_KEY_SECRET=your_key_secret
VITE_ADMIN_EMAIL=admin@yourdomain.com
VITE_ADMIN_PASSWORD=your_secure_password
```

### Step 4: Deploy

Click "Deploy" and wait for the build to complete.

Your app will be live at: `https://your-app.vercel.app`

---

## 🔥 Firebase Configuration

### Firestore Security Rules

In Firebase Console → Firestore Database → Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow create: if request.auth != null;
      allow update: if request.auth != null && 
                      (request.auth.uid == userId || 
                       get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true);
    }
    
    match /videos/{videoId} {
      allow read: if request.auth != null && 
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.hasAccess == true;
      allow write: if request.auth != null && 
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }
  }
}
```

### Add Authorized Domain

Firebase Console → Authentication → Settings → Authorized domains

Add: `your-app.vercel.app`

---

## 💳 Razorpay Production Setup

### Switch to Live Mode

1. Go to Razorpay Dashboard
2. Switch from "Test Mode" to "Live Mode"
3. Complete KYC verification
4. Get live API keys
5. Update environment variables with live keys

### Webhook Setup (Optional)

For payment verification:

1. Razorpay Dashboard → Settings → Webhooks
2. Add webhook URL: `https://your-app.vercel.app/api/payment-webhook`
3. Select events: `payment.captured`, `payment.failed`

---

## 🌐 Custom Domain Setup

### On Vercel

1. Vercel Dashboard → Your Project → Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Wait for SSL certificate (automatic)

### Update Firebase

Add custom domain to Firebase authorized domains

### Update Razorpay

Update website URL in Razorpay account settings

---

## 📊 Import Data to Production

```bash
cd scripts
npm install

# Make sure you have:
# 1. serviceAccountKey.json (from Firebase)
# 2. YouTube_Playlists_Categorized.xlsx

npm run import
```

---

## ✅ Post-Deployment Checklist

- [ ] Test user registration
- [ ] Test login/logout
- [ ] Test payment flow (use Razorpay test cards first)
- [ ] Verify videos display correctly
- [ ] Test all subject pages
- [ ] Test admin panel access
- [ ] Test on mobile devices
- [ ] Check console for errors
- [ ] Verify Firestore security rules
- [ ] Test payment with real card (small amount)
- [ ] Set up analytics (optional)
- [ ] Configure error tracking (optional)

---

## 🐛 Troubleshooting

### Build Fails on Vercel

**Check:**
- All dependencies in package.json
- No TypeScript errors
- Environment variables set correctly

### Firebase Connection Issues

**Check:**
- API key is correct
- Domain added to authorized domains
- Firestore rules are published

### Payment Not Working

**Check:**
- Razorpay key ID matches (test vs live)
- Script loaded correctly
- No console errors
- User has internet connection

### Videos Not Loading

**Check:**
- Firestore security rules allow read
- User has `hasAccess: true`
- Data imported correctly
- No console errors

---

## 📈 Monitoring

### Vercel Analytics

Enable in Vercel Dashboard → Analytics

### Firebase Analytics

```javascript
// Add to src/config/firebase.js
import { getAnalytics } from "firebase/analytics";
export const analytics = getAnalytics(app);
```

### Error Tracking

Consider integrating:
- Sentry
- LogRocket
- Firebase Crashlytics

---

## 🔄 Updates and Maintenance

### Deploy Updates

```bash
git add .
git commit -m "Update description"
git push
```

Vercel auto-deploys on push to main branch.

### Database Backups

Firebase Console → Firestore → Import/Export

Schedule regular exports to Cloud Storage.

---

## 🆘 Support

If you encounter issues:

1. Check Vercel deployment logs
2. Check browser console
3. Check Firebase Console → Firestore logs
4. Check Razorpay Dashboard → Logs

For help:
- Email: support@yourdomain.com
- Create GitHub issue
