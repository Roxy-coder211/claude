import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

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
