# Contributing to OpenAccess

Thank you for helping make useful software easier to discover.

## Resource entries

Open `src/catalog.mjs` and follow the existing record format. Include:

- A unique lowercase ID, name, category and supported platforms.
- A concise, original description and a few task keywords.
- Familiar software names for similar tasks, if meaningful.
- An official HTTPS project website and official licence or evidence page.
- A specific limitation or optional cost; distinguish downloaded open-source software from separate paid services.
- The date you checked the evidence, using YYYY-MM-DD.

The site can generate downloadable JSON proposals as a starting point. Proposals are not submitted automatically. Review the evidence and convert the proposal into a catalogue record before opening a pull request.

Focus on independently maintained, freely available open-source software appropriate for a general learning audience. Avoid age-restricted products, referral links, unofficial downloads, unverifiable advertising claims, misleading free trials, and personal information.

## Improving code

1. Fork the repository or create a branch.
2. Keep changes focused and follow the existing style.
3. Run `npm run check`.
4. Test interface changes at desktop and mobile widths.
5. Explain what you changed, what you verified, and any remaining limitations in the pull request.

See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Report listing errors through a GitHub issue; never post credentials or sensitive personal information.
