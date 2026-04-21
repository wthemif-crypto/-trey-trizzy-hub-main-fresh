# Engagement Refresh Pipeline - Deployment Guide

## System Overview

The automated engagement refresh system tracks user interactions (clicks on Press Play, Choose Platform, Platform Pills) and updates release rankings based on real engagement metrics. This system runs on a schedule and automatically refreshes every 24 hours at 8 AM UTC.

**Status**: Ready for production deployment

## Prerequisites

### 1. Supabase Setup

The migration file exists at [supabase/migrations/20260418_release_engagement_automation.sql](supabase/migrations/20260418_release_engagement_automation.sql)

#### Action Required:
Apply the migration to your Supabase database:

1. Go to Supabase Dashboard → Your Project → SQL Editor
2. Create a new query
3. Copy the contents of [supabase/migrations/20260418_release_engagement_automation.sql](supabase/migrations/20260418_release_engagement_automation.sql)
4. Run the migration

**Verification**: After running, you should have these tables in the `public` schema:
- `release_engagement_events` - tracks user clicks
- `release_engagement_scores` - stores calculated engagement scores
- `release_engagement_refresh_runs` - tracks refresh job history

### 2. Vercel Environment Variables

Go to Vercel → Project Settings → Environment Variables and add:

#### Required for Automation:
- **SUPABASE_SERVICE_ROLE_KEY** (Production only)
  - Retrieve from Supabase Dashboard → Settings → API
  - Copy the "Service Role" key
  - **Security**: This is a sensitive secret. Never commit to git or expose client-side.

- **CRON_SECRET** (Production only)
  - Generate a strong random string (e.g., `openssl rand -hex 32`)
  - Use the same value for Authorization header when testing manually
  - Protects the cron endpoint from unauthorized calls

#### Optional Development:
- No environment variables needed for local development
- The system has built-in fallback to static `RELEASE_ENGAGEMENT_DATA`

### 3. Deployment

The cron configuration is already in [vercel.json](vercel.json):

```json
{
  "crons": [
    {
      "path": "/api/cron/refresh-engagement",
      "schedule": "0 8 * * *"
    }
  ]
}
```

This schedules automatic refreshes **daily at 8 AM UTC**.

#### Deployment Steps:
1. Ensure `SUPABASE_SERVICE_ROLE_KEY` and `CRON_SECRET` are set in Vercel
2. Commit all changes and push to `main` branch
3. Vercel automatically deploys and enables the scheduled cron job

## Testing & Verification

### Test 1: Manual Trigger with Force Refresh

Trigger the endpoint manually to verify everything works:

```bash
curl -X GET "https://treytrizzy.com/api/cron/refresh-engagement?force=1" \
  -H "Authorization: Bearer YOUR_CRON_SECRET"
```

**Expected Response** (success):
```json
{
  "ok": true,
  "status": 200,
  "skipped": false,
  "message": "Refreshed X release score(s) from Y engagement event(s).",
  "processedEvents": Y,
  "releasesScored": X,
  "windowStartedAt": "2026-04-04T08:00:00.000Z",
  "windowEndedAt": "2026-04-18T08:00:00.000Z"
}
```

### Test 2: Check Score Table Population

After a successful run, verify scores were written:

In Supabase Dashboard → SQL Editor:
```sql
SELECT * FROM public.release_engagement_scores
ORDER BY engagement_score DESC LIMIT 10;
```

