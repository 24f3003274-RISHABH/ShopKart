import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES } from './src/data/mockProducts';
import { Product, Order, User, Review } from './src/types';

// In-memory data store for live CRUD during app session
let productsStore: Product[] = [...INITIAL_PRODUCTS];
let categoriesStore = [...INITIAL_CATEGORIES];
let ordersStore: Order[] = [
  {
    id: 'ord-1001',
    orderNumber: 'SK-2026-88412',
    date: '2026-07-18',
    items: [
      {
        productId: 'prod-1',
        productTitle: 'Apple iPhone 15 Pro (128 GB) - Natural Titanium',
        productImage: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&q=80',
        price: 127990,
        quantity: 1
      }
    ],
    totalAmount: 127990,
    discountAmount: 6910,
    shippingFee: 0,
    paymentMethod: 'RAZORPAY',
    paymentStatus: 'PAID',
    orderStatus: 'OUT_FOR_DELIVERY',
    shippingAddress: {
      fullName: 'Rahul Sharma',
      phone: '+91 98765 43210',
      pincode: '400001',
      addressLine: 'Flat 402, Sunshine Apartments, Marine Drive',
      city: 'Mumbai',
      state: 'Maharashtra'
    },
    trackingSteps: [
      { title: 'Order Placed', description: 'Order confirmed on July 18', timestamp: 'July 18, 10:30 AM', completed: true },
      { title: 'Packed', description: 'Packed at Mumbai Logistics Hub', timestamp: 'July 18, 04:15 PM', completed: true },
      { title: 'Shipped', description: 'In transit via BlueDart Express', timestamp: 'July 19, 08:00 AM', completed: true },
      { title: 'Out for Delivery', description: 'Executive Arjun is delivering your package today', timestamp: 'Today, 09:30 AM', completed: true },
      { title: 'Delivered', description: 'Expected delivery by 06:00 PM', completed: false }
    ]
  }
];

let currentUser: User = {
  id: 'usr-1',
  name: 'Rahul Sharma',
  email: 'rahul.sharma@example.com',
  phone: '+91 98765 43210',
  role: 'user',
  superCoins: 450,
  wishlist: ['prod-3', 'prod-8'],
  savedAddresses: [
    {
      id: 'addr-1',
      fullName: 'Rahul Sharma',
      phone: '+91 98765 43210',
      pincode: '400001',
      addressLine: 'Flat 402, Sunshine Apartments, Marine Drive',
      city: 'Mumbai',
      state: 'Maharashtra',
      isDefault: true
    }
  ]
};

