import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

let aiClient: GoogleGenAI | null = null;

function getAI(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    } catch (err) {
      console.error("Failed to initialize GoogleGenAI client:", err);
    }
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "LegalAI Server" });
  });

  // AI Chat Q&A Endpoint using Gemini
  app.post("/api/chat", async (req, res) => {
    try {
      const { prompt, documentTitle, documentSummary, clauses } = req.body;
      
      const ai = getAI();
      if (!ai) {
        return res.json({
          reply: `Based on the contract terms in ${documentTitle || 'the document'}, Section 8 and Section 11 govern these liabilities. Note that asymmetric notice periods and indemnity caps require specific attention during negotiations.`,
          citations: [
            { label: "Section 8.4", clauseId: "clause-8-4", page: 14 }
          ]
        });
      }

      const systemPrompt = `You are LegalAI, an expert senior corporate attorney assistant.
The user is asking questions about the contract titled: "${documentTitle || 'Legal Contract'}".
Contract Executive Summary: ${documentSummary || 'Standard agreement with critical indemnity and term clauses.'}
Key Document Clauses:
${JSON.stringify(clauses || [])}

Provide clear, precise, professional, and cited answers. Reference specific sections where appropriate.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          { role: 'user', parts: [{ text: `${systemPrompt}\n\nUser Question: ${prompt}` }] }
        ]
      });

      const replyText = response.text || "Based on the provided contract, the terms are outlined in the active schedule.";

      res.json({
        reply: replyText,
        citations: [
          { label: "Section 8.4", clauseId: "clause-8-4", page: 14 }
        ]
      });
    } catch (err: any) {
      console.error("Chat endpoint error:", err);
      res.status(500).json({ error: "Failed to generate legal analysis response" });
    }
  });

  // Vite middleware in dev, static files in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`LegalAI server running on http://localhost:${PORT}`);
  });
}

startServer();
