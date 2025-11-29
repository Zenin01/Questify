# 🚀 Questify Phase 2 - Strategic Prioritization

## Current State
✅ **Phase 1 Complete**: Core app with 8 pages, authentication, Redux state, chat, communities, profiles
✅ **PrototypeHub Created**: Dopamine Lab with static data for 9 advanced modules
✅ **Stable Branch**: `/questify ver1` is production-ready with zero compilation errors
✅ **Prototype Available**: `/questify-prototype` ready for experimental features

---

## Phase 2 Roadmap: 5 Strategic Clusters

### 🎯 **Cluster 1: Quest Progression System** ⭐ **RECOMMENDED FIRST**
**Why First?** Core mechanic that powers engagement; other features depend on it

#### What Exists
- Quest catalog (3 template quests in PrototypeHub)
- Checkpoint system (4 stages per quest)
- Static reward data

#### What to Build
1. **Quest State Slice** (5 KB)
   - Active quests (per user)
   - Progress tracking (0-100%)
   - Checkpoint completion
   - XP earned
   - Quest history

2. **Quest Discovery Page** (15 KB)
   - Filter by difficulty (Common, Uncommon, Rare, Legendary)
   - Filter by category (Build, Learn, Connect, Care)
   - Search and sort
   - Accept/Abandon quest
   - Real-time progress bars

3. **Quest Detail Modal** (10 KB)
   - Full quest description
   - Checkpoint breakdown with interactive checklist
   - Reward preview (XP, badges, sigils)
   - Time estimate and difficulty badge
   - Share to community

4. **Notification System** (8 KB)
   - Quest start reminders
   - Checkpoint completion celebrations
   - Milestone unlocks (10%, 50%, 100%)
   - Community challenges

**Effort**: 3-4 days | **Impact**: 🔴🔴🔴 Critical
**Backend Hooks**: 
- `GET /api/quests` - all available quests
- `POST /api/quests/:id/accept` - start quest
- `PATCH /api/quests/:id/progress` - update checkpoint
- `GET /api/user/quests` - active + completed

---

### 🎮 **Cluster 2: Battle Pass & Seasonal Events** ⭐ **RECOMMENDED SECOND**
**Why Second?** Leverages quest progression for XP accumulation

#### What Exists
- 3-tier battle pass mockup in PrototypeHub
- Static reward definitions

#### What to Build
1. **Battle Pass UI** (12 KB)
   - Visual tier ladder (1-50)
   - XP progress bars per tier
   - Free vs Premium tracks
   - Reward previews (cosmetics, XP boosts, creator coins)
   - Premium unlock button

2. **Seasonal Events Module** (10 KB)
   - Event calendar (duration: 4 weeks)
   - Event cards with milestones
   - Leaderboard per event
   - Event-specific quests
   - Countdown timers

3. **Cosmetics System** (8 KB)
   - Avatar frame library
   - Emoji unlocks
   - Badge collection
   - Apply cosmetics to profile
   - Preview system

4. **Streak Tracker** (5 KB)
   - Daily login streaks
   - Quest completion streaks
   - Multiplier bonuses (1.5x XP at 7-day streak)
   - Streak freeze (pay coins to skip a day)

**Effort**: 3-4 days | **Impact**: 🔴🔴🔴 High retention
**Backend Hooks**:
- `GET /api/battle-pass` - current season info
- `PATCH /api/user/battle-pass` - claim tier rewards
- `GET /api/events` - active seasonal events
- `GET /api/leaderboard/:eventId` - competition

---

### 🎤 **Cluster 3: Media & AMA Tooling** ⭐ **RECOMMENDED THIRD**
**Why Third?** Unlocks voice/video features; most complex integration

#### What Exists
- 3 voice pod templates in PrototypeHub
- 3 live programming formats (Campus Radio, Watch Party, Arena)
- Static listener data

#### What to Build
1. **Voice Pod Creation** (12 KB)
   - Pod wizard (name, vibe, capacity, gating)
   - 4 gating options (Open, Role-based, XP requirement, Premium)
   - Feature selection (reactions, polls, whiteboard)
   - Publish and share

2. **Pod Dashboard** (15 KB)
   - Join/create buttons
   - Active pods with live listener count
   - Pod controls (mute, eject, record)
   - Participant list with roles
   - Reaction menu (emojis, reactions)

3. **AMA-Specific Features** (10 KB)
   - Q&A submission system
   - Upvote/pin questions
   - Timer-based segments
   - Auto-transcript generation
   - Clip extraction

4. **Media Playback & Archive** (8 KB)
   - Pod recordings library
   - Search and filter archived sessions
   - Timestamp navigation
   - Shareable clips
   - Transcript search

