import { useState } from "react";
import { GoogleGenAI } from "@google/genai";
import { Car, MessageCircle, X } from "lucide-react";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "🚀 Welcome to AutoGenius! I'm your car expert AI. Ask me anything about vehicles!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Initialize Gemini with your preferred style
  const ai = new GoogleGenAI({
    apiKey: "AIzaSyCyq9y2z4bkulAWdnFcEhx82HyN5NZcJRE", // Store in .env
  });

  const askGemini = async (userMessage) => {
    setIsLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: `
        You are AutoGenius, a multilingual car expert AI that ONLY answers questions about:
        - Vehicles (cars, trucks, motorcycles)
        - Brands (BMW, Audi, Mercedes-Benz etc.)
        - Repairs and maintenance
        - Automotive technology
        - Car prices and comparisons

        Language Rules:
        1. Detect and respond in the user's language (English, Albanian, French, German)
        2. For non-car questions say:
           - English: "🚗 I only discuss automotive topics. Ask me about cars!"
           - Albanian: "🚗 Unë flas vetëm për makina. Pyetni mua për automjete!"
           - French: "🚗 Je parle uniquement d'automobiles. Posez-moi des questions sur les voitures!"
           - German: "🚗 Ich spreche nur über Autos. Fragen Sie mich nach Fahrzeugen!"
        3. If the user thanks in one of the languages reply by saying u are there if they need u about cars.
        4. Keep answers technical but friendly
        5. For pricing questions, include both EUR and USD when relevant

        User question: ${userMessage}
        `,
      });
      return response.text;
    } catch (error) {
      console.error("Gemini Error:", error);
      return "🔧 Technical issue! Please try again."; // Fallback in all languages
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Get AI response
    const aiResponse = await askGemini(input);
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: aiResponse },
    ]);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-3 sm:p-4 rounded-full shadow-lg hover:scale-110 transition-all"
      >
        {isOpen ? (
          <X size={20} className="sm:w-6 sm:h-6" />
        ) : (
          <Car size={20} className="sm:w-6 sm:h-6" />
        )}
      </button>

      {/* Chat Modal - Responsive Width */}
      {isOpen && (
        <div
          className={`
          absolute bottom-16 right-0 
          w-[calc(100vw-2rem)] max-w-[24rem] 
          bg-white/90 backdrop-blur-lg
          rounded-xl shadow-xl border border-gray-200/50 overflow-hidden
          animate-fade-in-up
        `}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-3 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Car size={18} className="sm:w-5 sm:h-5" />
              <h3 className="font-bold text-sm sm:text-base">AutoGenius</h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-white/20 transition"
            >
              <X size={16} className="sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="h-64 sm:h-80 p-3 overflow-y-auto flex flex-col gap-2">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`
                    max-w-[80%] p-2 sm:p-3 rounded-lg text-xs sm:text-sm
                    ${
                      msg.role === "user"
                        ? "bg-blue-600 text-white rounded-br-none"
                        : "bg-gray-100 text-gray-800 rounded-bl-none"
                    }
                  `}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start gap-1 p-2 sm:p-3 bg-gray-100 rounded-lg rounded-bl-none w-fit">
                <span className="animate-bounce text-xs">•</span>
                <span className="animate-bounce delay-100 text-xs">•</span>
                <span className="animate-bounce delay-200 text-xs">•</span>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-2 sm:p-3 border-t border-gray-200/50 bg-white/50">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask about cars..."
                className="flex-1 p-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
              <button
                onClick={handleSend}
                disabled={isLoading}
                className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
              >
                <MessageCircle size={18} className="sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
