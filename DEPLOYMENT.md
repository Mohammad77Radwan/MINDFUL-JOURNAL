# Deployment Guide - Mindful Journal

This guide will help you deploy Mindful Journal to production and submit it to the Chrome AI Challenge 2025.

## Prerequisites

Before deploying, ensure you have:

1. **Chrome Canary** (version 127+) installed for testing
2. **Chrome AI flags enabled** (see Testing Instructions in README.md)
3. **GitHub account** for repository hosting
4. **Hosting platform account** (Netlify, GitHub Pages, or similar)

## Quick Deploy

The fastest way to deploy Mindful Journal:

1. **Push to GitHub**
   \`\`\`bash
   git init
   git add .
   git commit -m "Initial commit: Mindful Journal for Chrome AI Challenge 2025"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/mindful-journal.git
   git push -u origin main
   \`\`\`

2. **Deploy to Hosting Platform**
   
   **Option A: Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "New Site from Git"
   - Import your GitHub repository
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Click "Deploy" (no configuration needed!)
   
   **Option B: GitHub Pages**
   - Enable GitHub Pages in repository settings
   - Set source to GitHub Actions
   - Push code and it will auto-deploy

## Manual Deployment

### Build for Production

\`\`\`bash
npm install
npm run build
npm start
\`\`\`

The app will be available at `http://localhost:3000`

### Deploy to Other Platforms

#### Netlify
\`\`\`bash
npm run build
# Upload the .next folder to Netlify
\`\`\`

#### GitHub Pages
\`\`\`bash
npm run build
npm run export
# Upload the out folder to GitHub Pages
\`\`\`

## Chrome AI Challenge Submission

### Required Materials

1. **Demo Video** (< 3 minutes)
   - Use the script in `DEMO_SCRIPT.md`
   - Show all 6 Chrome AI APIs in action
   - Demonstrate privacy features (no network requests)
   - Highlight offline functionality

2. **GitHub Repository**
   - Make repository public
   - Include all documentation files
   - Add screenshots to `/public/screenshots/`

3. **Live Demo**
   - Deploy to Vercel or similar platform
   - Test in Chrome Canary with AI flags enabled
   - Verify all features work

4. **Devpost Submission**
   - Project name: **Mindful Journal**
   - Tagline: *Privacy-first AI journaling that keeps your thoughts completely local*
   - Use content from `submission_summary.md`
   - Add screenshots and demo video
   - Link to GitHub repo and live demo

### Submission Checklist

- [ ] Repository is public on GitHub
- [ ] All documentation files included (README, AI-Audit, privacy_checklist, accessibility_report)
- [ ] Demo video recorded (< 3 minutes)
- [ ] Live demo deployed and tested
- [ ] Screenshots added to repository
- [ ] Devpost submission completed
- [ ] All 6 Chrome AI APIs verified working
- [ ] Privacy audit passed (zero external requests)
- [ ] Accessibility audit passed (WCAG 2.1 AA)

## Testing Before Submission

Run these checks before submitting:

### 1. Functionality Test
- [ ] Create journal entry
- [ ] Edit journal entry
- [ ] Delete journal entry
- [ ] Generate AI writing prompt
- [ ] Improve text with Rewriter API
- [ ] Expand ideas with Writer API
- [ ] Check grammar with Proofreader API
- [ ] Translate text with Translator API
- [ ] Generate weekly summary
- [ ] Generate monthly summary
- [ ] View mood chart
- [ ] Export data
- [ ] Import data

### 2. Privacy Test
- [ ] Open DevTools Network tab
- [ ] Perform all actions
- [ ] Verify ZERO external requests
- [ ] Check localStorage for data persistence

### 3. Offline Test
- [ ] Disconnect from internet
- [ ] Refresh page (should load)
- [ ] Create new entry (should work)
- [ ] Use AI features (should work)
- [ ] Verify no error messages

### 4. Accessibility Test
- [ ] Tab through all interactive elements
- [ ] Verify focus indicators visible
- [ ] Test with screen reader
- [ ] Check color contrast
- [ ] Verify keyboard shortcuts work

## Troubleshooting

### Chrome AI APIs Not Working

**Problem**: AI features show "API not available" errors

**Solution**:
1. Ensure you're using Chrome Canary 127+
2. Enable all required flags in `chrome://flags`
3. Restart Chrome Canary
4. Wait for Gemini Nano to download (check `chrome://components`)

### Service Worker Not Registering

**Problem**: Service Worker fails to register

**Solution**:
- This is expected in development/preview
- Service Worker only registers in production builds
- Deploy to production hosting to test Service Worker

### Build Errors

**Problem**: `npm run build` fails

**Solution**:
\`\`\`bash
rm -rf .next node_modules
npm install
npm run build
\`\`\`

## Support

For issues or questions:
- Check the [README.md](./README.md) for setup instructions
- Review [AI-Audit.md](./AI-Audit.md) for API implementation details
- See [accessibility_report.md](./accessibility_report.md) for WCAG compliance

## License

MIT License - See [LICENSE](./LICENSE) for details

---

**Created by Mohammad Radwan for Chrome AI Challenge 2025**
