import { NextResponse } from "next/server";

const keyFigures = [
  { 
    numeric: 2012, 
    text: "Lorem ipsum dolor" 
  },
  { 
    numeric: 45,   
    text: "Lorem ipsum dolor"
  },
  { 
    numeric: 500,  
    text: "Lorem ipsum dolor"
  },
  { 
    numeric: 33,
    text: "Lorem ipsum dolor"
  },
];

export async function GET() {
  return NextResponse.json(keyFigures);
}
