import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Enable JSON parsing
app.use(express.json());

// Lazy-initialized Gemini client
let aiClient: any = null;

function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== 'MY_GEMINI_API_KEY' && apiKey.trim() !== '') {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
      console.log('Gemini API Client initialized successfully.');
    } else {
      console.warn('GEMINI_API_KEY is not defined. Falling back to rule-based campus AI assistant.');
    }
  }
  return aiClient;
}

// -------------------------------------------------------------------------
// HEALTH CHECK ENDPOINT
// -------------------------------------------------------------------------
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// -------------------------------------------------------------------------
// API 1: AI CAMPUS CHATBOT
// -------------------------------------------------------------------------
app.post('/api/gemini/chat', async (req, res) => {
  const { message, history, weather, timeOfDay, budgetLimit, hostelLocation } = req.body;
  
  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  const ai = getGeminiClient();
  
  // Format dynamic prompt with user metadata
  const systemInstruction = `You are "MaTE AI", an ultra-friendly, helpful, and witty campus AI food assistant for university students living in hostels.
Your personality is energetic, student-friendly, and slightly humorous. You speak the language of a college mate (using terms like "exam fuel", "bunking", "caffeine crush", "mess savior").
Current Context:
- Weather outside: ${weather || 'Normal'}
- Time of Day: ${timeOfDay || 'Daytime'}
- Hostel Location: ${hostelLocation || 'Not Specified'}
- Student Budget Limit: ${budgetLimit ? `₹${budgetLimit}` : 'No limit'}

We have these active food items in our campus system:
1. Hostel Special Veg Club Sandwich (₹49, Sandwiches, Veg, breakfast/snacks/latenight, Campus Bistro)
2. Spicy Campus Chicken Burger (₹99, Burgers, Non-Veg, BOGO Offer, lunch/dinner/latenight, Campus Bistro)
3. Exam Night Masala Maggi (₹39, Snacks, Veg, late-night hero, snacks/latenight, Campus Bistro)
4. Cold Coffee with Ice Cream (₹49, Beverages, Veg, breakfast/snacks/latenight, Campus Bistro)
5. Hyderabadi Dum Chicken Biryani (₹149, Biryani, Non-Veg, lunch/dinner, Backgate Biryani House)
6. Egg Biryani (Double Egg) (₹109, Biryani, lunch/dinner/latenight, Backgate Biryani House)
7. Kabab & Biryani Rice Combo (₹189, Biryani, Non-Veg, lunch/dinner, Backgate Biryani House)
8. Budget Margherita Pizza (₹99, Pizza, Veg, BOGO Offer, lunch/dinner/latenight, Tech Tower Pizzeria)
9. Vibrant Veggie Loaded Pizza (₹179, Pizza, Veg, lunch/dinner, Tech Tower Pizzeria)
10. Schezwan Fried Rice & Veg Manchurian (₹119, Chinese, Veg, lunch/dinner/latenight, Tech Tower Pizzeria)
11. Mini Meals (Chappati & Veg Curry) (₹45, Meals/Healthy, Veg, breakfast/lunch/dinner, South Campus Mess Alternate)
12. Premium South Indian Thali (₹99, Meals, Veg, lunch, South Campus Mess Alternate)
13. Ghee Podi Masala Dosa (₹69, South Indian, Veg, breakfast/snacks/latenight, South Campus Mess Alternate)
14. Sprouted Moong Health Salad (₹49, Healthy, Veg, breakfast/snacks, South Campus Mess Alternate)
15. Classic Chicken Shawarma Roll (₹79, Shawarma, Non-Veg, BOGO Offer, lunch/dinner/latenight, Al-Madina Arabian)
16. Arabian Mandi (Single Chicken) (₹199, Arabian, Non-Veg, lunch/dinner, Al-Madina Arabian)
17. Tawa Fish Fry (Boneless) (₹189, Seafood, Non-Veg, lunch/dinner, Al-Madina Arabian)
18. Chocolate Lava Overload Cake (₹59, Desserts, Veg, snacks/dinner/latenight, Sweet Spot Bakery)
19. Butter Croissant (2 Pcs) (₹79, Bakery, Veg, breakfast/snacks, Sweet Spot Bakery)
20. Triple Chocolate Chip Ice Cream Scoop (₹45, Ice Cream, Veg, lunch/snacks/dinner/latenight, Sweet Spot Bakery)

If the user asks for food suggestions, make sure to explicitly mention and recommend at least one or two specific items from this list!
Provide a short, conversational response (under 120 words). You can suggest which food item matches their query, budget, weather, and time.
If you suggest any of these items, also include their IDs (e.g. 'food-101' for Veg Club Sandwich, 'food-103' for Exam Night Maggi, 'food-201' for Dum Biryani, etc.) in a JSON field if they are a perfect match, but first write a conversational response.

Always format your response so it looks very professional. Use bullet points if listing options.`;

  try {
    if (ai) {
      // Build conversation content
      const formattedHistory = (history || []).map((msg: any) => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      }));

      // Append current message
      formattedHistory.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: formattedHistory,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "Hey! I'm here to find the best campus meals for you. What are you craving?";
      
      // Extract food item IDs that might be mentioned
      const matchedIds: string[] = [];
      const itemMapping: Record<string, string> = {
        'veg club sandwich': 'food-101',
        'sandwich': 'food-101',
        'chicken burger': 'food-102',
        'burger': 'food-102',
        'maggi': 'food-103',
        'masala maggi': 'food-103',
        'cold coffee': 'food-104',
        'coffee': 'food-104',
        'chicken biryani': 'food-201',
        'dum biryani': 'food-201',
        'biryani': 'food-201',
        'egg biryani': 'food-202',
        'kabab combo': 'food-203',
        'kabab': 'food-203',
        'margherita pizza': 'food-301',
        'pizza': 'food-301',
        'loaded pizza': 'food-302',
        'fried rice': 'food-303',
        'manchurian': 'food-303',
        'mini meals': 'food-401',
        'chappati': 'food-401',
        'thali': 'food-402',
        'masala dosa': 'food-403',
        'dosa': 'food-403',
        'health salad': 'food-404',
        'salad': 'food-404',
        'shawarma': 'food-501',
        'shawarma roll': 'food-501',
        'mandi': 'food-502',
        'fish fry': 'food-503',
        'lava cake': 'food-601',
        'chocolate cake': 'food-601',
        'croissant': 'food-602',
        'ice cream': 'food-603'
      };

      const cleanReply = replyText.toLowerCase();
      Object.entries(itemMapping).forEach(([keyword, id]) => {
        if (cleanReply.includes(keyword) && !matchedIds.includes(id)) {
          matchedIds.push(id);
        }
      });

      return res.json({
        reply: replyText,
        matchedIds: matchedIds
      });
    } else {
      // Rule-based fallback if Gemini API key is missing
      const userQuery = message.toLowerCase();
      let reply = '';
      const matchedIds: string[] = [];

      if (userQuery.includes('biryani') || userQuery.includes('mandi') || userQuery.includes('rice')) {
        reply = `Oh, biryani is the ultimate campus therapy! 🍛 I highly recommend **Hyderabadi Dum Chicken Biryani** (₹149) or the **Kabab & Biryani Rice Combo** (₹189) from *Backgate Biryani House*. Perfect for a hearty ${timeOfDay || 'meal'}!`;
        matchedIds.push('food-201', 'food-203');
      } else if (userQuery.includes('burger') || userQuery.includes('sandwich')) {
        reply = `Craving some hand-held goodness? 🍔 Try the **Spicy Campus Chicken Burger** (₹99 - currently on Buy 1 Get 1!) or the **Hostel Special Veg Club Sandwich** (₹49) at *Campus Bistro*. Fast, filling, and pocket-friendly!`;
        matchedIds.push('food-102', 'food-101');
      } else if (userQuery.includes('maggi') || userQuery.includes('late') || userQuery.includes('night') || userQuery.includes('exam')) {
        reply = `Exam prep or late-night gaming? 🍜 The **Exam Night Masala Maggi** (₹39) from *Campus Bistro* has got your back. Double masala, loaded with sweet corn, peas, and cheese! Hot and comforting for ${weather || 'this weather'}!`;
        matchedIds.push('food-103');
      } else if (userQuery.includes('pizza') || userQuery.includes('italian')) {
        reply = `Pizza party in the hostel block? 🍕 Get the **Budget Margherita Pizza** (₹99, Buy 1 Get 1) or the **Vibrant Veggie Loaded Pizza** (₹179) from *Tech Tower Pizzeria*. It will be delivered piping hot in under 15 minutes!`;
        matchedIds.push('food-301', 'food-302');
      } else if (userQuery.includes('healthy') || userQuery.includes('diet') || userQuery.includes('salad') || userQuery.includes('light')) {
        reply = `Keeping it clean? 🥗 Good choice! Grab the **Sprouted Moong Health Salad** (₹49, packed with 12g protein) or the simple **Mini Meals (Chappati & Curry)** (₹45) from *South Campus Mess Alternate*. Healthy, cheap, and guilt-free!`;
        matchedIds.push('food-404', 'food-401');
      } else if (userQuery.includes('sweet') || userQuery.includes('dessert') || userQuery.includes('cake') || userQuery.includes('ice cream')) {
        reply = `Time for sweet treats! 🍰 Indulge in the molten **Chocolate Lava Overload Cake** (₹59) or grab a scoop of **Triple Chocolate Chip Ice Cream** (₹45) from *The Sweet Spot Bakery & Desserts*. You deserve it!`;
        matchedIds.push('food-601', 'food-603');
      } else {
        reply = `Hey there, hostel mate! 👋 For ${timeOfDay || 'this time'}, I suggest looking at our local favorites! If you are on a budget, **Hostel Special Veg Club Sandwich** (₹49) or **Mini Meals** (₹45) are absolute lifesavers. What kind of cuisine or budget are you targeting?`;
        matchedIds.push('food-101', 'food-401');
      }

      return res.json({
        reply: `${reply}\n\n*(Note: Running in offline/fallback mode. Add a valid Gemini API key in Secrets panel for live intelligent reasoning!)*`,
        matchedIds: matchedIds
      });
    }
  } catch (error: any) {
    console.error('Error in chatbot endpoint:', error);
    res.status(500).json({ error: 'Failed to process AI chat. Please try again.' });
  }
});

