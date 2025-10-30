# Mindful Journal - Privacy-First AI Journaling

A privacy-first personal journal application powered by Chrome's Built-in AI APIs. All your thoughts stay on your device with zero external data transmission.

## Features

### Core Functionality
- **Private Journaling**: Create, edit, and delete journal entries with rich text support
- **Mood Tracking**: Track your emotional state with each entry
- **AI Writing Assistant**: Get writing prompts, improve text, and expand ideas using Chrome's Prompt API, Writer API, and Rewriter API
- **AI-Powered Insights**: Generate weekly and monthly summaries using Chrome's Summarizer API
- **Mood Analytics**: Visualize mood trends over time with interactive charts
- **Streak Tracking**: Monitor your journaling consistency with daily streak counters

### Privacy & Data
- **100% Local Storage**: All data stored in browser localStorage
- **No External Requests**: Zero network calls, complete offline functionality
- **Data Portability**: Export/import your journal data as JSON
- **Service Worker**: Full PWA support for offline access

### Accessibility
- **WCAG 2.1 AA Compliant**: Semantic HTML, ARIA labels, keyboard navigation
- **Screen Reader Support**: Comprehensive accessibility features
- **Focus Management**: Clear focus indicators and skip-to-content links
- **Error Boundaries**: Graceful error handling with recovery options

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **AI**: Chrome Built-in AI APIs (Prompt, Writer, Rewriter, Summarizer)
- **Storage**: Browser localStorage
- **PWA**: Service Worker for offline support

## Chrome Built-in AI APIs Used

1. **Prompt API**: Generate contextual writing prompts based on mood
2. **Writer API**: Expand ideas and generate additional content
3. **Rewriter API**: Improve and enhance existing journal entries
4. **Summarizer API**: Create weekly and monthly insights from entries

## Getting Started

### Prerequisites

- Chrome Canary (version 127+) with Built-in AI features enabled
- Node.js 18+ and npm/yarn/pnpm

### Installation

\`\`\`bash
# Clone the repository
git clone https://github.com/yourusername/mindful-journal.git

# Navigate to project directory
cd mindful-journal

# Install dependencies
npm install

# Run development server
npm run dev
\`\`\`

Visit `http://localhost:3000` to see the application.

### Enabling Chrome Built-in AI

1. Download Chrome Canary
2. Navigate to `chrome://flags`
3. Enable the following flags:
   - `#optimization-guide-on-device-model`
   - `#prompt-api-for-gemini-nano`
   - `#summarization-api-for-gemini-nano`
   - `#rewriter-api-for-gemini-nano`
   - `#writer-api-for-gemini-nano`
4. Restart Chrome Canary

## Project Structure

\`\`\`
mindful-journal/
├── app/
│   ├── page.tsx              # Home page with recent entries
│   ├── write/page.tsx        # New entry creation
│   ├── insights/page.tsx     # AI insights dashboard
│   ├── settings/page.tsx     # Settings and data management
│   └── entry/[id]/           # Entry detail and edit pages
├── components/
│   ├── ai-writing-assistant.tsx  # AI features sidebar
│   ├── mood-selector.tsx         # Mood selection UI
│   ├── mood-chart.tsx            # Mood visualization
│   └── ui/                       # shadcn/ui components
├── lib/
│   ├── chrome-ai.ts          # Chrome AI API wrappers
│   ├── storage.ts            # localStorage utilities
│   └── types.ts              # TypeScript types
└── public/
    ├── sw.js                 # Service Worker
    └── manifest.json         # PWA manifest
\`\`\`

## Privacy Commitment

Mindful Journal is built with privacy as the foundation:

- **No Analytics**: No tracking, no telemetry, no user data collection
- **No External APIs**: All AI processing happens locally via Chrome Built-in AI
- **No Cloud Storage**: Your journal entries never leave your device
- **No Authentication**: No accounts, no servers, no data breaches
- **Open Source**: Fully transparent codebase for security auditing

## Data Export/Import

Your data is yours. Export your journal anytime:

1. Go to Settings
2. Click "Export Data"
3. Save the JSON file securely

To import:

1. Go to Settings
2. Click "Import Data"
3. Select your backup JSON file

## Browser Compatibility

- **Required**: Chrome Canary 127+ with Built-in AI flags enabled
- **Recommended**: Latest Chrome Canary for best AI performance
- **Not Supported**: Other browsers (Chrome Built-in AI is Chrome-exclusive)

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## License

MIT License - see LICENSE file for details

## Acknowledgments

- Created by Mohammad Radwan
- Built for the Google Chrome Built-in AI Challenge 2025
- Powered by Chrome's Gemini Nano AI model
- UI components from shadcn/ui
- Icons from Lucide

## Support

For issues or questions:
- Open a GitHub issue
- Check the Chrome AI documentation
- Review the accessibility report

---

**Built with privacy, powered by AI, designed for you.**