// Initialize Gemini Client safely
let aiClient: GoogleGenAI | null = null;
function getGenAIClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
    }
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // =======================================
  // PRODUCTS REST API
  // =======================================

  // GET /api/products (filter, search, category, sort)
  app.get('/api/products', (req, res) => {
    const { category, search, brand, minPrice, maxPrice, sort, dealOfDay } = req.query;
    let result = [...productsStore];

    if (category && typeof category === 'string' && category !== 'All') {
      result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (search && typeof search === 'string') {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    if (brand && typeof brand === 'string' && brand !== 'All') {
      result = result.filter(p => p.brand.toLowerCase() === brand.toLowerCase());
    }

    if (dealOfDay === 'true') {
      result = result.filter(p => p.isDealOfDay);
    }

    if (minPrice && !isNaN(Number(minPrice))) {
      result = result.filter(p => p.price >= Number(minPrice));
    }

    if (maxPrice && !isNaN(Number(maxPrice))) {
      result = result.filter(p => p.price <= Number(maxPrice));
    }

    if (sort) {
      if (sort === 'price_asc') {
        result.sort((a, b) => a.price - b.price);
      } else if (sort === 'price_desc') {
        result.sort((a, b) => b.price - a.price);
      } else if (sort === 'rating') {
        result.sort((a, b) => b.rating - a.rating);
      } else if (sort === 'discount') {
        result.sort((a, b) => b.discountPercentage - a.discountPercentage);
      }
    }

    res.json(result);
  });

  // GET /api/products/:id
  app.get('/api/products/:id', (req, res) => {
    const product = productsStore.find(p => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  });

  // POST /api/products (Admin / Seller create)
  app.post('/api/products', (req, res) => {
    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      title: req.body.title || 'New Product',
      subtitle: req.body.subtitle || '',
      category: req.body.category || 'Mobiles & Tablets',
      subCategory: req.body.subCategory || 'General',
      brand: req.body.brand || 'Generic',
      price: Number(req.body.price) || 999,
      originalPrice: Number(req.body.originalPrice) || 1499,
      discountPercentage: Math.round(((Number(req.body.originalPrice || 1499) - Number(req.body.price || 999)) / Number(req.body.originalPrice || 1499)) * 100),
      rating: 4.5,
      reviewCount: 1,
      images: req.body.images && req.body.images.length > 0 ? req.body.images : ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80'],
      modelType: req.body.modelType || 'gadget',
      modelColor: req.body.modelColor || '#3B82F6',
      isFlipkartAssured: true,
      isDealOfDay: req.body.isDealOfDay || false,
      stock: Number(req.body.stock) || 50,
      description: req.body.description || 'Quality product available on ShopKart.',
      specifications: req.body.specifications || [{ name: 'Warranty', value: '1 Year Manufacturer Warranty' }],
      features: req.body.features || ['Premium finish', 'ShopKart Assured quality'],
      reviews: [],
      sellerName: req.body.sellerName || 'Verified ShopKart Seller',
      sellerRating: 4.8,
      pincodeDeliveryDays: 2
    };

    productsStore.unshift(newProduct);
    res.status(201).json(newProduct);
  });

  // PUT /api/products/:id
  app.put('/api/products/:id', (req, res) => {
    const index = productsStore.findIndex(p => p.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Product not found' });
    }
    productsStore[index] = { ...productsStore[index], ...req.body };
    res.json(productsStore[index]);
  });

  // DELETE /api/products/:id
  app.delete('/api/products/:id', (req, res) => {
    productsStore = productsStore.filter(p => p.id !== req.params.id);
    res.json({ message: 'Product deleted successfully', id: req.params.id });
  });

  // GET /api/categories
  app.get('/api/categories', (req, res) => {
    res.json(categoriesStore);
  });

  // =======================================
  // USER & WISHLIST REST API
  // =======================================

  // POST /api/users/login
  app.post('/api/users/login', (req, res) => {
    const { email, role } = req.body;
    if (role === 'admin') {
      currentUser.role = 'admin';
      currentUser.name = 'Admin ShopKart Manager';
    } else if (role === 'seller') {
      currentUser.role = 'seller';
      currentUser.name = 'Apex Retail Seller';
    } else {
      currentUser.role = 'user';
      currentUser.name = email ? email.split('@')[0] : 'Rahul Sharma';
    }
    currentUser.email = email || currentUser.email;
    res.json({ user: currentUser, token: `jwt-mock-token-${Date.now()}` });
  });

  // GET /api/users/profile
  app.get('/api/users/profile', (req, res) => {
    res.json(currentUser);
  });

  // POST /api/users/wishlist/toggle
  app.post('/api/users/wishlist/toggle', (req, res) => {
    const { productId } = req.body;
    if (!productId) return res.status(400).json({ error: 'Product ID required' });

    if (currentUser.wishlist.includes(productId)) {
      currentUser.wishlist = currentUser.wishlist.filter(id => id !== productId);
    } else {
      currentUser.wishlist.push(productId);
    }
    res.json({ wishlist: currentUser.wishlist });
  });

  // =======================================
  // ORDERS REST API
  // =======================================

  // GET /api/orders
  app.get('/api/orders', (req, res) => {
    res.json(ordersStore);
  });

  // POST /api/orders
  app.post('/api/orders', (req, res) => {
    const { items, totalAmount, discountAmount, shippingAddress, paymentMethod } = req.body;
    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Order items are required' });
    }

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: `SK-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toISOString().split('T')[0],
      items,
      totalAmount,
      discountAmount: discountAmount || 0,
      shippingFee: 0,
      paymentMethod: paymentMethod || 'RAZORPAY',
      paymentStatus: paymentMethod === 'COD' ? 'PENDING' : 'PAID',
      orderStatus: 'PLACED',
      shippingAddress,
      trackingSteps: [
        { title: 'Order Placed', description: 'Order confirmed successfully', timestamp: 'Just now', completed: true },
        { title: 'Packed', description: 'Items being packed at warehouse', completed: false },
        { title: 'Shipped', description: 'In transit via Express Delivery', completed: false },
        { title: 'Out for Delivery', description: 'Delivery agent assigned', completed: false },
        { title: 'Delivered', description: 'Delivery confirmation', completed: false }
      ]
    };

    ordersStore.unshift(newOrder);
    currentUser.superCoins += Math.floor(totalAmount / 100); // 1% supercoins earned
    res.status(201).json(newOrder);
  });

  // PUT /api/orders/:id/status
  app.put('/api/orders/:id/status', (req, res) => {
    const { status } = req.body;
    const order = ordersStore.find(o => o.id === req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });

    order.orderStatus = status;
    const stepMap: Record<string, number> = {
      PLACED: 0,
      PACKED: 1,
      SHIPPED: 2,
      OUT_FOR_DELIVERY: 3,
      DELIVERED: 4
    };

    const currentIdx = stepMap[status] ?? 0;
    order.trackingSteps.forEach((step, idx) => {
      if (idx <= currentIdx) {
        step.completed = true;
        if (!step.timestamp) step.timestamp = 'Updated ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
    });

    res.json(order);
  });

  // =======================================
  // PAYMENTS GATEWAY SIMULATION (Razorpay style)
  // =======================================

  app.post('/api/payments/create-intent', (req, res) => {
    const { amount, currency = 'INR', notes } = req.body;
    const orderId = `rzp_order_${Math.random().toString(36).substr(2, 9)}`;

    res.json({
      id: orderId,
      entity: 'order',
      amount: amount * 100, // Amount in paise
      currency,
      status: 'created',
      keyId: 'rzp_live_shopkart_mock_key_99182',
      notes
    });
  });

  app.post('/api/payments/verify', (req, res) => {
    const { razorpay_order_id, razorpay_payment_id } = req.body;
    res.json({
      success: true,
      status: 'PAID',
      transactionId: razorpay_payment_id || `pay_${Math.random().toString(36).substr(2, 10)}`,
      orderId: razorpay_order_id,
      timestamp: new Date().toISOString()
    });
  });

  // =======================================
  // REVIEWS REST API
  // =======================================

  app.post('/api/reviews', (req, res) => {
    const { productId, title, comment, rating } = req.body;
    const product = productsStore.find(p => p.id === productId);
    if (!product) return res.status(404).json({ error: 'Product not found' });

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      userName: currentUser.name || 'Verified Buyer',
      rating: Number(rating) || 5,
      date: new Date().toISOString().split('T')[0],
      title: title || 'Great Product',
      comment: comment || 'Very satisfied with the quality and delivery speed.',
      helpfulCount: 0,
      verifiedPurchase: true
    };

    product.reviews.unshift(newReview);
    product.reviewCount += 1;
    // Recalculate average rating
    const sum = product.reviews.reduce((acc, r) => acc + r.rating, 0);
    product.rating = Number((sum / product.reviews.length).toFixed(1));

    res.status(201).json(newReview);
  });

  // =======================================
  // AI INTEGRATIONS (Gemini Server-side)
  // =======================================

  // AI Product Recommendations
  app.post('/api/ai/recommendations', async (req, res) => {
    try {
      const { query, cartProductIds } = req.body;
      const ai = getGenAIClient();

      if (!ai) {
        // Fallback if key is not yet set
        const randomP = productsStore.slice(0, 4);
        return res.json({
          recommendations: randomP,
          aiInsight: 'Featured high-rating deals picked for you based on current trending shoppers on ShopKart.'
        });
      }

      const availableProductsSummary = productsStore.map(p => ({
        id: p.id,
        title: p.title,
        category: p.category,
        brand: p.brand,
        price: p.price,
        rating: p.rating
      }));

      const prompt = `You are ShopKart AI Shopping Concierge.
Available products catalog: ${JSON.stringify(availableProductsSummary)}
User Context/Search: "${query || 'Popular top rated products'}"
User Cart Product IDs: ${JSON.stringify(cartProductIds || [])}

Pick up to 4 product IDs from the catalog that best match or complement the user's context.
Return a valid JSON object with keys:
- "recommendedIds": string array of product IDs matching available products
- "aiInsight": short, compelling 1-2 sentence shopping recommendation tip in friendly tone.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      let parsed = { recommendedIds: [], aiInsight: '' };
      try {
        parsed = JSON.parse(response.text || '{}');
      } catch (e) {
        console.error('Error parsing AI recommendation JSON', e);
      }

      const recProducts = productsStore.filter(p => parsed.recommendedIds?.includes(p.id));
      const finalProducts = recProducts.length > 0 ? recProducts : productsStore.slice(0, 4);

      res.json({
        recommendations: finalProducts,
        aiInsight: parsed.aiInsight || 'Top picks recommended by ShopKart AI based on your preferences.'
      });
    } catch (err: any) {
      console.error('Gemini Recommendation Error:', err);
      res.json({
        recommendations: productsStore.slice(0, 4),
        aiInsight: 'Trending popular products on ShopKart today!'
      });
    }
  });

  // AI Shopping Assistant Chatbot
  app.post('/api/ai/assistant', async (req, res) => {
    try {
      const { message, history } = req.body;
      const ai = getGenAIClient();

      if (!ai) {
        return res.json({
          reply: `Hello! I am ShopKart AI Assistant. We offer top electronics, smartphones, laptops, and fashion. How can I help you today?`
        });
      }

      const catalogContext = productsStore.map(p => `- ${p.title} (Price: ₹${p.price}, Rating: ${p.rating}★, Brand: ${p.brand}, Stock: ${p.stock})`).join('\n');

      const systemInstruction = `You are ShopKart's intelligent AI Shopping Assistant inspired by Flipkart's concierge.
You provide helpful, concise, enthusiastic advice about products, specs, deals, delivery estimates, and price comparisons.
Always refer to currency as ₹ (INR).
Products available in ShopKart store:
${catalogContext}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `User message: "${message}"`,
        config: {
          systemInstruction
        }
      });

      res.json({ reply: response.text || 'I am happy to assist you with shopping on ShopKart!' });
    } catch (err: any) {
      console.error('Gemini Assistant Error:', err);
      res.json({ reply: 'I am your ShopKart AI guide! You can browse our wide range of products or filter by category above.' });
    }
  });

  // =======================================
  // ADMIN ANALYTICS
  // =======================================

  app.get('/api/analytics', (req, res) => {
    const totalRevenue = ordersStore.reduce((sum, o) => sum + (o.paymentStatus === 'PAID' ? o.totalAmount : 0), 0);
    const categoryCounts: Record<string, number> = {};
    productsStore.forEach(p => {
      categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
    });

    const salesByCategory = Object.entries(categoryCounts).map(([cat, count]) => ({
      category: cat,
      sales: count * 125000
    }));

    res.json({
      totalRevenue,
      totalOrders: ordersStore.length,
      totalUsers: 1420,
      totalProducts: productsStore.length,
      salesByCategory,
      recentOrders: ordersStore.slice(0, 5)
    });
  });

  // =======================================
  // VITE / STATIC SERVING SETUP
  // =======================================

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ShopKart Full-Stack Server running on http://localhost:${PORT}`);
  });
}

startServer();
