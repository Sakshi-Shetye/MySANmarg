// import { NextResponse } from "next/server";
// import Stripe from "stripe";

// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
//   apiVersion: "2023-10-16",
// });

// export async function POST(req: Request) {
//   try {
//     const body = await req.json();
//     const { service, amount } = body;

//     if (!amount || amount <= 0) {
//       return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
//     }

//     const session = await stripe.checkout.sessions.create({
//       payment_method_types: ["card"],
//       line_items: [
//         {
//           price_data: {
//             currency: "inr",
//             product_data: { name: service },
//             unit_amount: amount * 100,
//           },
//           quantity: 1,
//         },
//       ],
//       mode: "payment",
//       success_url: `${process.env.NEXT_PUBLIC_APP_URL}/user/payment?status=success&service=${encodeURIComponent(service)}&amount=${amount}`,
//       cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/user/payment?status=failed&service=${encodeURIComponent(service)}&amount=${amount}`,
//     });

//     return NextResponse.json({ url: session.url });
//   } catch (err: any) {
//     return NextResponse.json({ error: err.message }, { status: 500 });
//   }
// }




import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16",
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { service, amount } = body;

    if (!service) return NextResponse.json({ error: "Service missing" }, { status: 400 });
    if (!amount || amount <= 0) return NextResponse.json({ error: "Invalid amount" }, { status: 400 });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: { name: service },
            unit_amount: amount * 100, // rupees → paise
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/user/payment?status=success&service=${encodeURIComponent(service)}&amount=${amount}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/user/payment?status=failed&service=${encodeURIComponent(service)}&amount=${amount}`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    console.error("Stripe session creation error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
