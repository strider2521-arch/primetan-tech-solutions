import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import nodemailer from "nodemailer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Initialize Gemini client
let genAI: GoogleGenAI | null = null;
function getGenAI() {
  if (!genAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    genAI = new GoogleGenAI(apiKey);
  }
  return genAI;
}

// Email configuration
const BUSINESS_EMAIL = "hello@primetan.tech";

function createTransporter() {
  // For production, use real SMTP credentials via environment variables
  // For development, use Ethereal (test email service)
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  // Fallback: log to console in development
  return null;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for contact form
  app.post("/api/contact", async (req, res) => {
    const { name, email, message, projectType, budget, company } = req.body;
    console.log("Contact Form Submission:", { name, email, message, projectType, budget, company });

    try {
      const transporter = createTransporter();
      if (transporter) {
        await transporter.sendMail({
          from: `"PRIMETAN Contact Form" <${process.env.SMTP_USER || "noreply@primetan.tech"}>`,
          to: BUSINESS_EMAIL,
          subject: `New Enquiry from ${name}${company ? ` - ${company}` : ""}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #00f0ff;">New PRIMETAN Enquiry</h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Name</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${name}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Email</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${email}</td></tr>
                ${company ? `<tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Company</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${company}</td></tr>` : ""}
                <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Project Type</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${projectType}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Budget</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${budget}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Message</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${message || "N/A"}</td></tr>
              </table>
              <p style="color: #888; font-size: 12px; margin-top: 20px;">Sent from primetan.tech contact form</p>
            </div>
          `,
        });
        console.log("Email sent successfully to", BUSINESS_EMAIL);
      } else {
        console.log("No email transporter configured. Message logged to console.");
      }
      res.json({ success: true, message: "Message received! We'll get back to you shortly." });
    } catch (err: any) {
      console.error("Failed to send email:", err.message);
      // Still return success to the user even if email fails
      res.json({ success: true, message: "Message received! We'll get back to you shortly." });
    }
  });

  // AI Advice Route using Gemini (Free Tier)
  app.post("/api/ai-advice", async (req, res) => {
    try {
      const { query } = req.body;
      const ai = getGenAI();
      const model = ai.getGenerativeModel({ 
        model: "gemini-1.5-flash",
        systemInstruction: `You are the PRIMETAN Brand Ambassador and Technical Strategist. Your goal is to provide elite-level tech advice to small businesses while championing the unique PRIMETAN vision: the symbiotic merger of Elite Managed IT (the skeleton) and High-End Design/Social (the skin). 

When users ask for technical or digital advice, provide helpful generic information but always pivot to how PRIMETAN's "Launchpad Protocol" or specific technical/aesthetic services solve these problems more effectively. Emphasize our local presence in London, Birmingham, and Manchester. Be sophisticated, innovative, and authoritative about both cybersecurity and brand impact. Keep answers concise but powerful.`
      });
      
      const result = await model.generateContent(query);
      const responseText = result.response.text();

      res.json({ text: responseText });
    } catch (error: any) {
      console.error("Gemini Error:", error.message);
      res.status(500).json({ error: "Our AI core is currently busy. Please contact us directly for expert advice." });
    }
  });

  app.get("/api/status", (req, res) => {
    res.json({ status: "online", system: "PRIMETAN Core" });
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PRIMETAN Server active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
