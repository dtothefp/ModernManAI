import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./auth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication routes
  setupAuth(app);

  // Webhook endpoint for email capture
  app.post("/api/webhook/email-capture", async (req, res) => {
    try {
      const { action, email, firstName, lastName, source } = req.body;
      
      // TODO: Forward to external service (Make.com, Zapier, etc.)
      // const webhookUrl = process.env.EMAIL_CAPTURE_WEBHOOK_URL;
      // if (webhookUrl) {
      //   await fetch(webhookUrl, {
      //     method: 'POST',
      //     headers: { 'Content-Type': 'application/json' },
      //     body: JSON.stringify({
      //       action,
      //       email,
      //       firstName,
      //       lastName,
      //       source,
      //       timestamp: new Date().toISOString(),
      //       domain: 'modernman.ai'
      //     })
      //   });
      // }

      res.status(200).json({ success: true });
    } catch (error) {
      console.error('Webhook error:', error);
      res.status(500).json({ error: 'Webhook failed' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
