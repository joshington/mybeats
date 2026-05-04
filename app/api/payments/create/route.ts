import { NextResponse } from "next/server";
import axios from "axios";
import dbConnect from "@/lib/db";
import Transaction from "@/models/Transaction";

export async function POST(req: Request) {
  try {
    const { name, email, amount, beatId, licenseType, userId } = await req.body ? await req.json() : {};

    const secretKey = process.env.FLUTTERWAVE_SECRET_KEY;
    if (!secretKey) {
      return NextResponse.json({ error: "Flutterwave Secret Key missing" }, { status: 500 });
    }

    const tx_ref = `WPB-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

    const response = await axios.post(
      "https://api.flutterwave.com/v3/payments",
      {
        tx_ref,
        amount,
        currency: "USD",
        redirect_url: `${process.env.NEXTAUTH_URL}/api/payments/callback`,
        customer: {
          email,
          name,
        },
        customizations: {
          title: "Warren Pro Beats",
          description: `License: ${licenseType}`,
          logo: "https://ais-pre-wv5tu4he7fkpdwa3ulnbuj-686106907937.europe-west2.run.app/warlogo.PNG",
        },
        meta: {
          beatId,
          licenseType,
          userId
        }
      },
      {
        headers: {
          Authorization: `Bearer ${secretKey}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (response.data.status === "success") {
      // Save pending transaction
      await dbConnect();
      await Transaction.create({
        userId,
        userEmail: email,
        beatId,
        amount,
        licenseType,
        paymentReference: tx_ref,
        status: "pending"
      });

      return NextResponse.json({ link: response.data.data.link });
    } else {
      return NextResponse.json({ error: response.data.message }, { status: 400 });
    }
  } catch (error: any) {
    console.error("Payment API error:", error.response?.data || error);
    return NextResponse.json({ error: "Payment initiation failed" }, { status: 500 });
  }
}
