# LinkedIn Growth Optimizer for Founders 🚀

An interactive AI-powered tool that helps founders optimize their LinkedIn profiles for maximum reach and authority. Get instant insights, AI-generated improvements, and actionable growth strategies.

![LinkedIn Growth Optimizer](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square&logo=tailwind-css)
![Claude AI](https://img.shields.io/badge/Claude-3.5-violet?style=flat-square)

## ✨ Features

### 📊 Modular Analysis Cards

The tool presents profile analysis in clean, actionable cards instead of overwhelming reports:

- **Headline Optimization** - Analyze and improve your LinkedIn headline with AI
- **About Section** - Transform your about section into a compelling founder story
- **Experience Summaries** - Add quantifiable achievements to your experience
- **Keyword Strength** - Discover missing keywords for better discoverability
- **Visual Banner Templates** - Choose professional banner designs with live preview
- **Weekly Content Planner** - Strategic posting schedule for consistent authority
- **AI Post Generator** - Create engaging LinkedIn posts instantly
- **Growth Metrics** - Track followers, engagement, and reach
- **Next Actions** - Clear checklist of actions to boost your profile

### 🎨 Clean, Flat Design

- Simple geometric shapes (no stock photos)
- Professional gradient color scheme
- Responsive layout for all devices
- Smooth animations and transitions
- Accessible and user-friendly interface

### 🤖 AI-Powered Improvements

Each card includes an **"Improve with AI"** button that:
- Generates optimized content using Claude AI
- Provides copy-to-clipboard functionality
- Allows regeneration for different variations
- Maintains your authentic founder voice

### 📈 Flow

1. **Scan** - Paste your LinkedIn profile text or URL
2. **Get Cards** - Receive modular analysis cards with insights
3. **Improve** - Click to generate AI-optimized versions
4. **Apply** - Copy and update your LinkedIn profile

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- Anthropic API key ([Get one here](https://console.anthropic.com/))

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd claude
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Add your Anthropic API key to `.env`:
```
ANTHROPIC_API_KEY=your_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📖 Usage

### 1. Input Your Profile

Choose one of two input methods:
- **Paste Profile Text**: Copy your LinkedIn profile content directly
- **LinkedIn URL**: Enter your LinkedIn profile URL (coming soon)

Or click **"Load Sample Profile"** to see a demo.

### 2. Analyze

Click **"Analyze My Profile"** to process your profile and generate insights.

### 3. Review Cards

Browse through the modular cards:
- Review evaluation bullets (2-4 per card)
- Check your scores and metrics
- Identify areas for improvement

### 4. Improve with AI

For each optimization card:
1. Click **"Improve with AI"**
2. Wait for Claude to generate optimized content
3. Review the AI-generated version
4. Click **"Copy"** to clipboard
5. Update your LinkedIn profile

### 5. Content Creation

Use the **AI Post Generator**:
1. Select a topic or enter your own
2. Add an optional angle/perspective
3. Click **"Generate Post"**
4. Copy the generated post and hashtags
5. Schedule or publish to LinkedIn

### 6. Track Progress

Use the **Next Actions** card:
- Check off completed tasks
- Track your progress
- Focus on high-priority improvements

## 🏗️ Project Structure

```
claude/
├── app/
│   ├── api/
│   │   ├── analyze/          # Profile analysis endpoint
│   │   ├── improve/          # AI improvement endpoint
│   │   └── generate-post/    # Post generation endpoint
│   ├── dashboard/            # Main dashboard with cards
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Landing page
├── components/
│   ├── cards/
│   │   ├── BaseCard.tsx            # Base card component
│   │   ├── OptimizationCard.tsx    # Profile optimization card
│   │   ├── KeywordCard.tsx         # Keyword analysis card
│   │   ├── BannerCard.tsx          # Banner template picker
│   │   ├── ContentPlannerCard.tsx  # Weekly content planner
│   │   ├── PostGeneratorCard.tsx   # AI post generator
│   │   ├── MetricsCard.tsx         # Growth metrics
│   │   └── NextActionsCard.tsx     # Action checklist
├── lib/
│   └── profileParser.ts      # Profile parsing utilities
├── types/
│   └── index.ts              # TypeScript type definitions
└── public/                   # Static assets
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **AI**: [Claude 3.5 Sonnet](https://www.anthropic.com/claude) via Anthropic SDK
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/) (recommended)

## 🎯 Key Features Explained

### Profile Analysis

The analyzer uses intelligent parsing to extract:
- Headline and character usage
- About section depth and structure
- Experience entries with descriptions
- Keyword density and relevance
- Profile completeness scores

### AI Improvements

Each section can be improved with context-aware prompts:
- **Headline**: Optimized for keywords and impact
- **About**: Structured founder story with CTAs
- **Experience**: Metric-driven achievement descriptions

### Content Planning

Get a strategic weekly posting schedule:
- Monday: Leadership lessons
- Tuesday: Product updates
- Wednesday: Founder journey
- Thursday: Industry insights
- Friday: Team & culture

### Banner Templates

Choose from 6 professional designs:
- Professional Blue
- Creative Purple
- Growth Green
- Bold Orange
- Modern Dark
- Sunset Vibes

Each template includes pattern options (dots, grid, waves, solid).

## 📊 Metrics Tracking

The tool estimates:
- **Followers**: Current network size
- **Engagement**: Average engagement rate
- **Estimated Reach**: Per-post visibility
- **Growth Target**: 90-day follower goal

## 🔒 Privacy & Security

- All processing happens on your device and server
- Profile data stored only in browser session storage
- Data cleared when you close the browser
- API keys secured via environment variables
- No profile data stored in databases

## 🚧 Roadmap

- [ ] LinkedIn URL scraping (via API or browser extension)
- [ ] Export profile data as PDF report
- [ ] Multi-language support
- [ ] A/B testing for headlines
- [ ] Content calendar with scheduling
- [ ] Engagement tracking integration
- [ ] Browser extension for one-click analysis
- [ ] Team collaboration features

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [Claude 3.5 Sonnet](https://www.anthropic.com/claude)
- Designed for founders by founders
- Inspired by the LinkedIn growth community

## 📧 Support

For questions or feedback:
- Open an issue on GitHub
- Check existing discussions
- Review the documentation

---

**Made with ❤️ for the founder community**

Start optimizing your LinkedIn presence today! 🚀
