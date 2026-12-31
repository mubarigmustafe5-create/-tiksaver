import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url || !url.includes("tiktok.com")) {
      return NextResponse.json(
        { error: "Please enter a valid TikTok URL." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      message: "TikTok link received successfully.",
      status: "API is working",
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}