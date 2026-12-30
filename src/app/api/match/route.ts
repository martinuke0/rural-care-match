import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  console.log("Care request:", body);
  return NextResponse.json({
    success: true,
    message: `Thanks ${body.name}. We're matching you with available caregivers in ${body.location}. Expect a call within 24 hours.`,
  });
}