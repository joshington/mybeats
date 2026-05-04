import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Beat from "@/models/Beat";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  const isAdmin = session?.user?.email === "warrenprobeats@gmail.com" || session?.user?.email === "matrxtechnologies@gmail.com";
  
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const data = await req.json();
    await dbConnect();
    const beat = await (Beat as any).create(data);
    return NextResponse.json(beat);
  } catch (err) {
    return NextResponse.json({ error: "Failed to create" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);
  const isAdmin = session?.user?.email === "warrenprobeats@gmail.com" || session?.user?.email === "matrxtechnologies@gmail.com";
  
  if (!isAdmin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  try {
    await dbConnect();
    await (Beat as any).findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
