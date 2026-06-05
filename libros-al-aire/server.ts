import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Stripe client creator with lazy initialization to prevent crashes on startup if key is missing!
  let stripeClient: Stripe | null = null;
  function getStripeClient() {
    if (!stripeClient) {
      const key = process.env.STRIPE_SECRET_KEY;
      if (key) {
        stripeClient = new Stripe(key, {
          apiVersion: "2023-10-16" as any,
        });
      }
    }
    return stripeClient;
  }

  // REST API for Stripe Checkout Sessions
  app.post("/api/create-checkout-session", async (req, res) => {
    try {
      const { items, successUrl, cancelUrl, customerEmail } = req.body;
      
      // Check if Stripe key is available, if not, respond with simulator_mode: true
      const stripe = getStripeClient();
      if (!stripe) {
        console.warn("STRIPE_SECRET_KEY not set. Running in High-Fidelity Simulator Mode.");
        return res.json({
          id: "simulated_session_id_" + Math.random().toString(36).substr(2, 9),
          url: null, // Signals front-end to launch beautiful interactive test checkout
          simulator: true
        });
      }

      // Convert items into standard Stripe line_items
      const origin = req.get("origin") || `${req.protocol}://${req.get("host")}`;

      const line_items = items.map((item: any) => {
        let imageUrl = item.book.coverUrl;
        if (imageUrl && imageUrl.startsWith("/")) {
          imageUrl = `${origin}${imageUrl}`;
        }
        // Properly percent-encode the URL to handle spaces and non-ASCII characters
        const safeImageUrl = imageUrl ? encodeURI(imageUrl) : undefined;

        return {
          price_data: {
            currency: "mxn",
            product_data: {
              name: `${item.book.title} (${item.format})`,
              images: safeImageUrl ? [safeImageUrl] : [],
              description: `Licencia digital original para e-readers por ${item.book.author}`,
            },
            unit_amount: Math.round(item.price * 100), // Stripe expects cents
          },
          quantity: item.quantity,
        };
      });

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items,
        mode: "payment",
        success_url: successUrl,
        cancel_url: cancelUrl,
        customer_email: customerEmail || "nachofredy2791@gmail.com",
      });

      res.json({ id: session.id, url: session.url, simulator: false });
    } catch (error: any) {
      console.error("Stripe server error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Serve health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", stripeConfigured: !!process.env.STRIPE_SECRET_KEY });
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // SPA fallback
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Bind to 0.0.0.0 and port 3000
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Startup error:", err);
});
