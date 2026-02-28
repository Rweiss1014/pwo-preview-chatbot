import { NextResponse } from "next/server";
import OpenAI from "openai";
import { buildSystemPrompt } from "@/lib/knowledge-base";

let client;
function getClient() {
  if (!client) client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  return client;
}
const SYSTEM_PROMPT = buildSystemPrompt();

function parseCitations(text) {
  const pattern = /\[Page\s+(\d+)(?:,\s*([^\]]+))?\]/g;
  const citations = [];
  const seen = new Set();
  let match;
  while ((match = pattern.exec(text)) !== null) {
    const page = parseInt(match[1]);
    const section = match[2]?.trim() || "";
    const key = `${page}-${section}`;
    if (!seen.has(key)) {
      seen.add(key);
      citations.push({ page, section });
    }
  }
  return citations;
}

export async function POST(request) {
  try {
    const { message, history } = await request.json();

    const messages = [{ role: "system", content: SYSTEM_PROMPT }];
    for (const h of history || []) {
      messages.push({ role: h.role, content: h.content });
    }
    messages.push({ role: "user", content: message });

    const response = await getClient().chat.completions.create({
      model: "gpt-4o",
      messages,
      max_tokens: 1024,
      temperature: 0.3,
    });

    const answer = response.choices[0].message.content;
    const citations = parseCitations(answer);

    return NextResponse.json({ answer, citations });
  } catch (error) {
    console.error("Chat error:", error);
    const hasKey = !!process.env.OPENAI_API_KEY;
    const keyPreview = hasKey ? process.env.OPENAI_API_KEY.slice(0, 8) + "..." : "NOT SET";
    return NextResponse.json(
      {
        answer: `Error: ${error.message || "Unknown error"}. API key present: ${hasKey} (${keyPreview})`,
        citations: [],
      },
      { status: 500 }
    );
  }
}
