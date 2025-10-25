import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();

const stripe = new Stripe(process.env.SECRET_KEY);

export const createSession = async (req, res) => {
  try {
    const { productId, name, amount, currency } = req.body;

    if (!name || !amount || !currency) {
      return res.status(400).json({ error: "Incomplete product data" });
    }

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            product_data: {
              name,
              description: `Purchase of the product: ${productId}`,
            },
            currency,
            unit_amount: amount * 100,
          },
          quantity: 1,
        },
      ],
      metadata: {
        productId,
      },
      mode: "payment",
      success_url: `${process.env.FRONTEND_URL}/success?name=${encodeURIComponent(
        name
      )}&amount=${amount}&currency=${currency}&productId=${productId}`,
      cancel_url: `${process.env.FRONTEND_URL}/`,
    });

    return res.json({ url: session.url });
  } catch (err) {
    console.error("Error creating session:", err.message);
    return res.status(500).json({ error: "Error creating payment session" });
  }
};

export const handleWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error(`❌ Error in webhook signature: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const productId = session.metadata.productId;

    console.log("\n-----------------------------------------")
    console.log("Payment completed for the product:", productId);
    console.log("Customer:", session.customer_details.name);
    console.log("Total:", session.amount_total / 100, session.currency);

    console.log("\n-----------------------------------------")
    console.log(session);

    // TODO: Your business logic goes here
    // 1. Search your database for the product using the `productId`.
    // 2. Update the product's stock.
    // 3. Save the order to your database (customer, product, quantity, date, etc.).
    // 4. Send a confirmation email to the customer.
  }

  // Return a 200 response to acknowledge receipt of the event
  res.status(200).json({ received: true });
};
