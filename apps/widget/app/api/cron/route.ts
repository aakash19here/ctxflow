import { NextResponse } from "next/server";
import { env } from "@/env";

export async function GET() {
  try {
    if (!env.NEXT_PUBLIC_API_URL) {
      return NextResponse.json(
        { error: "NEXT_PUBLIC_API_URL is not set" },
        { status: 500 }
      );
    }

    const response = await fetch(env.NEXT_PUBLIC_API_URL);

    const data = await response.json();

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error },
      {
        status: 500,
      }
    );
  }
}
