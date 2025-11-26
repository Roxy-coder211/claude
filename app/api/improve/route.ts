import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const hasApiKey = process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY !== 'your_api_key_here';

const anthropic = hasApiKey ? new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
}) : null;

// 演示模式响应 (Demo mode responses)
const demoResponses: Record<string, string> = {
  headline: "Founder & CEO at TechStart | Scaling AI Solutions to $5M ARR | Ex-Google Engineering Lead | Helping Founders Build High-Performing Teams",
  about: `I'm on a mission to democratize AI for businesses of all sizes.

After spending 5 years leading engineering teams at Google, I realized that most startups struggle to leverage AI effectively. That's why I founded TechStart in 2021. In just 2 years, we've helped 100+ companies integrate AI into their workflows, growing from 0 to $5M ARR.

My journey hasn't been linear. I've failed at two startups before this one, raised and lost funding, and learned painful lessons about product-market fit. But those experiences taught me what really matters: solving real problems for real people.

Today, I'm passionate about sharing what I've learned. I regularly write about fundraising, team building, and the messy reality of startup life. If you're a founder navigating similar challenges, let's connect.`,
  experience: "Led TechStart from concept to $5M ARR in 24 months by building a world-class team of 25 across engineering, product, and sales. Secured $3M in seed funding from top-tier VCs and established partnerships with 3 Fortune 500 companies. Implemented agile methodologies that increased shipping velocity by 3x while maintaining 99.9% uptime.",
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { section, content, context } = body;

    if (!section || !content) {
      return NextResponse.json({
        success: false,
        error: 'Section and content are required',
      }, { status: 400 });
    }

    // 演示模式 - 返回模拟数据 (Demo mode - return mock data)
    if (!hasApiKey) {
      await new Promise(resolve => setTimeout(resolve, 2000)); // 模拟 API 延迟

      return NextResponse.json({
        success: true,
        improved: demoResponses[section] || content,
        demo: true,
      });
    }

    let prompt = '';

    switch (section) {
      case 'headline':
        prompt = `You are a LinkedIn optimization expert for founders. Improve this LinkedIn headline to maximize authority and discoverability.

Current headline: "${content}"

Create an improved version that:
- Is compelling and shows unique value
- Includes relevant keywords for founders
- Uses the format: Role | Value Prop | Credibility Signal
- Stays under 220 characters
- Focuses on outcomes and impact

Return ONLY the improved headline, no explanation.`;
        break;

      case 'about':
        prompt = `You are a LinkedIn optimization expert for founders. Improve this About section to build authority and connection.

Current about section:
"${content}"

Create an improved version that:
- Opens with a compelling hook about impact
- Tells a founder story with credibility signals
- Includes 2-3 short paragraphs
- Has a clear call-to-action
- Uses conversational but professional tone
- Includes relevant keywords naturally

Return ONLY the improved about section, no explanation.`;
        break;

      case 'experience':
        prompt = `You are a LinkedIn optimization expert for founders. Improve this experience description.

Current experience:
"${content}"

${context ? `Context: ${JSON.stringify(context)}` : ''}

Create an improved version that:
- Leads with impact and results
- Includes specific metrics and achievements
- Uses strong action verbs
- Is concise but compelling (2-3 sentences)
- Focuses on outcomes over responsibilities

Return ONLY the improved experience description, no explanation.`;
        break;

      default:
        return NextResponse.json({
          success: false,
          error: 'Invalid section type',
        }, { status: 400 });
    }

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

    const improved = message.content[0].type === 'text' ? message.content[0].text : '';

    return NextResponse.json({
      success: true,
      improved: improved.trim(),
    });
  } catch (error) {
    console.error('Improvement error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to generate improvement',
    }, { status: 500 });
  }
}
