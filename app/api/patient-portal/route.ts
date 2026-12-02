import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ status: "redirect", target: "https://app.naseemlabs.com" }, { status: 410 });
}

export async function POST() {
  return NextResponse.json({ status: "redirect", target: "https://app.naseemlabs.com" }, { status: 410 });
}