**Effort**: 5-6 days | **Impact**: 🔴🔴🔴 Differentiation
**Backend Hooks**:
- `POST /api/pods` - create voice pod
- `GET /api/pods` - list active
- `POST /api/pods/:id/join` - enter pod (Agora/Twilio webhook)
- `GET /api/pods/:id/recordings` - past sessions
- `POST /api/pods/:id/questions` - Q&A submission

---

### 🤖 **Cluster 4: AI Personalization & Sidekick**
**Why Fourth?** Enhances UX but not required for MVP; needs NLP infrastructure

#### What Exists
- 3 AI companion concepts in PrototypeHub (Sidekick, Mood-Adaptive UI, Highlight Reels)

#### What to Build
1. **Questify Sidekick** (15 KB)
   - Room summary generation (Claude or GPT-4)
   - Smart notifications (surface relevant conversations)
   - Draft assistant (help compose messages)
   - Collaborator matching (find compatible peers)
   - Sidebar widget

2. **Mood-Adaptive Theming** (8 KB)
   - Detect user context (time of day, activity type)
   - Shift UI colors (focus mode: blue/grey; social mode: pink/purple)
   - Adaptive music recommendations
   - Background intensity toggle
   - Save preferences

3. **Highlight Reels** (10 KB)
   - Weekly summary generation
   - Auto-curate top moments
   - Create shareable stories
   - Embed clips + stats
   - Archive for portfolio

**Effort**: 4-5 days | **Impact**: 🔴🔴 Delightful (not required)
**Backend Hooks**:
- `POST /api/ai/summarize` - room/week summary
- `POST /api/ai/match` - find collaborators
- `GET /api/ai/highlights` - weekly digest
- `PATCH /api/user/mood` - adaptive settings

---

### 💰 **Cluster 5: Trust Signals & Monetization**
**Why Fifth?** Depends on user profiles being rich; launch last

#### What Exists
- Trust signal concepts (Role signals, Community health, Verification)
- Monetization ideas (Creator coins, Premium studios, Seasonal drops)

#### What to Build
1. **Verification & Role Badges** (10 KB)
   - Professor/recruiter/mentor status display
   - Institutional email verification
   - LinkedIn verification
   - Badge system in profile
   - Role-gated content

2. **Creator Coins & Tipping** (12 KB)
   - Coin wallet (balance display)
   - Tip buttons on profiles/pods
   - Payout history
   - Coin shop (unlock cosmetics)
   - Leaderboard (top creators)

3. **Premium Studios** (10 KB)
   - Studio tier selector
   - Feature unlocks (HD video, larger capacity, custom branding)
   - Billing integration (Stripe)
   - Invoice generation
   - Usage analytics

4. **Community Health Dashboard** (8 KB)
   - Vibe indicators (warmth, activity, response speed)
   - Moderation queue
   - Report system
   - Metrics (weekly growth, retention)

**Effort**: 4-5 days | **Impact**: 🟢🟢 Revenue (future)
**Backend Hooks**:
- `POST /api/users/:id/verify` - badge issuance
- `POST /api/coins/tip` - creator payment
- `GET /api/studios/:id` - premium info
- `POST /api/studios/:id/subscribe` - Stripe webhook

---

## 🎯 Recommended Implementation Order

### **Sprint 1: Quest Progression** (3-4 days)
Focus on core engagement loop. Get users completing tasks and earning XP.

**Deliverable**: Fully functional quest acceptance, progress tracking, notifications
**Demo to Stakeholders**: "See how players progress through challenges"

### **Sprint 2: Battle Pass + Streaks** (3-4 days)
Layer seasonal progression on top of quest XP.

**Deliverable**: Battle pass UI with tier unlocks, streak multipliers working
**Demo**: "Gameplay has seasonal cadence; retention hooks in place"

### **Sprint 3: Voice Pods + AMA Tools** (5-6 days)
Unlock async and sync community features.

**Deliverable**: Pod creation, basic voice join, Q&A system
**Demo**: "Community can gather around content creation"

### **Sprint 4: AI Sidekick (Lite)** (3-4 days)
Start with room summaries and collaborator matching (no complex adaptation yet).

**Deliverable**: Weekly highlights, smart notifications
**Demo**: "AI helps users discover value they created"

### **Sprint 5: Trust & Monetization** (4-5 days)
Final polish for creator ecosystem.

**Deliverable**: Verification badges, tip system working
**Demo**: "Creator/consumer relationship is healthy"

---

## 📊 Feature Dependencies

```
Quest Progression (✨ START HERE)
  ↓
Battle Pass (uses XP earned from quests)
  ↓
Events (uses battle pass as competition tier)
  ↓
Voice Pods (quests can be quest types)
  ↓
AI Sidekick (summarizes pod activity, quest progress)
  ↓
Monetization (creators earned coins from pod activities)
```

