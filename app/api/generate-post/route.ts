import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const hasApiKey = process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY !== 'your_api_key_here';

const anthropic = hasApiKey ? new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
}) : null;

// 演示模式帖子模板 (Demo mode post templates)
const demoPostTemplates: Record<string, { content: string; hashtags: string[] }> = {
  default: {
    content: `I almost quit my startup last year.

We were 6 months from running out of money. Our product wasn't gaining traction. Every pitch to investors ended in rejection.

But then something shifted.

Instead of trying to sell what we built, I started listening. Really listening. I spent 2 weeks doing nothing but customer calls. No pitching. Just asking questions.

What I learned changed everything:
→ We were solving the wrong problem
→ Our ideal customer wasn't who we thought
→ The feature we spent 6 months building? Nobody cared about it

So we pivoted. Hard.

We stripped the product down to its core. Rebuilt it around what customers actually needed. And launched in 30 days.

The result? We went from 0 to 50 paying customers in 3 months. Just raised our seed round. And we're now growing 40% MoM.

The lesson: Your vision matters. But customer obsession matters more.

What's the hardest pivot you've had to make?`,
    hashtags: ['#Founders', '#Startups', '#ProductMarketFit', '#Entrepreneurship', '#StartupJourney']
  }
};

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

    // 演示模式 - 返回模拟数据 (Demo mode - return mock data)
    if (!hasApiKey) {
      await new Promise(resolve => setTimeout(resolve, 2500)); // 模拟 API 延迟

      const demo = demoPostTemplates.default;
      return NextResponse.json({
        success: true,
        content: demo.content,
        hashtags: demo.hashtags,
        fullText: `${demo.content}\n\n${demo.hashtags.join(' ')}`,
        demo: true,
      });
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

    const message = await anthropic!.messages.create({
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
