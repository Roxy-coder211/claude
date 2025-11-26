import { NextRequest, NextResponse } from 'next/server';
import { parseProfileText, calculateProfileScore, extractKeywords } from '@/lib/profileParser';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url, text } = body;

    let profile;

    if (url) {
      return NextResponse.json({
        success: false,
        error: 'URL scraping not yet implemented. Please use the text input option.',
      }, { status: 400 });
    } else if (text) {
      profile = parseProfileText(text);
    } else {
      return NextResponse.json({
        success: false,
        error: 'Please provide either a URL or profile text',
      }, { status: 400 });
    }

    const scores = calculateProfileScore(profile);
    const keywords = extractKeywords(profile.headline + ' ' + profile.about);

    const analysis = {
      headline: {
        title: 'Headline',
        bullets: [
          `Current length: ${profile.headline.length}/220 characters`,
          scores.headline > 60 ? '✓ Good character usage' : '⚠ Could be more compelling',
          profile.headline.includes('|') ? '✓ Uses separators for clarity' : '⚠ Consider using | to separate value props',
          /founder|ceo|co-founder/i.test(profile.headline) ? '✓ Includes your role' : '⚠ Add your founder role',
        ],
        score: scores.headline,
      },
      about: {
        title: 'About Section',
        bullets: [
          `Current length: ${profile.about.length} characters`,
          scores.about > 50 ? '✓ Good detail level' : '⚠ Add more depth to your story',
          profile.about.toLowerCase().includes('founder') ? '✓ Mentions founder journey' : '⚠ Highlight your founder story',
          profile.about.split('\n').length > 2 ? '✓ Well structured' : '⚠ Break into paragraphs for readability',
        ],
        score: scores.about,
      },
      experience: {
        title: 'Experience Summaries',
        bullets: [
          `${profile.experience.length} position${profile.experience.length !== 1 ? 's' : ''} listed`,
          profile.experience.some(exp => /\$\d+/.test(exp.description)) ? '✓ Includes metrics' : '⚠ Add quantifiable achievements',
          profile.experience.length >= 3 ? '✓ Shows career progression' : '⚠ Consider adding more positions',
          profile.experience.some(exp => exp.description.length > 50) ? '✓ Detailed descriptions' : '⚠ Add more context to roles',
        ],
        score: scores.experience,
      },
      keywords: {
        title: 'Keyword Strength',
        bullets: [
          `${keywords.length} primary keywords identified`,
          keywords.includes('founder') || keywords.includes('startup') ? '✓ Startup terminology present' : '⚠ Add startup/founder keywords',
          keywords.some(k => ['ai', 'tech', 'saas', 'software'].includes(k)) ? '✓ Industry keywords found' : '⚠ Include industry-specific terms',
          '💡 Optimize for: fundraising, scaling, product-market fit',
        ],
        score: scores.keywords,
        keywords,
      },
    };

    return NextResponse.json({
      success: true,
      profile,
      analysis,
      scores,
    });
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to analyze profile',
    }, { status: 500 });
  }
}
