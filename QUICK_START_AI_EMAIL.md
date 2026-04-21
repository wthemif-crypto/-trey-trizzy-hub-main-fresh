# AI Email Draft Generator - Quick Start Guide

## Installation & Setup

### 1. Install Dependencies
```bash
npm install --legacy-peer-deps
```
This installs the new `ai` package along with all existing dependencies.

### 2. Configure Vercel AI Gateway
1. Make sure the project is linked to Vercel
2. Enable AI Gateway for the project/team in Vercel
3. Pull env vars locally so `VERCEL_OIDC_TOKEN` is present

### 3. Set Environment Variable

**For Local Development** (recommended):
```
vercel env pull .env.local
```

This provisions `VERCEL_OIDC_TOKEN` for AI Gateway usage. If needed, you can alternatively set `AI_GATEWAY_API_KEY`.

### 4. Start Development Server
```bash
npm run dev
```

### 5. Test the Feature
1. Navigate to http://localhost:3000/admin (or your dev URL)
2. Go to **Email Blasts** section
3. Look for the **AI Draft Assistant** card (with Sparkles icon)
4. Click **"Open"** to expand
5. Enter a test prompt like:
   ```
   Announce my new single "Grandma's" is out now. 
   Tell fans to stream on Spotify and push them to share.
   Keep it premium but personal.
   ```
6. Click **"Generate Draft"**
7. Review the generated content in the modal
8. Click **"Apply to Email Blast"**
9. Verify the form fields populate
10. Edit as needed, then Save/Test/Send as usual

## Files Added/Modified

### New Files (3)
- `lib/email-ai.ts` - AI generation library
- `app/api/admin/email-ai/generate/route.ts` - Backend API endpoint
- `components/admin/email-ai-draft-assistant.tsx` - UI component

### Modified Files (2)
- `components/admin/email-blasts-manager.tsx` - Integration
- `package.json` - AI SDK dependency

### Documentation (2)
- `AI_EMAIL_IMPLEMENTATION.md` - Full technical documentation
- `QUICK_START.md` - This file

## Feature Overview

### What It Does
- Generates premium, on-brand email content from natural language prompts
- Populates existing Email Blast form fields automatically
- Allows Trey to describe an email and get a draft in seconds
- Never auto-sends (manual review + existing send flow required)

### Where It Lives
- Inside `/admin/email-blasts` page
- Collapsible card titled "AI Draft Assistant" with Sparkles icon
- Above the template/audience selection fields

### Input Options
**Required**:
- Email description (e.g., "Announce my new single")

**Optional**:
- Release title
- Release type (single/album/update/reminder/announcement)
- Release date
- CTA URL
- CTA label
- Tone (luxury/personal/direct/hype)

### Output Generated
The AI creates:
- **Subject line** - punchy, click-worthy
- **Preview text** - compelling inbox preview
- **Headline** - main email heading
- **Body copy** - readable, mobile-friendly message
- **CTA label** - button text (e.g., "Stream Now")
- **CTA URL** - link destination

## Example Workflows

### Workflow 1: Quick Announcement
```
1. Describe: "New song dropped. Tell fans to check it out."
2. Click Generate
3. Click Apply
4. Adjust if needed
5. Send Test → Confirm Send
```

### Workflow 2: Detailed Release
```
1. Fill form:
   - Description: "Album release announcement"
   - Release Title: "Grandma's"
   - Release Type: album
   - Release Date: Friday
   - CTA URL: https://open.spotify.com/album/...
   - Tone: luxury
2. Click Generate
3. Review preview
4. Click Regenerate if you want variants
5. Click Apply
6. Save Draft
7. Send Test
8. Confirm Send
```

### Workflow 3: Testing Tone Variations
```
1. Generate with tone: "luxury"
2. Review draft A
3. Click Regenerate
4. Adjust tone to: "personal"
5. Review draft B
6. Choose the one you prefer
7. Click Apply
```

## Troubleshooting

### Issue: "Vercel AI Gateway is not configured"
**Solution**: 
- Local: Check `.env.local` exists and has the correct key
- Production: Verify key is added in Vercel settings and environment is selected

### Issue: "Could not extract JSON from response"
**Meaning**: Claude didn't return valid JSON
**Solution**: 
- Click Regenerate to retry
- Try rewording the prompt to be more specific
- Contact support if issue persists

### Issue: "Failed to generate email draft" (generic error)
**Meaning**: API communication or parsing failed
**Solution**:
- Check your internet connection
- Verify AI Gateway is enabled and your local/project env vars are available
- Try with fewer optional fields
- Check browser console for more details

### Issue: Generated content is too long/short
**Solution**:
- Edit directly in the Email Blast form after applying
- Regenerate with more specific instructions in the description

### Issue: Generated CTA URL doesn't work
**Solution**:
- Manually enter the correct URL in the CTA URL field
- Or provide the exact URL in optional CTA URL field before generating

## API Rate Limits

**Vercel AI Gateway**:
- Requests: 2 per second
- Tokens: 50,000 per minute (varies by model)

For higher usage, monitor and manage spend in the Vercel AI Gateway dashboard first.

## Monitoring Costs

1. Log into https://console.anthropic.com
2. Go to Usage dashboard
3. Monitor token usage and estimated costs
4. Claude 3.5 Sonnet: ~$15 per 1M output tokens

Typical draft = ~1000 tokens = ~$0.015 cost

## Tips & Best Practices

✓ **Be specific**: "Announce my album drops Friday" works better than "write an email"

✓ **Use metadata**: Providing release title, date, and tone improves results

✓ **Adjust tone**: Try different tones to find what works for your audience

✓ **Manual touch-up**: AI drafts are starting points - adjust copy to be even more personal

✓ **Test first**: Always send a test to contact@treytrizzy.com before live send

✓ **Review carefully**: Verify links, dates, and offers work before sending

✓ **Keep it fresh**: Regenerate if the first draft feels generic

## Keyboard Shortcuts
- No special shortcuts yet (could be added in future)

## Accessibility Notes
- All inputs have proper labels
- Error messages are clear and actionable
- Keyboard navigation supported throughout

## Performance
- Generation: Typically 3-8 seconds depending on internet
- No database overhead (all client-side state)
- API call only when you click "Generate"

## Privacy & Data
- Your prompts are sent through Vercel AI Gateway
- Generated drafts only saved if you click "Apply" (stored in form state)
- Drafts persisted only if you click "Save Draft" (stored in Supabase)
- No analytics/logging of AI interactions

## Support
- Technical questions: See `AI_EMAIL_IMPLEMENTATION.md`
- API issues: https://console.anthropic.com/support
- Feature requests: Discuss with team

---

**Version**: 1.0
**Last Updated**: April 20, 2026
**Status**: Production Ready (pending testing)
