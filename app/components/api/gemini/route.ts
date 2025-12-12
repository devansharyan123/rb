// app/api/gemini/route.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const MODEL = 'models/gemini-2.0-flash'; // user-specified model
const BASE_URL = 'https://generativelanguage.googleapis.com/v1beta';

type Body = {
  prompt?: string;
};

export async function POST(req: NextRequest) {
  try {
    const { prompt } = (await req.json()) as Body;
    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json({ error: 'Missing prompt' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'Server missing GEMINI_API_KEY' }, { status: 500 });
    }

    const url = `${BASE_URL}/${MODEL}:generateContent`;

    const payload = {
      // Simple single-turn request. The docs expect `contents: [{ parts: [{ text: ... }] }]`
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      // forward a helpful error message
      console.error('Gemini error', data);
      return NextResponse.json(
        { error: 'Gemini API error', details: data },
        { status: res.status ?? 500 }
      );
    }

    // Docs: response.candidates[0].content.parts[0].text (safe navigation)
    const text =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ??
      data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text).join(' ') ??
      null;

    return NextResponse.json({ text, raw: data });
  } catch (err) {
    console.error('server error', err);
    return NextResponse.json({ error: 'Server error', details: String(err) }, { status: 500 });
  }
}
