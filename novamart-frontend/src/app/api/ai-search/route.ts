import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { imageBase64, mimeType } = await req.json();

    if (!imageBase64) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                inlineData: {
                  mimeType: mimeType || "image/jpeg",
                  data: imageBase64,
                },
              },
              {
                text: `You are a smart shopping assistant for Novamart — a multi-mall ecommerce platform.

Analyze this image and:
1. Identify the product/item shown
2. Determine if this type of product would be available in a premium mall ecosystem (fashion, electronics, accessories, home decor, beauty, food, etc.)
3. Suggest similar products or categories available at Novamart

Respond ONLY in this exact JSON format, no other text:
{
  "productName": "name of the product",
  "category": "product category",
  "available": true or false,
  "confidence": "High",
  "message": "friendly 1-2 sentence message about availability",
  "suggestions": ["suggestion 1", "suggestion 2", "suggestion 3"],
  "searchQuery": "suggested search term for our store"
}`,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 500,
        },
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      return NextResponse.json({ error: `Gemini error: ${err}` }, { status: 500 });
    }

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text || "";

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const result = JSON.parse(jsonMatch[0]);
      return NextResponse.json(result);
    }

    return NextResponse.json({ error: "Could not parse AI response", raw: content }, { status: 500 });
  } catch (error) {
    console.error("AI Search error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
