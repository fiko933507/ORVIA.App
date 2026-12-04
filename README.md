# ORVIA

**A Better Way to Discover.**

ORVIA is a personalized life-discovery assistant designed to understand what matters to each person and turn that understanding into useful, trustworthy, actionable recommendations.

It brings together AI reasoning, verified knowledge, and real-time information—while making personalization transparent and user-controlled.

## Product principles

- **Personal, not generic:** recommendations adapt to a person's interests, goals, habits, constraints, and feedback.
- **Grounded, not guessed:** factual claims, prices, opening hours, and availability must be supported by appropriate sources and freshness checks.
- **Actionable, not just conversational:** help people compare options and take the next step.
- **Global by design:** localization, currencies, units, time zones, and regional differences are first-class concerns.
- **Private by default:** collect only what is needed; location, mood, and other sensitive context remain optional and permission-based.
- **Honest about uncertainty:** explain limitations and distinguish verified facts from suggestions.

## Initial product scope

The first release will establish a high-quality Android experience with:

- onboarding and an editable personal profile;
- a personalized home/discovery feed;
- a natural-language assistant and search experience;
- a focused set of discovery domains (initially books, films, technology products, and local discovery);
- recommendation explanations, alternatives, and feedback;
- privacy, consent, and personalization controls.

The architecture will allow additional domains to be added without turning the first release into an overloaded, unfocused app.

## Experience direction

- Visual concept: **Future Intelligence**
- Brand palette: deep navy, turquoise, violet, and clean whites
- Theme: automatic light/dark, with a user override
- Navigation: mobile bottom navigation
- Home screen: balanced composition of assistant entry point and personalized recommendations

The interface should feel premium, calm, clear, and useful—not like a crowded grid of category tiles.

## Planned technology direction

- Android-first mobile app: React Native + Expo + TypeScript
- Backend: a separately deployable TypeScript API
- Data: PostgreSQL-backed domain model (provider decision remains open)
- AI: provider-independent model interface with retrieval and source grounding
- Integrations: domain-specific data providers behind adapters

Specific vendors and service plans will be selected only after requirements, cost, coverage, and reliability are evaluated.

## Repository map

- `docs/PRODUCT_VISION.md` — audience, promise, principles, and initial scope
- `docs/ARCHITECTURE.md` — system boundaries and technical decisions
- `docs/ROADMAP.md` — staged delivery plan

## Development status

This repository is at the foundation stage. Product direction and initial architecture are being documented before the executable app scaffold is added. No production integrations or user-data collection are implemented yet.

## Working agreement

Build in small, reviewable steps. Each stage should include clear acceptance criteria, tests where applicable, and a concise record of decisions. Do not add placeholder features that appear functional but are not connected to real data or behavior.
