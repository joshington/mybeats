import dbConnect from "@/lib/db";
import Beat from "@/models/Beat";
import HomeClient from "./HomeClient";

export const dynamic = "force-dynamic";

export default async function Home() {
  await dbConnect();
  const rawBeats = await (Beat as any).find({ status: "available" }).sort({ createdAt: -1 }).limit(12).exec();
  
  const beats = JSON.parse(JSON.stringify(rawBeats));

  return <HomeClient initialBeats={beats} />;
}
