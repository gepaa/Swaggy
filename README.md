# Swaggy - Fashion Discovery & Social App

A React Native mobile application that helps users discover, organize, and share their fashion pieces with AI-powered analysis and social features.

## 🚀 Features

### Core Features
- **Fashion Discovery**: Browse and discover new clothing pieces
- **Collections Management**: Organize your wardrobe into collections
- **Fits Creation**: Create and share outfit combinations
- **Social Features**: Connect with other fashion enthusiasts
- **AI-Powered Analysis**: Get insights about your clothing using AI

### Technical Features
- **Firebase Integration**: Authentication, Firestore database, and cloud storage
- **AI Services**: OpenAI integration for clothing analysis
- **Image Processing**: Google Vision API for image analysis
- **Background Removal**: Remove.bg API integration
- **Market Data**: StockX API for pricing information

## 📱 Screenshots

The app includes several key screens:
- **Home Screen**: Main dashboard with recent activity
- **Collections**: Browse and manage your clothing collections
- **Discovery**: Find new pieces and trends
- **Fits**: Create and view outfit combinations
- **Profile**: User account and settings

## 🛠 Technology Stack

- **Frontend**: React Native with Expo
- **Backend**: Firebase (Authentication, Firestore, Storage)
- **AI Services**: OpenAI GPT, Google Vision API
- **Image Processing**: Remove.bg API
- **Market Data**: StockX API
- **State Management**: React Context API

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/gepaa/Swaggy.git
   cd Swaggy
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory with the following variables:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   GOOGLE_VISION_API_KEY=your_google_vision_api_key_here
   REMOVE_BG_API_KEY=your_remove_bg_api_key_here
   STOCKX_API_KEY=your_stockx_api_key_here
   ```

4. **Configure Firebase**
   Update the Firebase configuration in `Swaggy-Final-main/config/firebase.js` with your Firebase project details.

5. **Start the development server**
   ```bash
   npx expo start
   ```

## 🔑 API Setup

### OpenAI Setup
Follow the instructions in `OPENAI_SETUP.md` to configure OpenAI API integration.

### Google Vision Setup
Follow the instructions in `GOOGLE_VISION_SETUP.md` to configure Google Vision API.

### Remove.bg Setup
Follow the instructions in `REMOVE_BG_SETUP.md` to configure background removal.

### StockX Setup
Follow the instructions in `STOCKX_SETUP.md` to configure StockX API integration.

### Firebase Setup
Follow the instructions in `FIREBASE_SETUP.md` to configure Firebase services.

## 📁 Project Structure

```
Swaggy-Final-main/
├── components/          # React Native components
│   ├── AuthScreen.js
│   ├── CollectionsScreen.js
│   ├── DiscoveryScreen.js
│   ├── FitsScreen.js
│   ├── HomeScreen.js
│   ├── PieceDetailsModal.js
│   └── ProfileScreen.js
├── config/             # Configuration files
│   └── firebase.js
├── contexts/           # React Context providers
│   └── AuthContext.js
├── services/           # Firebase services
│   ├── authService.js
│   ├── firestoreService.js
│   └── storageService.js
├── utils/              # Utility functions and API clients
│   ├── google-vision.js
│   ├── openaiClient.js
│   ├── removeBg.js
│   └── stockxClient.js
├── assets/             # Static assets
└── UI Images/          # UI mockups and examples
```

## 🚀 Running the App

1. **Start the Expo development server**
   ```bash
   npx expo start
   ```

2. **Run on iOS Simulator**
   ```bash
   npx expo run:ios
   ```

3. **Run on Android Emulator**
   ```bash
   npx expo run:android
   ```

4. **Run on physical device**
   - Install the Expo Go app on your device
   - Scan the QR code displayed in the terminal

## 🔒 Security

- All API keys are stored in environment variables
- The `.env` file is included in `.gitignore`
- Firebase security rules should be configured for production
- Never commit sensitive information to version control

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- React Native and Expo team for the amazing framework
- Firebase for backend services
- OpenAI for AI capabilities
- Google Vision API for image analysis
- Remove.bg for background removal
- StockX for market data

## 📞 Support

If you encounter any issues or have questions, please open an issue on GitHub or contact the development team.

---

**Note**: This is a development version. Make sure to configure all API keys and Firebase settings before running in production. 