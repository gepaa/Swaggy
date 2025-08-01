# Firebase Setup Instructions

## 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Follow the setup wizard:
   - Enter project name (e.g., "swaggy-app")
   - Choose whether to enable Google Analytics (optional)
   - Select or create a Google Analytics account (if enabled)

## 2. Configure Authentication

1. In your Firebase project console, go to **Authentication** > **Sign-in method**
2. Enable the following sign-in providers:
   - **Email/Password**: Click and toggle "Enable"
   - **Google** (optional): For social login
3. Add your app domain to authorized domains if needed

## 3. Configure Firestore Database

1. Go to **Firestore Database** in the Firebase console
2. Click "Create database"
3. Choose **Start in test mode** (you can change rules later)
4. Select a location for your database (choose closest to your users)

## 4. Configure Storage

1. Go to **Storage** in the Firebase console
2. Click "Get started"
3. Choose **Start in test mode** (you can change rules later)
4. Select a location for your storage bucket

## 5. Add Your App to Firebase

### For React Native (Expo):

1. In the Firebase console, click the web icon (</>) to add a web app
2. Register your app:
   - App nickname: "Swaggy Web"
   - Check "Also set up Firebase Hosting" (optional)
3. Copy the configuration object

## 6. Update Firebase Configuration

1. Open `config/firebase.js` in your project
2. Replace the placeholder configuration with your actual Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-actual-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-actual-sender-id",
  appId: "your-actual-app-id"
};
```

## 7. Firestore Security Rules (Optional but Recommended)

Replace the default rules in Firestore with these more secure rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      
      // Allow access to user's subcollections
      match /pieces/{document=**} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      
      match /fits/{document=**} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      
      match /collections/{document=**} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

## 8. Storage Security Rules (Optional but Recommended)

Replace the default Storage rules with:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /users/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 9. Test Your Setup

1. Run your app: `npm start`
2. Try creating an account with email/password
3. Check that the user appears in Firebase Authentication
4. Try updating your profile and check that data appears in Firestore

## Data Structure

The app creates the following Firestore structure:

```
users/{userId}/
  ├── (user profile data)
  ├── pieces/{pieceId}/
  │   ├── name: string
  │   ├── category: string
  │   ├── images: array of URLs
  │   ├── tags: array
  │   └── timestamps
  ├── fits/{fitId}/
  │   ├── name: string
  │   ├── pieces: array of piece IDs
  │   ├── image: URL
  │   └── timestamps
  └── collections/{collectionId}/
      ├── name: string
      ├── pieces: array of piece IDs
      └── timestamps
```

## Storage Structure

Files are stored in Firebase Storage with this structure:

```
users/{userId}/
  ├── profile.jpg (profile picture)
  ├── pieces/{pieceId}_{timestamp}_{index}.jpg
  └── fits/{fitId}_{timestamp}.jpg
```

## Troubleshooting

### Common Issues:

1. **"Default app has not been initialized"**
   - Make sure you've updated the Firebase config in `config/firebase.js`

2. **"Permission denied" errors**
   - Check your Firestore/Storage security rules
   - Ensure the user is authenticated

3. **Images not uploading**
   - Check Storage security rules
   - Verify the image picker is providing valid file URIs

4. **Authentication not working**
   - Verify Email/Password is enabled in Firebase Auth
   - Check the Firebase config is correct

For more help, check the [Firebase Documentation](https://firebase.google.com/docs).