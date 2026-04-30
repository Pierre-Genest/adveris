import { NextResponse } from "next/server";
import { keyFigures } from "../../data/keyFigures";

export async function GET() {
  return NextResponse.json(keyFigures);
}
