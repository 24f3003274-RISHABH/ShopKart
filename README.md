# ShopKart — AI-Powered E-Commerce Platform with 3D Showcase

🌐 **Live Demo Application**: [https://shopkart.ai.studio](https://shopkart.ai.studio)

**ShopKart** is a modern, full-stack Flipkart-inspired e-commerce application built with React, Express, Three.js, and Google Gemini AI. It features interactive 360° 3D product previews, an AI shopping concierge (ShopBot AI), simulated Razorpay payment gateway, Flipkart Plus SuperCoins rewards, live order tracking, seller onboarding, and a full admin management portal.

---

## 📸 Application Screenshots

<div align="center">

### 🛒 Product Catalog & Storefront Showcase
![ShopKart Storefront Grid](./public/screenshots/1-storefront.svg)
*Explore flagship electronics with dynamic categories, star ratings, Big Billion Days discounts, and 3D badges.*

<br/>

### 💬 Big Billion Days Banner & ShopBot AI Concierge
![ShopBot AI & 3D Model Preview](./public/screenshots/4-hero-ai-assistant.svg)
*Interactive 360° product model rotation alongside Gemini-powered ShopBot AI concierge.*

<br/>

### 💳 Cart & Multi-Step Razorpay Checkout Modal
![ShopKart Cart & Checkout](./public/screenshots/2-cart-checkout.svg)
*Shopping cart breakdown, SuperCoins savings redemption, and encrypted Razorpay gateway simulation.*

<br/>

### 🏬 Partner Seller Onboarding Portal
![ShopKart Seller Portal](./public/screenshots/3-seller-portal.svg)
*10-minute seller onboarding setup with 0% commission offer and GSTIN verification.*

</div>

---

## 🌟 Key Features

- **Interactive 3D Product Viewer**: Inspect flagships in 360° 3D rendered directly in the browser using Three.js & WebGL.
- **ShopBot AI Concierge**: Powered by Google Gemini (`@google/genai`), providing smart product recommendations, specs comparison, and deals.
- **Flipkart-Style Shopping Experience**: Dynamic categories, Big Billion Days discounts, deal banners, wishlist management, and customer review system.
- **Checkout & Razorpay Simulation**: Multi-step checkout with address selection, SuperCoins redemption, and simulated instant Razorpay payment gateway.
- **Live Order Tracking**: Visual step-by-step delivery tracking progress bar with status updates and downloadable invoices.
- **Admin Portal**: Inventory catalog management (CRUD operations for products), revenue analytics, and order fulfillment status controls.
- **Seller Portal**: Onboarding flow for partner sellers to join with 0% commission offers and GSTIN verification.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Three.js
- **Backend**: Express.js (Node.js with TypeScript execution via `tsx` and bundled with `esbuild`)
- **AI Integration**: Google Gen AI SDK (`@google/genai`)
- **Build System**: Vite 6, `esbuild`

---

## 📋 Prerequisites

Before running the project locally, ensure you have the following installed:

- **Node.js**: `v18.0.0` or higher (Recommended: Node.js 20 LTS)
- **npm**: `v9.0.0` or higher

---

## 🚀 Getting Started

Follow these step-by-step instructions to clone, install, and run ShopKart on your local machine.

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/shopkart.git
cd shopkart
```

### 2. Install Dependencies

Install all necessary packages for both frontend and backend:

```bash
npm install
```

### 3. Environment Variables Setup

Copy `.env.example` to create your local `.env` configuration file:

```bash
cp .env.example .env
```

Open `.env` in your code editor and provide your **Gemini API Key**:

```env
# Required for Gemini AI assistant and recommendations
GEMINI_API_KEY="your_actual_gemini_api_key_here"

# Application hosting URL (Defaults to http://localhost:3000 in dev)
APP_URL="http://localhost:3000"
```

> **Note**: You can obtain a free Gemini API key from [Google AI Studio](https://aistudio.google.com/).

---

## 💻 Running the Application

### Development Mode

Start the Express backend and Vite development server together on port `3000`:

```bash
npm run dev
```

Open your browser and navigate to:
```
http://localhost:3000
```

### Production Build & Launch

To compile the React frontend and bundle the Express server for production:

```bash
# 1. Build client static assets & esbuild bundle for server
npm run build

# 2. Start production node server
npm start
```

---

## 📁 Project Structure

```text
├── src/
│   ├── components/            # React UI Components
│   │   ├── AIAssistantWidget.tsx  # ShopBot AI floating assistant
│   │   ├── AdminDashboard.tsx     # Inventory CRUD & revenue analytics
│   │   ├── CartCheckoutModal.tsx  # Cart, address & Razorpay checkout
│   │   ├── HeroBanner.tsx         # Big Billion Days banner & 3D preview
│   │   ├── Navbar.tsx             # Header navigation & search bar
│   │   ├── OrdersView.tsx         # Customer order tracking & invoice
│   │   ├── ProductCard.tsx        # Product list item card
│   │   ├── ProductDetailModal.tsx # Full product page & 3D viewer modal
│   │   ├── SellerPortal.tsx       # Partner seller registration
│   │   └── ThreeDProductViewer.tsx# Three.js 3D mesh model renderer
│   ├── data/
│   │   └── mockProducts.ts    # Initial mock dataset for catalog
│   ├── App.tsx                # Main App state controller & view switcher
│   ├── main.tsx               # Client entrypoint
│   ├── types.ts               # Shared TypeScript interfaces & types
│   └── index.css              # Tailwind CSS styles
├── server.ts                  # Express server & API endpoints (Gemini AI proxy, CRUD)
├── metadata.json              # App metadata
├── package.json               # Dependencies and scripts
├── vite.config.ts             # Vite configuration
├── tsconfig.json               # TypeScript configuration
└── .env.example               # Environment variables template
```

---

## 📡 API Endpoints Summary

The server exposes the following REST endpoints under `/api`:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/products` | Fetch all products in catalog |
| **POST** | `/api/products` | Create a new product (Admin) |
| **PUT** | `/api/products/:id` | Update product details |
| **DELETE** | `/api/products/:id` | Delete product from catalog |
| **GET** | `/api/orders` | Fetch user orders list |
| **POST** | `/api/orders` | Place a new order |
| **PUT** | `/api/orders/:id/status` | Update delivery tracking status |
| **POST** | `/api/reviews` | Submit product review & rating |
| **POST** | `/api/ai/assistant` | Proxy query to Gemini AI model for chat bot |
| **POST** | `/api/ai/recommendations` | Get AI-driven catalog recommendations |

---

## 🤝 Contributing

Contributions are welcome! If you find bugs or want to add new 3D models or features:
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/NewFeature`)
3. Commit your changes (`git commit -m 'Add NewFeature'`)
4. Push to the branch (`git push origin feature/NewFeature`)
5. Open a Pull Request

---

## 📜 License

This project is licensed under the MIT License.
