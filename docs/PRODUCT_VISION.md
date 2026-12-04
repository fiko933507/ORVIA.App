# ORVIA Product Vision

## 1. The problem

People discover products, places, media, activities, learning opportunities, and practical solutions across disconnected services. Search results are often generic, overloaded, or detached from the person's real constraints.

ORVIA aims to reduce that friction by understanding the request and relevant personal context, then presenting a small set of useful choices with clear reasons and trustworthy supporting information.

## 2. Product promise

**ORVIA helps people discover what fits their life—and understand what to do next.**

ORVIA is broader than a chatbot and more useful than an unfiltered recommendation feed. It combines:
1. a personal context layer controlled by the user;
2. domain-specific knowledge and retrieval;
3. live data when the task requires it;
4. ranking and explanation;
5. practical next actions.

## 3. Who it serves

The product is intended for a global audience. It should support different languages, cultures, currencies, units, time zones, accessibility needs, and local data coverage.

The experience must not assume that every user has the same budget, household, schedule, location access, or lifestyle.

## 4. Personalization model

Potential profile dimensions include:
- interests and topics the user follows;
- preferences and disliked options;
- goals and current projects;
- budget ranges and practical constraints;
- available time and preferred pace;
- household and living-context details when relevant;
- accessibility preferences;
- location, only when the user chooses to share it;
- optional current mood, only when relevant and explicitly provided.

Ask for information progressively, at the point it improves an answer. Explain why a detail is requested. Let users inspect, edit, reset, or opt out of personalization.

Do not infer sensitive traits or treat uncertain predictions as facts.

## 5. Recommendation quality

A recommendation should provide, where applicable:
- what the option is;
- why it may fit the request and stated preferences;
- important trade-offs or drawbacks;
- useful alternatives;
- source and freshness context for factual details;
- a next action, such as comparing, saving, opening a provider page, or planning.

Never fabricate prices, stock, opening hours, booking availability, ratings, streaming availability, or other time-sensitive facts. If a reliable source is unavailable, say so.

## 6. Initial discovery domains

The MVP should be deliberately focused:
- **Books:** title, author, edition/identifiers where available, synopsis, genre, similar books, and verified purchase options.
- **Films and series:** title, synopsis, genre, release details, and region-specific streaming information only when verified.
- **Technology products:** comparable specifications, clear pros/cons, current prices and merchants only when sourced.
- **Local discovery:** nearby places and services only with appropriate location permission or a user-specified area; hours and availability must be source-backed.

The underlying domain model should be extensible to food, hobbies, travel, education, home, events, pets, lifestyle, and other areas. These are not all MVP commitments.

## 7. Experience principles

- One clear starting point: a natural-language request field.
- A home feed that balances the assistant with a few relevant discoveries.
- Calm hierarchy and generous spacing.
- Explainable personalization rather than mysterious ranking.
- Easy correction: users can say why a recommendation is unsuitable.
- Consistent light and dark themes.
- Accessible contrast, scalable text, and touch targets.
- No deceptive urgency or manipulative engagement patterns.

## 8. Safety and boundaries

ORVIA is a discovery and practical-assistance product, not a substitute for qualified medical, legal, or financial professionals. High-impact topics require careful boundaries, clear uncertainty, and appropriate escalation to authoritative sources.

## 9. MVP success criteria

The MVP is ready for a controlled test when a user can:
1. complete onboarding without being forced to share optional sensitive context;
2. edit their profile and personalization settings;
3. submit a natural-language discovery request;
4. receive relevant, explainable results from real, traceable data sources;
5. compare or save an option and provide feedback;
6. understand when data is unavailable, stale, or uncertain.
