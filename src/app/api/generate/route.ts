import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || "sk-48987c1a1dc246ecb1b52a01647e8b16",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { webinarTitle, topic, speakers, targetAudience, dateTime, keyTakeaways } =
      await req.json();

    const prompt = `You are an expert content marketer specializing in webinar promotion. Generate a complete webinar description package based on:

- Webinar Title: ${webinarTitle}
- Topic: ${topic}
- Speakers: ${speakers}
- Target Audience: ${targetAudience}
- Date/Time: ${dateTime}
- Key Takeaways: ${keyTakeaways}

Create a complete webinar promotional package including:
1. Registration Page Description (compelling hook, 150-200 words)
2. Speaker Bios (individual professional bios for each speaker)
3. Full Agenda (timed agenda with session descriptions)
4. Target Audience Persona Description
5. "What Attendees Will Learn" section (bullet points)
6. Pre-Webinar Email Sequence (3 emails: save the date, reminder 1 week out, reminder 1 day out)
7. Social Media Posts (LinkedIn, Twitter/X, Facebook variants)

Format as a well-structured markdown document with clear sections. Make it compelling and conversion-focused.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are an expert content marketer and webinar promoter. Create compelling, conversion-focused webinar descriptions.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const generatedContent =
      completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ result: generatedContent });
  } catch (error: unknown) {
    console.error("Error generating webinar description:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate description" },
      { status: 500 }
    );
  }
}
