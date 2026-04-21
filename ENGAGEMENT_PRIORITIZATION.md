# Music Catalog Engagement-Based Prioritization

## Overview

The Trey Trizzy catalog now uses **analytics-informed prioritization** to gradually reflect what users actually engage with, while maintaining stability through a carefully designed tier system.

## System Architecture

### Three-Tier Priority System

```
TIER 0 (Featured)
├─ Explicitly marked as featured via isFeatured flag
├─ Always appears at top (manual curation preserved)
└─ Manually managed - no change to existing workflow

TIER 1 (Local Playback)
├─ Releases playable on-site for signed-in users
├─ Higher intent signal - users ready to listen now
└─ Ranked second, before streaming-only

TIER 2 (Streaming-Only)
├─ Catalog entries only available on streaming platforms
├─ Lower-intent signal - requires platform redirect
└─ Ranked third, discoverable but not promoted
```

### Secondary Sort: Engagement Data with Recency Decay

**Within each tier**, releases are sorted by decayed engagement score:

```
Engagement Score Calculation:
- Press Play clicks      × 3   (highest intent - direct playback)
- Choose Platform clicks × 1.5 (medium intent - platform selection)
- Platform Pill clicks   × 0.5 (low intent - platform exploration)

Normalized to 0-100 scale (50 total interactions = 100 points)

Recency Decay:
- Decay rate: 3% per week since last engagement data update
- Formula: decayedScore = baseScore × (0.97 ^ weeksElapsed)
- Prevents old high-engagement releases from permanently dominating
- Gives new releases a fair chance to surface organically

Examples:
- Updated today: 85 → 85.0 (no decay)
- Updated 4 weeks ago: 85 → 81.3 (4.1% total decay)
- Updated 10 weeks ago: 85 → 74.1 (12.8% total decay)
- Updated 20 weeks ago: 85 → 59.8 (29.6% total decay)
```

### Tertiary Sort: Release Date

**Within the same decayed engagement level**, newer releases appear first, ensuring recency bias isn't completely eliminated.

## Data Flow

```
User Interaction (Frontend)
    ↓
Analytics Event Tracking (lib/analytics.ts)
    ↓
Vercel Analytics Dashboard
    ↓
Manual Review (every 7-14 days)
    ↓
Event Counts Extraction
    ↓
Analytics Sync Utility (lib/analytics-sync.ts)
    ↓
Engagement Score Calculation
    ↓
Update RELEASE_ENGAGEMENT_DATA (lib/engagement-data.ts)
    ↓
Deploy
    ↓
getListenCatalog() applies engagement data (lib/listen-catalog.ts)
    ↓
Catalog ordering reflects user behavior
```

## Key Implementation Files

### 1. `lib/analytics.ts` (Tracking)
- Captures user interactions as events
- Tracks: `press_play_click`, `choose_platform_click`, `platform_pill_click`
- Records: releaseId, section (home/listen/watch), timestamp

### 2. `lib/engagement-data.ts` (Storage)
- Stores engagement metrics per release
- Calculates engagement scores from event counts
- `RELEASE_ENGAGEMENT_DATA` object holds all current data
- Updated periodically based on analytics review

### 3. `lib/analytics-sync.ts` (Utilities)
- Helper functions for calculating engagement scores
- `prepareEngagementUpdate()` - processes raw analytics
- `formatEngagementReport()` - displays leaderboard
- Future: could be automated via scheduled jobs

### 4. `lib/listen-catalog.ts` (Sorting)
- `getCatalogPriority()` - determines tier (0, 1, or 2)
- `getListenCatalog()` - implements three-level sorting with decay
- Uses `getDecayedEngagementScore()` as tiebreaker within tiers
- Decay reduces engagement scores by 3% per week since last update

### 5. `lib/engagement-data.ts` (Decay Calculation)
- `getDecayedEngagementScore()` - applies recency decay to engagement score
- Decay formula: `decayedScore = baseScore × (0.97 ^ weeksElapsed)`
- Automatically calculated from `lastUpdated` timestamp
- Returns rounded score (1 decimal place)

## How to Maintain the System

### Weekly/Bi-weekly Review Cycle

1. **Review Vercel Analytics Dashboard**
   - Filter by date range (7 or 14 days)
   - Look at event metrics per release:
     - `press_play_click` count
     - `choose_platform_click` count
     - `platform_pill_click` count

2. **Prepare Updates**
   ```typescript
   import { prepareEngagementUpdate, formatEngagementReportWithDecay } from '@/lib/analytics-sync'

   const updates = prepareEngagementUpdate({
     '1': { pressPlay: 24, choosePlatform: 8, platformPill: 15 },
     '2': { pressPlay: 12, choosePlatform: 18, platformPill: 22 },
     // ... other releases
   })

   // Review output for anomalies
   console.log(updates)
   ```

3. **Preview Decay Impact** (Optional)
   - Before committing new data, see how decay affects scores:
   ```typescript
   import { formatEngagementReportWithDecay } from '@/lib/analytics-sync'

   // Shows before/after decay for all releases
   console.log(formatEngagementReportWithDecay())
   ```
   - This helps identify which old releases are losing ranking power
   - Useful for understanding why catalog order changes

