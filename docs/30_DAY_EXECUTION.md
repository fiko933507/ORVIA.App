# ORVIA — 30-Day Execution Plan

**Start:** 2026-12-21  
**Target review:** 2027-01-19  
**Platform:** Android first  
**Working rule:** ship a small, honest, testable product before expanding scope.

## 30-day outcome

Deliver an installable Android development build of ORVIA with:
- a polished, navigable mobile shell;
- automatic light/dark theme plus manual override;
- onboarding with editable, optional preferences;
- For You, Discover, Nearby, Assistant, and Profile foundations;
- one complete discovery flow backed by a real, traceable data source;
- clear loading, empty, error, and unavailable-data states;
- a repeatable Android build and a short test checklist.

A screen is not complete merely because it renders. Its interactions and failure states must work.

## Scope guardrails

### In scope
- React Native, Expo, and TypeScript mobile app.
- Premium Future Intelligence visual direction: deep navy, turquoise, violet, and white.
- Local-first development with no paid service required for the first UI milestone.
- A small initial discovery slice, selected after provider coverage and terms are checked.
- Privacy-first profile controls; location and mood remain optional.

### Out of scope for this 30-day cycle
- Public launch or Play Store publication.
- Full global coverage across every category.
- Custom blockchain or cryptocurrency work.
- Complex autonomous agents, subscriptions, or monetization.
- Claims that AI-generated facts are verified.

## Weekly milestones

### Days 1–3 — Repository and build foundation
- Confirm the existing repository structure and default branch.
- Add the Expo Android app scaffold and development scripts.
- Add TypeScript, linting/formatting conventions, and a concise setup guide.
- Verify the app starts on an Android device or emulator.

**Exit check:** clean install and successful Android development launch.

### Days 4–7 — Design system and navigation
- Define design tokens, typography, spacing, radii, and reusable components.
- Implement system-aware light/dark theme and manual override.
- Build bottom navigation and the five screen foundations.
- Check layout, contrast, and touch targets.

**Exit check:** navigable app shell with consistent themes.

### Days 8–12 — Onboarding and profile
- Build progressive onboarding.
- Add editable interests, preferences, and constraints.
- Make optional data clearly optional.
- Add privacy and personalization controls.

**Exit check:** preferences can be created, viewed, edited, and cleared locally.

### Days 13–18 — First real discovery flow
- Choose one initial domain and a suitable real data provider.
- Implement a typed provider adapter and normalized result model.
- Display source attribution and retrieval/freshness information.
- Handle empty, offline, rate-limit, and provider-error states.

**Exit check:** one end-to-end discovery request returns real, attributable data.

### Days 19–23 — Assistant and explainable recommendations
- Add a natural-language request interface.
- Route the request to the supported discovery flow.
- Explain why each result matches the stated preferences.
- Keep model-generated explanations separate from provider facts.
- Add save/dismiss feedback.

**Exit check:** a user can request, inspect, save, and reject a recommendation.

### Days 24–27 — Quality and hardening
- Add unit and component tests for critical behavior.
- Test navigation, theme persistence, profile editing, and discovery errors.
- Review accessibility, performance, and privacy.
- Fix release-blocking defects.

**Exit check:** critical flows pass the agreed test checklist.

### Days 28–30 — Android build and handoff
- Produce an installable Android build.
- Install and test it on a real device where possible.
- Document setup, known limitations, and next milestones.
- Record the next cycle based on test results, not new ideas.

**Exit check:** reproducible build and a tested MVP demonstration.

## Daily operating rhythm

1. Choose one deliverable for the day.
2. Work on it for at least 60 focused minutes when possible.
3. Run the relevant check or test.
4. Record what changed, what passed, and the next smallest step.
5. Put new ideas in a backlog; do not interrupt the current milestone.

## Definition of done

A task is done only when:
- its intended behavior works;
- loading, empty, and error states are considered;
- relevant tests or a manual verification are recorded;
- no secrets or unnecessary personal data are committed;
- the README or decision log is updated when setup or behavior changes.

## Risks and honest constraints

- Provider selection depends on current API access, licensing, regional coverage, and cost.
- An Android APK build may require local Android tooling or a supported build service.
- A 30-day target is a focused delivery plan, not a guarantee; scope should be reduced before quality is compromised.
