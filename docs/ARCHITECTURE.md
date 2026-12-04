# ORVIA System Architecture

## 1. Architectural goals

- Keep the mobile client independent from AI and data-provider choices.
- Separate user identity, personal context, discovery domains, ranking, and integrations.
- Make every externally sourced fact traceable to a provider and retrieval time.
- Support localization and regional data differences from the beginning.
- Keep personal data collection minimal and consent-driven.
- Make the first release small while preserving clear extension points.

## 2. Proposed system shape

```text
┌──────────────────────────────────────────────┐
│              ORVIA Mobile App                │
│       React Native · Expo · TypeScript       │
│                                              │
│  Home / Discover / Nearby / Assistant / Me   │
└──────────────────────┬───────────────────────┘
                       │ HTTPS · versioned API
┌──────────────────────▼───────────────────────┐
│                 ORVIA API                    │
│                                              │
│  Auth & Profile       Request Orchestrator   │
│  Consent & Privacy    Recommendation Engine  │
│  Domain Services      Feedback & Saved Items │
│  Provider Adapters    Source / Freshness     │
└──────────────┬───────────────────┬───────────┘
               │                   │
┌──────────────▼─────────┐  ┌──────▼───────────┐
│ PostgreSQL             │  │ External Sources │
│ profiles, preferences, │  │ books, media,     │
│ saved items, feedback, │  │ products, places, │
│ source metadata        │  │ AI model APIs     │
└────────────────────────┘  └──────────────────┘
```

This is a logical view, not a commitment to a specific hosting or database vendor.

## 3. Mobile application

The mobile app owns:
- navigation and screen composition;
- design tokens and theme selection;
- onboarding and permission prompts;
- local UI state and safe caching;
- API communication and user-facing error states;
- accessibility and localization presentation.

It must not contain provider secrets or make privileged third-party API calls directly.

### Initial navigation

1. **For You** — personalized home and assistant entry point.
2. **Discover** — explore supported discovery domains.
3. **Nearby** — local discovery, activated only when the user supplies an area or grants location access.
4. **Assistant** — natural-language requests and conversation history.
5. **Profile** — preferences, privacy, saved items, and settings.

Navigation labels can be localized. The selected visual concept is Future Intelligence, with automatic light/dark mode and a balanced home screen.

## 4. Backend modules

Keep module boundaries explicit:
- **Identity:** authentication and account lifecycle.
- **Profile:** user-editable profile and preference records.
- **Consent:** permission state, purpose, and retention policy.
- **Discovery:** request parsing and domain routing.
- **Catalog domains:** books, media, products, and places.
- **Providers:** external API adapters and normalization.
- **Recommendation:** candidate retrieval, filtering, ranking, and explanations.
- **Assistant:** orchestration across retrieval and model providers.
- **Feedback:** saves, dismissals, ratings, and preference corrections.
- **Observability:** structured logs, metrics, and audit events without unnecessary personal data.

## 5. Recommendation request lifecycle

1. Validate the request and authenticated user context.
2. Determine the domain and required data.
3. Retrieve only relevant profile fields and only when permitted.
4. Fetch candidates from trusted domain providers.
5. Normalize records into internal domain schemas.
6. Apply hard constraints before preference ranking.
7. Use an AI model for interpretation or explanation where appropriate, not as the source of live facts.
8. Attach source identifiers, retrieval timestamps, and freshness metadata.
9. Return a compact, explainable result with uncertainty and next actions.
10. Record feedback according to consent and retention rules.

## 6. Data and trust model

External records should carry:
- provider identifier;
- provider record identifier;
- canonical URL when available;
- retrieval timestamp;
- region/language coverage;
- field-level confidence or verification state where appropriate;
- expiration/freshness policy for volatile fields.

Do not overwrite provider facts with model-generated guesses. Keep user preferences distinct from inferred preferences. Users must be able to correct or remove profile information.

## 7. Privacy and security

- Request permissions only when a feature needs them.
- Nearby discovery must also work with a manually entered area.
- Mood is optional and should not be required for recommendations.
- Minimize collection and retention of sensitive context.
- Encrypt data in transit and at rest using platform capabilities.
- Enforce authorization server-side for every user-owned record.
- Keep secrets in server-side environment configuration.
- Provide account export and deletion workflows before public launch.
- Avoid logging raw conversations or sensitive profile fields by default.

## 8. Internationalization

Use stable internal identifiers rather than translated strings as database keys. Store locale, country/region, currency, units, and time zone explicitly where relevant. Treat provider coverage as regional and never imply global availability when a source is country-limited.

## 9. Decisions intentionally left open

The following require a separate evaluation before implementation:
- PostgreSQL hosting/provider;
- authentication provider;
- AI model vendors and fallback strategy;
- books, media, product, and place data providers;
- analytics and crash reporting;
- deployment and secret-management platform.

Choose providers based on coverage, licensing, privacy, cost, rate limits, and reliability—not convenience alone.
