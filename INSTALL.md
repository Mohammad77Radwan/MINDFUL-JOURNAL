# Installation Guide

## Quick Start

Follow these steps to install and run Mindful Journal locally:

### 1. Download the Project

Download the latest version of the project and extract it to your desired location.

### 2. Install Dependencies

Open a terminal in the project directory and run:

\`\`\`bash
npm install
\`\`\`

If you encounter any dependency conflicts, use:

\`\`\`bash
npm install --legacy-peer-deps
\`\`\`

### 3. Run the Development Server

\`\`\`bash
npm run dev
\`\`\`

The app will be available at `http://localhost:3000`

### 4. Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Chrome AI Setup

To use the AI features, you need Chrome Canary with AI flags enabled:

1. Download Chrome Canary (version 127+)
2. Navigate to `chrome://flags`
3. Enable these flags:
   - `#optimization-guide-on-device-model`
   - `#prompt-api-for-gemini-nano`
   - `#summarization-api-for-gemini-nano`
   - `#rewriter-api-for-gemini-nano`
   - `#writer-api-for-gemini-nano`
   - `#translation-api`
4. Restart Chrome Canary

## Troubleshooting

### npm install fails with dependency conflicts

Run: `npm install --legacy-peer-deps`

### Fonts not loading

The app uses Google Fonts (Inter and JetBrains Mono) which load automatically. No local font files needed.

### Service Worker not registering

Service Workers only work in production builds or on HTTPS. For local development, this is normal and doesn't affect functionality.

### AI features not working

Make sure you're using Chrome Canary with all AI flags enabled (see Chrome AI Setup above).

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Created by Mohammad Radwan

For issues or questions, please check the README.md file.
