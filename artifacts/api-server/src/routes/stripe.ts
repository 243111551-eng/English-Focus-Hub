import { Router, type IRouter } from "express";
import { stripeStorage } from "../stripeStorage";
import { getUncachableStripeClient } from "../stripeClient";
import { CreateCheckoutBody } from "@workspace/api-zod";
import { logger } from "../lib/logger";

const router: IRouter = Router();

router.get("/plans", async (_req, res): Promise<void> => {
  try {
    const rows = await stripeStorage.listProductsWithPrices();

    const productsMap = new Map<string, any>();
    for (const row of rows as any[]) {
      if (!productsMap.has(row.product_id)) {
        let features: string[] = [];
        try {
          const meta = typeof row.product_metadata === "string"
            ? JSON.parse(row.product_metadata)
            : row.product_metadata;
          if (meta?.features) features = meta.features.split(",").map((f: string) => f.trim());
        } catch {}

        productsMap.set(row.product_id, {
          id: row.product_id,
          name: row.product_name,
          description: row.product_description,
          features,
          prices: [],
        });
      }

      if (row.price_id) {
        const recurring = typeof row.recurring === "string"
          ? JSON.parse(row.recurring)
          : row.recurring;
        productsMap.get(row.product_id).prices.push({
          id: row.price_id,
          unitAmount: Number(row.unit_amount),
          currency: row.currency,
          interval: recurring?.interval ?? null,
        });
      }
    }

    res.json(Array.from(productsMap.values()));
  } catch (err) {
    req_log_warn(res, err);
    res.json([]);
  }
});

function req_log_warn(res: any, err: any) {
  logger.warn({ err }, "Stripe plans fetch failed, returning empty");
}

router.post("/checkout", async (req, res): Promise<void> => {
  const parsed = CreateCheckoutBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { priceId, userId } = parsed.data;

  try {
    const user = await stripeStorage.upsertUser(userId);
    let customerId = user.stripeCustomerId;

    if (!customerId) {
      const stripe = await getUncachableStripeClient();
      const customer = await stripe.customers.create({ metadata: { userId } });
      await stripeStorage.updateUserStripeInfo(userId, { stripeCustomerId: customer.id });
      customerId = customer.id;
    }

    const stripe = await getUncachableStripeClient();
    const baseUrl = process.env.REPLIT_DOMAINS
      ? `https://${process.env.REPLIT_DOMAINS.split(",")[0]}`
      : `${req.protocol}://${req.get("host")}`;

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: "subscription",
      success_url: `${baseUrl}/checkout/success`,
      cancel_url: `${baseUrl}/pricing`,
    });

    res.json({ url: session.url });
  } catch (err: any) {
    logger.error({ err }, "Checkout session creation failed");
    res.status(500).json({ error: err.message });
  }
});

router.get("/subscription", async (req, res): Promise<void> => {
  const userId = (req.query.userId as string) || "user-1";

  try {
    const user = await stripeStorage.getUser(userId);
    if (!user?.stripeCustomerId) {
      res.json({ active: false, plan: null, status: null, currentPeriodEnd: null });
      return;
    }

    const sub = await stripeStorage.getSubscriptionByCustomerId(user.stripeCustomerId);
    if (!sub) {
      res.json({ active: false, plan: null, status: null, currentPeriodEnd: null });
      return;
    }

    res.json({
      active: (sub as any).status === "active",
      plan: (sub as any).items?.[0]?.plan?.nickname ?? null,
      status: (sub as any).status,
      currentPeriodEnd: (sub as any).current_period_end
        ? new Date((sub as any).current_period_end * 1000).toISOString()
        : null,
    });
  } catch {
    res.json({ active: false, plan: null, status: null, currentPeriodEnd: null });
  }
});

export default router;
