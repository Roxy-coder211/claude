import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { topic, angle, context } = body;

    if (!topic) {
      return NextResponse.json({
        success: false,
        error: 'Topic is required',
      }, { status: 400 });
    }

    const prompt = `You are a LinkedIn content expert for founders. Create an engaging LinkedIn post.

Topic: ${topic}
${angle ? `Angle: ${angle}` : ''}
${context ? `Context: ${context}` : ''}

Create a LinkedIn post that:
- Opens with a hook that stops the scroll
- Shares valuable insights or lessons
- Uses short paragraphs for readability
- Includes a clear call-to-action
- Is authentic and personal (founder voice)
- Is 150-250 words
- Uses line breaks for easy reading

Format:
- Don't use hashtags in the main text
- Write in first person
- Be conversational but professional
- Focus on one clear message

Return the post content followed by a line of suggested hashtags (3-5 hashtags).`;

    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const fullText = message.content[0].type === 'text' ? message.content[0].text : '';

    const parts = fullText.split(/\n\n(?=#)/);
    const content = parts[0]?.trim() || fullText;
    const hashtagLine = parts[1]?.trim() || '';

    const hashtags = hashtagLine
      .split(/\s+/)
      .filter(word => word.startsWith('#'))
      .slice(0, 5);

    return NextResponse.json({
      success: true,
      content,
      hashtags,
      fullText,
    });
  } catch (error) {
    console.error('Post generation error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to generate post',
    }, { status: 500 });
  }
}