You should see releases with:
- `engagement_score` (0-100)
- `last_refreshed_at` (today's date)
- Click counts for each event type

### Test 3: Verify Catalog Ranking Updated

Visit [/listen](https://treytrizzy.com/listen) and verify:
- Featured releases still appear at top (manual override)
- Within each tier, releases with higher engagement appear first
- Decay is applied (releases updated 10+ weeks ago gradually lose rank)

### Test 4: Check Refresh Run History

In Supabase Dashboard → SQL Editor:
```sql
SELECT * FROM public.release_engagement_refresh_runs
ORDER BY id DESC LIMIT 5;
```

You should see:
- Status: `success` (or `running` if currently executing)
- `finished_at` timestamp
- `processed_events` count
- `releases_scored` count

## Integration Points

### Frontend Event Tracking

Events are automatically tracked from these components:
- `components/home/featured-release.tsx` - Press Play, platform pills
- `components/listen/featured-release-section.tsx` - Press Play, platform pills
- `components/listen/release-grid.tsx` - All CTA interactions
- `components/watch/video-hero.tsx` - Release interactions

Events are sent to [lib/analytics.ts](lib/analytics.ts):
- `trackPressPlay()` - weight: 3x
- `trackChoosePlatform()` - weight: 1.5x
- `trackPlatformPillClick()` - weight: 0.5x

### Catalog Ranking Logic

[lib/listen-catalog.ts](lib/listen-catalog.ts) → `getListenCatalog()`:

1. **Load persisted scores**: `getPersistedReleaseEngagement()`
   - Queries `release_engagement_scores` table
   - Falls back to static data if Supabase unavailable

2. **Apply three-tier sort**:
   - Priority 0: Featured releases (manual override)
   - Priority 1: Local playback supported
   - Priority 2: Streaming-only

3. **Within tiers**: Use decayed engagement score as tiebreaker
   - Formula: `baseScore × (0.97 ^ weeksElapsed)`
   - Example: 85-point release from 10 weeks ago → ~74.1 points

4. **Final tiebreaker**: Newest releases first

## Fallback Behavior

The system is designed to never break the public site:

1. **No Supabase connection**: Falls back to static `RELEASE_ENGAGEMENT_DATA`
2. **Cron job fails**: Previous score snapshot persists in database
3. **Missing environment variables**:
   - Development: Works with static fallback
   - Production: Cron endpoint returns error, but site stays up
4. **Database errors**: Caught and logged, response includes error details

## Monitoring & Maintenance

### Weekly Review

1. Check Vercel logs for `/api/cron/refresh-engagement`
   - Look for successful runs and event counts
   - Monitor for any persistent errors

2. Review release rankings
   - Visit [/listen](https://treytrizzy.com/listen)
   - Verify the order makes sense
   - Look for unexpected catalog changes

### Manual Score Updates (if needed)

If you want to manually update engagement data outside the automated schedule:

1. **Prepare updates** using analytics dashboard
2. **Use the preview function** to see decay impact:
   ```typescript
   import { formatEngagementReportWithDecay } from '@/lib/analytics-sync'
   console.log(formatEngagementReportWithDecay())
   ```
3. **Update** [lib/engagement-data.ts](lib/engagement-data.ts)
4. **Deploy** - changes take effect immediately

### Troubleshooting

| Issue | Cause | Fix |
|-------|-------|-----|
| Cron endpoint returns 401 | `CRON_SECRET` not set or incorrect | Verify env var in Vercel |
| "Missing SUPABASE_SERVICE_ROLE_KEY" | Service role key not in env | Add to Vercel settings |
| Score table stays empty | Cron job hasn't run yet | Wait for 8 AM UTC or trigger manually |
| Catalog order unchanged | No engagement events recorded | Verify analytics tracking is firing |
| Old releases always rank first | Decay not applied | Check `lastUpdated` timestamp in DB |

## Security Checklist

- [x] Service role key is production-only, never in .env.local
- [x] `CRON_SECRET` protects the endpoint with Bearer token
- [x] Event recording validates event types with database constraints
- [x] RLS policies (row-level security) enabled on all engagement tables
- [x] No client-side access to service role credentials
- [x] Refresh runs are logged with status tracking
- [x] Fallback behavior prevents site breakage if any component fails

## Next Steps

1. **Apply Supabase migration** (if not done)
2. **Set Vercel environment variables**
3. **Test the endpoint** with `curl` (manual trigger)
4. **Verify score table** contains data
5. **Check catalog ranking** reflects engagement
6. **Deploy to production** when ready

---

For questions about the engagement system, see [ENGAGEMENT_PRIORITIZATION.md](ENGAGEMENT_PRIORITIZATION.md).
