# 🇮🇳 AI Powered India Trip Planner

An AI-powered, interactive web application that helps you generate, explore, and organize personalized travel itineraries for destinations across India. Built with **React**, **Vite**, **Tailwind CSS**, and **Firebase**, it delivers a premium, highly responsive user experience.

---

## 🌟 Key Features

1. **🤖 AI Itinerary Generator**
   - Generates step-by-step day-wise plans for any destination in India using the `llama-3.3-70b-versatile` model via the **Groq API**.
   - Provides cost estimation, food specialties, local transport recommendations, and smart travel tips.

2. **🌤️ Real-Time Weather Forecast**
   - Fetches temperature, humidity, wind conditions, and overall forecast details for the destination city using the **OpenWeatherMap API**.

3. **🗺️ Interactive Map Integration**
   - Pins the travel route and key attractions interactively using **Leaflet** and **OpenStreetMap** (via the Nominatim API).

4. **📸 Curated Destination Gallery**
   - Displays a dynamic background banner slider and an image gallery of your target city using the **Unsplash API**.
   - *Optimization:* Images are dynamically rendered in a clean, uniform grid with consistent aspect ratios (`aspect-video` / 16:9) to prevent layout shifts. Header slider indicator dots are capped at 5 for a clutter-free layout.

5. **🔐 User Accounts & Cloud Save**
   - Secure authentication via **Firebase Auth**.
   - Save your generated itineraries to your personal dashboard ("My Trips") or wishlist destinations via **Firebase Firestore**.

---

## 🛠️ Tech Stack

- **Frontend Framework:** React (Vite template)
- **Styling & Animations:** Tailwind CSS & Framer Motion
- **Database & Auth:** Firebase (Authentication & Cloud Firestore)
- **APIs & Services:**
  - **Groq API** (Llama 3.3 LLM for itinerary generation)
  - **Unsplash API** (High-quality destination images)
  - **OpenWeather API** (Live weather info)
  - **Nominatim API** (Geocoding and place searches)

---

## 🚀 Installation & Local Setup

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### 1. Clone the Repository
```bash
git clone https://github.com/shrustimagadum/India-Trip-Planner.git
cd India-Trip-Planner
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a file named `.env` in the root directory of the project and add your API keys:
```env
VITE_GROQ_API_KEY=your_groq_api_key_here
VITE_UNSPLASH_KEY=your_unsplash_access_key_here
VITE_OPENWEATHER_API_KEY=your_openweather_api_key_here

# Firebase Config
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

### 4. Run the Development Server
```bash
npm run dev
```
Open your browser and navigate to the address shown in your terminal (usually `http://localhost:5173`).

---

## 🌐 Hosting & Deployment

This project is pre-configured for **Firebase Hosting**. Follow these steps to build and deploy your application online:

1. **Install Firebase CLI globally** (if you haven't already):
   ```bash
   npm install -g firebase-tools
   ```

2. **Log in to Firebase**:
   ```bash
   firebase login
   ```

3. **Build the production application**:
   ```bash
   npm run build
   ```

4. **Deploy live**:
   ```bash
   firebase deploy --only hosting
   ```
   *Your live web application link will be printed in the terminal!*

---

## 🤝 Contributing
Feel free to fork this project, make updates, and submit a pull request!
