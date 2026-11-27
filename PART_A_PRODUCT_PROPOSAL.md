# Coy SDE Intern Assignment — Part A: Product Strategy Proposal

## Context & App Walkthrough

After thoroughly analyzing **Coy** (`https://app.getcoy.com`) and reviewing its primary onboarding and viral loops:
1. **Phone OTP Login**: High-trust, low-friction phone authentication tied to real identities.
2. **Adding a Crush**: Adding a crush's phone number or contact discreetly without notifying them.
3. **Email Verification**: Institutional / college `.edu` email verification to establish a verified campus trust network.
4. **The Invite Link**: Viral loop encouraging users to share Coy with friends to see if someone likes them.
5. **The Extra-Slots Screen**: Monetization and slot gating (free slots limit crush nominations; additional slots can be acquired).

### Coy's Core Promise
> **Double-Blind Asymmetric Privacy**: A match happens *only* when both users mutually express interest. You never reveal who liked the user unless it is mutual.

---

## Two Proposed Core Features for Coy

---

### Feature 1: Zero-Knowledge Proximity Clues ("Campus Whisper Signals")

#### 1. Description & User Experience
In a strictly double-blind matching system, users experience high emotional latency: you add 2-3 crushes, and if none of them are on Coy yet or haven't added you, the app appears completely static. 

**Campus Whisper Signals** introduces aggregate, zero-knowledge feedback loops without ever compromising individual identities:
- If a user has been added as a secret crush by someone in their verified university or graduation year, Coy displays a discreet, tasteful badge on their home dashboard:
  > *"Someone from the Class of '25 has you on their secret crush list."*
  > *"You have 2 mutual admirers in your campus circle."*
- Crucially, Coy never specifies who it is, what department, or their contact info. The signal remains strictly aggregate and zero-knowledge.

#### 2. Why This Feature is Required
1. **Solves the Cold-Start Inactivity Dilemma**:
   The biggest drop-off in secret crush apps happens in the first 72 hours when no matches immediately materialize. When users receive an anonymous proximity whisper, their dopamine and curiosity spike: they realize the platform is active and someone nearby has a crush on them.
2. **Hyper-Charges Organic Viral Loops**:
   Instead of sending a cold, generic invite ("Join Coy with my link!"), users now have an authentic, playful motive to share: *"Guys, someone in our dorm or major put me on their Coy list, which one of you is on this app?!"* This creates genuine word-of-mouth campus density.
3. **Natural Conversion Funnel for the Extra-Slots Screen**:
   When users know they are on someone's crush list, the perceived utility of acquiring additional slots increases dramatically. They don't want to waste their 3 default slots if the admirer is someone they hadn't considered yet.

---

### Feature 2: Double-Blind Icebreakers & Smart Slot Recovery

#### 2. Description & User Experience
This feature tackles two critical friction points in Coy's current user journey: **Match Paralysis** and **Stale Slot Lock-in**.

1. **Interactive Blind Icebreakers**:
   When a mutual match occurs ("It's a match!"), rather than dropping both college students into an empty, intimidating blank text screen where neither person wants to make the first move, Coy presents a rapid, playful 2-question micro-game:
   - *Prompt*: "Pick your ideal Friday night campus spot: (A) Rooftop diner, (B) Underground indie show, (C) Late-night study lounge."
   - Both answers remain hidden until both users have selected their choices, after which both answers reveal simultaneously with a conversation hook.
2. **14-Day Inactive Slot Recovery**:
   If a nominated crush has not signed up or verified on Coy after 14 days, the user receives a gentle prompt to reclaim their slot:
   - Coy triggers an anonymous, expiring SMS to the crush: *"Someone at your college added you on Coy — their nomination expires in 48 hours."*
   - If unredeemed after 48 hours, the slot is restored to the user's available balance, allowing them to nominate an active student.

#### 2. Why This Feature is Required
1. **Eliminates the 60%+ First-Message Drop-off**:
   Consumer dating data consistently reveals that over half of matches expire without a single message due to fear of sounding awkward. A shared, double-blind micro-game removes the burden of composing an opening line.
2. **Protects Free-Tier Slot Liquidity**:
   Since free slots are finite, users who nominate people who have graduated, moved away, or are in committed relationships find their slots permanently "frozen". Slot recovery keeps the user's active roster fresh and engaging without forcing churn.

---

## Summary Table

| Metric | Campus Whisper Signals | Double-Blind Icebreakers & Slot Recovery |
| :--- | :--- | :--- |
| **Primary Goal** | Viral loop activation & FOMO curiosity | Match-to-conversation conversion & slot retention |
| **Privacy Guardrail** | Pure zero-knowledge aggregate signals | Simultaneous blind reveals; no identity leaks |
| **Business Impact** | Drives sign-ups & Extra-Slot purchases | Prevents churn and increases daily active engagement |
