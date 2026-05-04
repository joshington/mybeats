import dbConnect from "@/lib/db";
import BeatModel from "@/models/Beat";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import AdminClient from "./AdminClient";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  
  const isAdmin = session?.user?.email === "warrenprobeats@gmail.com" || session?.user?.email === "matrxtechnologies@gmail.com";
  
  if (!isAdmin) {
    redirect("/");
  }

  await dbConnect();
  const rawBeats = await (BeatModel as any).find().sort({ createdAt: -1 }).exec();
  const beats = JSON.parse(JSON.stringify(rawBeats));

  return <AdminClient initialBeats={beats} />;
}