3. **Update Engagement Data**
   - Edit `lib/engagement-data.ts`
   - Update `RELEASE_ENGAGEMENT_DATA` object with new event counts and scores
   - **Important**: Set `lastUpdated` to today's date (ISO 8601 format: YYYY-MM-DD)
   - The `lastUpdated` timestamp is used to calculate decay automatically
   - All previous releases' scores will gradually decay from this new update date

4. **Deploy**
   - Commit and push changes
   - Vercel automatically redeploys
   - New catalog ordering takes effect immediately
   - Decay calculation happens at query time (no action needed)

5. **Monitor**
   - Track if catalog order changes as expected
   - Look for any unexpected shifts
   - Verify featured releases stay at top
   - Check that new/recent releases rise naturally

### Example Engagement Update

```typescript
// lib/engagement-data.ts

export const RELEASE_ENGAGEMENT_DATA: Record<string, ReleaseEngagement> = {
  '1': { // Oh My (Single)
    releaseId: '1',
    pressPlayClicks: 24,      // Users clicked "Press Play"
    choosePlatformClicks: 8,  // Users chose a platform
    platformPillClicks: 15,   // Users explored platform options
    engagementScore: 92,      // Calculated: (24*3 + 8*1.5 + 15*0.5) / 50 * 100
    lastUpdated: '2026-04-18',
  },
  '2': {
    releaseId: '2',
    pressPlayClicks: 12,
    choosePlatformClicks: 18,
    platformPillClicks: 22,
    engagementScore: 51,
    lastUpdated: '2026-04-18',
  },
}
```

## Why This Design

### Stability
- **Tier system prevents chaos**: Featured always stays featured, local playback always beats streaming-only
- **Engagement acts as tiebreaker, not replacement**: Changes happen within tiers, not across them
- **Recency decay keeps catalog fresh**: Old high-engagement releases gradually lose ranking power (3% per week)
- **Gradual adoption**: Newly released music starts with default date-based ordering, gains traction over time

### Data-Driven
- **Real user behavior**: Clicks reflect actual intent, not assumptions
- **Weighted signals**: Press Play is 6x more valuable than platform exploration
- **Transparent scoring**: Clear math makes results interpretable
- **Temporal dynamics**: Decay prevents "winner take all" scenarios; strong performers stay relevant while new releases surface

### Maintainable
- **Simple math**: No complex algorithms or ML models
- **Manual control**: Updates are explicit, reviewable, reversible
- **Clear audit trail**: `lastUpdated` timestamps and stored metrics
- **Queryable decay**: No need to recalculate old scores; decay applied at query time automatically

## Future Enhancements

### Automation
- Scheduled job queries Vercel Analytics API
- Calculates engagement scores automatically
- Creates pull request with proposed updates
- Developer reviews and merges

### Refinement
- Time decay: older interactions count less
- Per-platform engagement: Spotify vs Apple Music behavior may differ
- User cohort segmentation: casual vs power users
- A/B testing: randomize catalog order for experimental groups

### Analytics Dashboard
- Admin panel showing engagement leaderboard
- Real-time event streams
- Drill-down into per-release analytics
- Trend charts over time

## Key Constraints

1. **Featured releases are inviolable**
   - `isFeatured` flag always ranks at tier 0
   - Engagement data cannot demote featured releases
   - Manual curation remains the primary signal

2. **Engagement data is historical**
   - Reflects past 7-14 days of behavior
   - Not real-time - updates on manual review cycle
   - Allows time to spot anomalies before deployment

3. **No rank inversion across tiers**
   - Local playback tier will always beat streaming-only
   - Even highly engaged streaming content won't jump above playable content
   - Preserves UX hierarchy

4. **Releases without engagement data default to zero boost**
   - New releases don't get artificial boost
   - Start from release date ordering within tier
   - Gain engagement score only if users actually interact

## Monitoring and Troubleshooting

### Signs the System is Working
- Highly clicked releases gradually move up within their tier
- Featured content remains at top regardless of engagement
- New releases appear with date-based ordering, then reorganize as engagement grows

### Red Flags
- A release suddenly jumps to #1 (check for bot clicks or data corruption)
- Featured releases disappearing from top (check isFeatured flag)
- All engagement scores zero (check if analytics tracking is working)
- Releases ordered differently than expected (review the three sort criteria)

### Debug Commands

```typescript
// In Node REPL with repo context:
import { getEngagementLeaderboard } from '@/lib/engagement-data'
import { getListenCatalog } from '@/lib/listen-catalog'

// See current engagement rankings
console.log(getEngagementLeaderboard())

// Trace specific release through catalog
const catalog = await getListenCatalog(releases)
const myRelease = catalog.find(r => r.localReleaseId === '1')
console.log('Position:', catalog.indexOf(myRelease) + 1)
console.log('Details:', myRelease)
```

## Summary

The engagement-based prioritization system:
- **Respects manual curation** (featured always at top)
- **Reflects user behavior** (Press Play clicks ranked highest)
- **Maintains stability** (tier system prevents chaos)
- **Stays maintainable** (simple math, manual updates)
- **Gradually improves discovery** (real data, not assumptions)

By combining manual curation with data-driven prioritization, the Trey Trizzy catalog becomes both intentionally crafted and organically responsive to what users actually engage with.