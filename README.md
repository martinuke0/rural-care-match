# Rural Care Match

Practical matching platform for **home health aides and senior caregivers** in rural America, where demand massively exceeds supply.

## Market Reality
- Rural areas have ~35% fewer home health aides per older adult than urban areas.
- Physician shortage projected 208k by 2039, rural hit hardest (59% shortfall in nonmetro).
- Aging population + low wages + geographic isolation = structural shortage.
- Home care businesses show some of the highest median owner earnings among service businesses (~$223k SDE).

**Profit model**: Charge families $150–300/month subscription for matching + scheduling, or take 10–15% of caregiver wages for placement. Agencies pay for verified caregiver pipeline. Simple, high-margin once density is built in one county.

## Action Plan
1. **Week 1**: Pick one rural county with high aging population (Appalachia, Midwest, Southern rural). Talk to local Area Agency on Aging and 5 home health agencies.
2. **Week 2**: Deploy this app. Collect caregiver profiles (background checks via Checkr later) and family needs.
3. **Week 3**: Make first 5 matches manually if needed. Get testimonials.
4. **Month 2**: Add simple scheduling + payment (Stripe Connect). Expand to adjacent counties.
5. Focus on reliability over features. Trust is everything in care.

## Tech
Clean Next.js 15 + TypeScript + Tailwind. API routes ready for Supabase/Postgres + Stripe. Docker included.

Deploy on Vercel in minutes.

Keep it simple. Solve the real problem: finding someone trustworthy who will show up in a place with few options.