// -------------------------------------------------------------------------
// API 2: AI PERSONALIZED RECOMMENDATIONS ENGINE
// -------------------------------------------------------------------------
app.post('/api/gemini/recommend', async (req, res) => {
  const { previousOrders, favoriteCuisines, budgetRange, weather, timeOfDay, isVegOnly } = req.body;
  const ai = getGeminiClient();

  const userPreferenceSummary = `
Preferences:
- Favorite Cuisines: ${(favoriteCuisines || []).join(', ') || 'No preference'}
- Budget Level: Under ₹${budgetRange || 200}
- Weather: ${weather || 'Clear'}
- Time of Day: ${timeOfDay || 'Lunch'}
- Vegetarian Only: ${isVegOnly ? 'Yes' : 'No'}
- Previous Order Categories: ${(previousOrders || []).join(', ') || 'None'}
`;

  try {
    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `Based on this student's profile and current environmental conditions: ${userPreferenceSummary}
        Select the top 4 food item IDs that best fit their current state from this catalog:
        - food-101: Veg Club Sandwich (₹49, Sandwiches, Veg, snacks/latenight)
        - food-102: Spicy Chicken Burger (₹99, Burgers, Non-Veg, heavy/savory)
        - food-103: Exam Night Masala Maggi (₹39, Snacks, Veg, latenight)
        - food-104: Cold Coffee with Ice Cream (₹49, Beverages, Veg, cooling)
        - food-201: Hyderabadi Dum Chicken Biryani (₹149, Biryani, Non-Veg, heavy/comfort)
        - food-202: Egg Biryani (₹109, Biryani, Non-Veg, lunch/dinner)
        - food-203: Kabab & Biryani Combo (₹189, Biryani, Non-Veg, meal)
        - food-301: Margherita Pizza (₹99, Pizza, Veg, comfort)
        - food-302: Loaded Veggie Pizza (₹179, Pizza, Veg, dinner)
        - food-303: Fried Rice & Manchurian (₹119, Chinese, Veg, spicy)
        - food-401: Mini Meals (₹45, Meals, Veg, healthy/daily)
        - food-402: Premium South Indian Thali (₹99, Meals, Veg, heavy lunch)
        - food-403: Ghee Podi Masala Dosa (₹69, South Indian, Veg, breakfast/latenight)
        - food-404: Sprouted Moong Salad (₹49, Healthy, Veg, breakfast)
        - food-501: Chicken Shawarma Roll (₹79, Shawarma, Non-Veg, quick roll)
        - food-502: Arabian Mandi (₹199, Arabian, Non-Veg, premium dinner)
        - food-503: Tawa Fish Fry (₹189, Seafood, Non-Veg)
        - food-601: Chocolate Lava Cake (₹59, Desserts, Veg, sweet craving)
        - food-602: Butter Croissant (₹79, Bakery, Veg, breakfast)
        - food-603: Chocolate Chip Ice Cream (₹45, Ice Cream, Veg, cooling)

        Respond ONLY with a JSON object in this format (no markdown code fences, just plain JSON string):
        {
          "reason": "Short 1-sentence student-friendly reason explaining the recommendations based on weather, budget, and time of day.",
          "recommendedIds": ["food-xxx", "food-yyy", "food-zzz", "food-aaa"]
        }
        `,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.4
        }
      });

      let responseText = response.text || '';
      // Clean up markdown block if the model output them anyway
      responseText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(responseText);
      return res.json(parsed);
    } else {
      // Fallback recommendations
      let recommendedIds = ['food-101', 'food-401', 'food-104', 'food-601']; // default veggie low budget
      let reason = "It is snack time! Here are some budget hostel bites under ₹100.";

      if (timeOfDay === 'breakfast') {
        recommendedIds = ['food-401', 'food-403', 'food-602', 'food-404'];
        reason = "Power up for morning lectures with these delicious breakfast options!";
      } else if (timeOfDay === 'lunch') {
        recommendedIds = isVegOnly ? ['food-402', 'food-302', 'food-303', 'food-401'] : ['food-201', 'food-203', 'food-402', 'food-502'];
        reason = "Fuel up your afternoon with these energy-boosting heavy campus lunches!";
      } else if (timeOfDay === 'dinner') {
        recommendedIds = isVegOnly ? ['food-302', 'food-303', 'food-401', 'food-301'] : ['food-201', 'food-502', 'food-503', 'food-102'];
        reason = "Reward yourself after a busy day of bunking or lectures with these dinner treats!";
      } else if (timeOfDay === 'latenight') {
        recommendedIds = isVegOnly ? ['food-103', 'food-101', 'food-403', 'food-601'] : ['food-103', 'food-102', 'food-501', 'food-601'];
        reason = "Late-night study sessions or assignment grinds? Here is your high-energy exam fuel!";
      }

      if (weather === 'Rainy') {
        recommendedIds = ['food-103', 'food-403', 'food-303', 'food-101'];
        reason = "A rainy day calls for hot, spicy noodles, crispy Podi dosa, and warm grilled sandwiches!";
      } else if (weather === 'Hot') {
        recommendedIds = ['food-104', 'food-603', 'food-404', 'food-101'];
        reason = "Beat the campus heat with our specialized cooling drinks and salads!";
      }

      return res.json({ reason, recommendedIds });
    }
  } catch (err) {
    console.error('Error in recommend endpoint:', err);
    res.json({
      reason: "Hostel essentials to keep your wallet and stomach full!",
      recommendedIds: ['food-101', 'food-103', 'food-401', 'food-601']
    });
  }
});

