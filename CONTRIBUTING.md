# Contributing to OpenAccess

Thank you for helping make useful software easier to discover.

## Resource entries

Open `catalog.json` and follow the existing record format. Include:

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

## Review checklist

- Check the project and source links, exact edition and platform evidence. Reject duplicates by URL, ID and name.
- Leave unconfirmed offline or licence fields null. Use an empty alternatives array if no close match exists.
- Check external links manually and refresh dates individually. Revisit entries after 90 days. Report broken links through the listing page.
- Regenerate the CSV with `python3 export.py` and run the checks before merging.

## Version 3 review

Include licenseSource and download as HTTPS links. Use officialDownload only for a publisher page. Add windowsSource and macSource for package evidence when available. Use an empty string for unknown optional URLs and an empty linuxCPU list when no Flatpak architecture is known. Leave minRAM null unless requirements and hardwareNote document the workload and source. Update the RAM coverage count in index.html. Regenerate catalog.csv, bump the cache version in sw.js and run the checks described in README.md.
