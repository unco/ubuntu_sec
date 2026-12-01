# ubuntu_sec

Design prototype of proposed changes to three ubuntu.com security pages, aimed at
better transparency and faster notification of candidate fixes (fixes testing in
-proposed or the Ubuntu Pro Edge archive before a security notice is issued).
Not live security data.

Live: https://unco.github.io/ubuntu_sec/

| Page | Based on | Changes |
|---|---|---|
| `index.html` | ubuntu.com/security/CVE-2026-98432 | New Status section (candidate fixes, filters, install steps), shorter Description, Mitigation with expandable how-to. Filters can be set from the URL, e.g. `index.html?q=linux-fips&st=C#status`. |
| `notices.html` | ubuntu.com/security/notices | Candidate fixes tab, critical-CVE alert, candidate fixes RSS feed (`candidates.xml`). |
| `USN-9027-2.html` | ubuntu.com/security/notices/USN-9027-2 | "Fixes still in testing" for the same CVE on other releases, fix timeline, candidate date in the header. |

## Jig

A "Jig" tab on the right of every page opens prototype controls (same pattern as the telemetry onboarding demo). Settings are shared across the three pages and remembered in the browser. They can also be set from the URL.

| Control | Options | URL |
|---|---|---|
| Candidate fix colour | Amber (light amber background, amber clock), information blue (light blue, blue clock), green (green fixed icon) | `cand=amber\|blue\|green` |
| Show channels | Off by default. On adds a Channel column (Edge, Proposed, Security, Updates in order of delivery, or All when every channel matches) and a channel filter. Fixed uses the same icon in every channel. | `channels=1`, filter `ch=Security` |
| State | Mixed (the real data), highly vulnerable (early in the window), highly fixed (candidates released) | `state=mixed\|vulnerable\|fixed` |
| Time fixed | GMT (default, e.g. 13 Nov 2026, 14:32 GMT), relative (e.g. 3 weeks ago, GMT on hover), mixed (relative with GMT below), off. Adds a Time fixed column to the status table. Candidate rows show when the candidate reached -proposed or Edge. Times are illustrative; a few (e.g. linux on 26.10, linux-aws on 26.10) are set minutes or hours before page load so relative times show "27 mins ago" or "1 hr ago". | `time=gmt\|relative\|mixed\|off` |

Tracking, analytics, cookie banner and live chat are removed. Fonts are served
from `assets/fonts`.

## Rebuilding

The original pages are kept in `source/` (the browser-saved CVE page is kept local only; save ubuntu.com/security/CVE-2026-98432 as `source/CVE-2026-98432.html` to rebuild it). The proposed changes live in
`partials/`, `assets/css/` and `assets/js/`. To regenerate the HTML:

    python3 tools/build.py