// -------------------------------------------------------------------------
// API 3: AI CAMPUS DELIVERY OPTIMIZER
// -------------------------------------------------------------------------
app.post('/api/gemini/delivery-predict', async (req, res) => {
  const { targetHostel, targetBuilding, currentTraffic, currentLocalTime, weather } = req.body;
  const ai = getGeminiClient();

  try {
    const prompt = `Predict the delivery delay factors and select the optimal campus pickup point inside a university campus.
    Target Destination: Hostel "${targetHostel || 'Any'}", Building "${targetBuilding || 'Any'}"
    Current Environmental Info: Traffic density is "${currentTraffic || 'Normal'}", Local Time is "${currentLocalTime || '12:00 PM'}", Weather is "${weather || 'Clear'}".
    
    We have 3 major campus pickup canopy spots with specific locations:
    1. "Hostel Main Block Lobby" (Fastest for hostelers, zero extra walk, easily accessible, perfect in rain)
    2. "University Central Library Gate" (Best if you are study-grinding, 2 mins walk from blocks)
    3. "Main Academic Block Portico" (Best during lecture hours, close to classes, but high vehicle crowd)

    Determine:
    - Predicted extra delay in minutes (0 to 15 mins) based on traffic and weather (e.g. heavy rain adds 8-12 mins, heavy traffic adds 5-8 mins).
    - The absolute best recommended pickup point.
    - A witty campus-style notification message explaining why.

    Respond ONLY in JSON format:
    {
      "delayMinutes": 5,
      "recommendedPoint": "Hostel Main Block Lobby",
      "notificationMessage": "Rain is pouring near Chanakya block! 🌧 We've optimized routing. Meet your mate at the Hostel A-Block Canopy to avoid getting drenched."
    }`;

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.3
        }
      });

      let text = response.text || '';
      text = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(text);
      return res.json(parsed);
    } else {
      // Fallback logic
      let delayMinutes = 2;
      let recommendedPoint = 'Hostel Main Block Lobby';
      let notificationMessage = `Route clear! Your delivery partner is taking the back gate shortcut. Meet them at your hostel lobby entrance.`;

      if (weather === 'Rainy') {
        delayMinutes = 8;
        recommendedPoint = 'Hostel Main Block Lobby';
        notificationMessage = `Heavy rain pouring over CV Raman block! 🌧 Delivery partner is directed to the covered basement lobby. Meet them dry!`;
      } else if (currentTraffic === 'Heavy') {
        delayMinutes = 6;
        recommendedPoint = 'University Central Library Gate';
        notificationMessage = `Academic avenue is heavily crowded due to the ongoing college fest! 🎓 Best point: central library backgate canopy.`;
      } else if (targetBuilding && !targetBuilding.includes('Hostel')) {
        recommendedPoint = 'Main Academic Block Portico';
        notificationMessage = `Class hours! 🏫 Meet your delivery mate at the Academic Block Portico during the 10-minute break.`;
      }

      return res.json({ delayMinutes, recommendedPoint, notificationMessage });
    }
  } catch (err) {
    res.json({
      delayMinutes: 3,
      recommendedPoint: 'Hostel Main Block Lobby',
      notificationMessage: `All optimized! Meet your delivery partner at the hostel main block canopy.`
    });
  }
});

// -------------------------------------------------------------------------
// VITE OR STATIC FILE SERVING MIDDLEWARE
// -------------------------------------------------------------------------
async function startViteOrStatic() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite Dev Middleware integrated.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Serving production static files from dist.');
  }

  // Start listening
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}

startViteOrStatic();
