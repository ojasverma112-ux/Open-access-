# Release review · 25 December 2026

15 unit tests passed. Browser checks passed in Chromium at 1440 and 360 pixels and WebKit at 390 pixels. Offline navigation and local word counting were tested in Chromium. Automated axe checks returned no violations on the Krita search, guides and utilities pages. Physical device testing, assistive technology testing and application installations remain outside these checks.

Of 978 unique catalogue URLs, 968 responded successfully after retries. No 404 or 410 was observed. HTTP success does not establish that the page contents are correct. These responses need a manual recheck. 403 indicates refused access and 503 indicates service unavailable.

503 https://app.vnote.fun/
503 https://furtherance.app
403 https://gramps-project.org/
403 https://picard.musicbrainz.org/
503 https://wiki.freepascal.org/LazPaint
403 https://www.blender.org/
403 https://www.blender.org/about/
403 https://www.blender.org/download/
503 https://www.gnucash.org
503 https://www.scribus.net/
