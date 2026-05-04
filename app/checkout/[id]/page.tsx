import dbConnect from "@/lib/db";
import BeatModel from "@/models/Beat";
import { notFound } from "next/navigation";
import CheckoutClient from "./CheckoutClient";

export const dynamic = "force-dynamic";

export default async function CheckoutPage({ params }: { params: { id: string } }) {
  await dbConnect();
  const rawBeat = await (BeatModel as any).findById(params.id).exec();
  
  if (!rawBeat) {
    notFound();
  }

  const beat = JSON.parse(JSON.stringify(rawBeat));

  return <CheckoutClient beat={beat} />;
}
