# ORVIA Delivery Roadmap

## Stage 0 — Product and repository foundation
- [x] Confirm product name and initial global direction.
- [x] Confirm Future Intelligence visual direction.
- [x] Confirm automatic light/dark theme, bottom navigation, and balanced home screen.
- [x] Document product vision, architecture, and staged scope.
- [ ] Add executable mobile and backend scaffolds.
- [ ] Add contribution conventions and baseline checks.

**Exit criteria:** a clear, reviewable repository structure with no accidental vendor lock-in.

## Stage 1 — Design system and app shell
- [ ] Define color, typography, spacing, radius, elevation, and motion tokens.
- [ ] Implement light and dark themes with system preference detection and manual override.
- [ ] Implement navigation shell and accessible reusable components.
- [ ] Build onboarding, For You, Discover, Nearby, Assistant, and Profile screen foundations.
- [ ] Verify layouts on common Android screen sizes.

**Exit criteria:** a coherent, navigable app shell with real interactions and no misleading placeholder functionality.

## Stage 2 — Identity and personalization
- [ ] Select authentication and database providers after evaluation.
- [ ] Define profile and preference schemas.
- [ ] Add progressive onboarding and editable preferences.
- [ ] Add consent and privacy settings.
- [ ] Add data export/deletion design.

**Exit criteria:** users can understand and control the data used to personalize results.

## Stage 3 — First real discovery domains
- [ ] Books provider adapter and normalized schema.
- [ ] Film/series provider adapter and regional metadata.
- [ ] Technology product comparison adapter.
- [ ] Local discovery adapter with permission/manual-area paths.
- [ ] Source attribution and freshness rules.

**Exit criteria:** supported domains return traceable real data and handle missing or stale data honestly.

## Stage 4 — Assistant and recommendation engine
- [ ] Provider-independent model interface.
- [ ] Retrieval and domain routing.
- [ ] Hard-constraint filtering and preference ranking.
- [ ] Explainable recommendations and alternatives.
- [ ] Feedback loop and saved items.
- [ ] Safety boundaries and adversarial tests.

**Exit criteria:** natural-language requests produce relevant, grounded, explainable results.

## Stage 5 — Quality and controlled release
- [ ] Unit, integration, and end-to-end tests.
- [ ] Accessibility and localization review.
- [ ] Privacy/security review.
- [ ] Performance, crash, and offline/error-state checks.
- [ ] Android release build and internal testing.
- [ ] Feedback-driven iteration.

**Exit criteria:** a stable Android beta with documented limitations and a measurable quality baseline.

## Delivery rule

Do not mark a task complete because a screen exists. Mark it complete only when its behavior, error states, data provenance, and relevant tests have been checked.
