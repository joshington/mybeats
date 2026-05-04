import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Transaction from "@/models/Transaction";
import axios from "axios";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const tx_ref = searchParams.get("tx_ref");
  const transaction_id = searchParams.get("transaction_id");

  if (status === "successful" && tx_ref) {
    try {
      await dbConnect();
      
      // Verify with Flutterwave
      const res = await axios.get(`https://api.flutterwave.com/v3/transactions/${transaction_id}/verify`, {
        headers: {
          Authorization: `Bearer ${process.env.FLUTTERWAVE_SECRET_KEY}`
        }
      });

      if (res.data.status === "success" && res.data.data.status === "successful") {
         await (Transaction as any).findOneAndUpdate(
          { paymentReference: tx_ref },
          { status: "completed", flutterwaveId: transaction_id },
          { new: true }
        ).exec();
        return NextResponse.redirect(new URL("/callback?status=success", req.url));
      }
    } catch (error) {
      console.error("Verification failed", error);
    }
  }

  return NextResponse.redirect(new URL("/callback?status=failed", req.url));
}
