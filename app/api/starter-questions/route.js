import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    questions: [
      "What are the 6 steps to convert a game into a PWO?",
      "What are the 3 rules for the CSV question format?",
      "How do I troubleshoot Replit AI issues?",
      "What Storyline settings do I need to configure?",
      "What files are included in the toolkit?",
    ],
  });
}