---

## 🔌 Backend Integration Strategy

### Phase 2 will require these API families:

1. **Quests** (6 endpoints)
   - Discovery, acceptance, progress, history, abandonment, rewards

2. **Battle Pass** (4 endpoints)
   - Current season info, tier claims, cosmetics catalog, streak tracking

3. **Events** (3 endpoints)
   - Calendar, leaderboards, event-specific quests

4. **Media** (8 endpoints)
   - Pod CRUD, live status, participant management, recordings, transcripts, Q&A

5. **AI** (4 endpoints)
   - Summarization, matching, highlights, mood analysis

6. **Monetization** (6 endpoints)
   - Verification, coin transfers, premium subscriptions, payouts

**Total New Endpoints**: ~30
**Estimated Backend Work**: 2-3 weeks with concurrent development

---

## 🛠 Recommended Tech Stack Additions

### For Quest Progression
- Redux slice pattern (already familiar)
- Timestamp utilities for deadlines

### For Battle Pass
- Canvas or SVG for progress visualization
- Confetti animation library for celebrations

### For Voice Pods
- **Agora SDK** (easiest React integration) OR **Twilio** (more flexible)
- WebSocket for real-time participant updates
- Background.js for persistent audio sessions

### For AI Sidekick
- **OpenAI API** (GPT-4) for summaries
- LanceDB or Pinecone for embeddings (collaborator matching)
- Scheduled jobs (Bull queue) for weekly digests

### For Monetization
- **Stripe** for payments
- **SendGrid** for invoice emails

---

## 📋 Static Data → Dynamic Pattern

**PrototypeHub currently uses:**
```typescript
const questCatalog = [ /* 3 hardcoded quests */ ];
const battlePassRewards = [ /* 3 tier examples */ ];
```

**Phase 2 will transition to:**
```typescript
// Fetch from Redux store (which gets from API)
const quests = useAppSelector(state => state.quests.available);
const battlePass = useAppSelector(state => state.battlePass.currentSeason);
```

This means:
1. Keep PrototypeHub as a **reference** for UI patterns
2. Build new pages in `/pages/` directory with real Redux integration
3. Gradually populate API stubs with backend data
4. Use feature flags to toggle static ↔ live data

---

## 🚀 Quick Start for Phase 2

### If you choose **Quest Progression** next:
```bash
# Start with the Redux slice
touch src/store/questSlice.ts

# Create the discovery page
touch src/pages/QuestBoard.tsx

# Add the modal component
touch src/components/QuestDetailModal.tsx

# Wire it into App.tsx routing
```

### If you choose **Battle Pass** next:
```bash
touch src/store/battlePassSlice.ts
touch src/pages/SeasonPass.tsx
touch src/components/TierLadder.tsx
```

### If you choose **Voice Pods** next:
```bash
# Install Agora first
npm install agora-rtc-sdk-ng

touch src/store/podSlice.ts
touch src/pages/VoiceLounge.tsx
touch src/components/PodCard.tsx
touch src/hooks/useVoiceConnection.ts
```

---

## 📞 My Recommendation

### 🎯 **Go with Quest Progression First**

**Why?**
1. **Simplest to implement** - Just CRUD + progress tracking
2. **Highest engagement impact** - Players need goals to chase
3. **Foundation for everything else** - Battle pass, events, sidekick all feed off quest XP
4. **Quickest to test** - Can validate UX with stakeholders in 3-4 days
5. **De-risks voice features** - Don't need Agora setup yet

**First Sprint Scope:**
- [ ] `questSlice.ts` with types and reducers
- [ ] `/pages/QuestBoard.tsx` with search/filter/accept flow
- [ ] `QuestDetailModal.tsx` with checkpoint checklist
- [ ] Notification toasts for milestones
- [ ] Wire backend to `/api/quests` and `/api/user/quests`

**Success Criteria:**
- User can browse 20+ quests (from backend or seeded data)
- Accept a quest → appears in "Active Quests"
- Mark checkpoints as done → progress bar updates
- Complete quest → celebrate with animation + XP display
- Abandon quest → confirmation dialog

Would you like me to start scaffolding **Quest Progression** with Redux types, mock API, and the board UI? I can have the skeleton ready for you to review in 20 minutes.

---

## Alternative: Start with Voice Pods?

If you want to validate the **differentiator** (voice/video community) instead of engagement mechanics, we can start there. Trade-off:
- ✅ Faster differentiation proof-of-concept
- ❌ More infrastructure setup (Agora, WebSocket)
- ❌ Harder to test without backend ready
- ❌ AI/monetization dependent on this

**Best case**: Quests → Battle Pass (1 week) → Voice (week 2)

---

Let me know which path excites you most! 🚀
