// import express from "express";
// import cors from "cors";
// import { GoogleGenerativeAI } from "@google/generative-ai";
// import dotenv from "dotenv";

// dotenv.config();
// const app = express();
// const PORT = 3000;

// // Middleware
// app.use(
//   cors({
//     origin: "http://localhost:5173", // Replace with your frontend URL
//     credentials: true,
//   })
// );
// app.use(express.json());

// // Initialize Google Gemini
// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// // Chat endpoint
// app.post("/api/chat", async (req, res) => {
//   try {
//     const { messages } = req.body;
//     const model = genAI.getGenerativeModel({ model: "gemini-pro" }); // or "gemini-1.5-flash"

//     // Convert messages to Gemini format
//     const lastUserMessage = messages
//       .filter((m) => m.role === "user")
//       .pop().content;
//     const result = await model.generateContent({
//       contents: [{ role: "user", parts: [{ text: lastUserMessage }] }],
//     });

//     res.json({ text: (await result.response).text() });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
