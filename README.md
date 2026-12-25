# BenchShift

[Try the rota](https://2776709994.github.io/benchshift-lab/)

## Inspiration

Four students share six checks on a week-long lab experiment. Someone has a class conflict. The group chat fills up with “I can take Friday,” but the real bottleneck is Wednesday morning. How can the group tell who to ask without collecting everyone's full calendar?

## What it does

BenchShift runs entirely in the browser. Enter nicknames, mark the checks people can cover and choose a workload limit. Lock the first rota, then mark a blue assignment busy. The new plan shows the handoffs. Export only the rota as CSV, copy it to chat or print the page. The app does not send availability to a server.

Choose **Try a shortage**. Every check has a volunteer, yet only Mina can take the first three. With a two-check limit that leaves a gap. The dashed plus marks one useful request. Tap it only after the person agrees. Now six checks fit. Undo restores the original bottleneck.

## How it works

A depth-first search considers each available student or a vacancy for each check. It ranks plans by fewest vacancies, then lowest sum of squared workloads, then fewest changes from the locked plan. Squaring discourages piling work onto one person. A branch with more vacancies than the current best can stop early.

The explanation is a separate calculation inspired by Hall's marriage theorem. For each of 63 nonempty subsets of checks, count all distinct volunteers available for at least one of those checks and multiply by the per-person limit. If three checks have at most two places, no rearrangement can cover all three. The app shows the smallest subset that explains the full shortfall. It tests proposed availability changes by solving again before recommending one. No one is silently assigned outside their stated availability.

## Verification

Run `node test.cjs` with Node.js. An independent dynamic program keeps the least disruption for each reachable workload vector. Across 2,000 seeded test cases it checks the optimizer's objective, availability, limits and shortage certificates. These are software tests. The tool has not been evaluated with a live class.

## Constraints and next steps

The prototype covers four students and six fixed, non-overlapping one-hour checks in campus time. It assumes equal qualifications and effort. Use distinct nicknames. The lock is a snapshot for comparison. It does not freeze individual duties. Reloading clears the session. Next steps are custom time labels, support for qualifications and a student pilot measuring how many messages it takes to resolve a cancellation.

## Team and tools

Solo entry by theSamael Lin, College/University division. Built during Cosmo Hacks with HTML, CSS and vanilla JavaScript. OpenAI Codex assisted with concept design, code, tests, writing and demo production. Python Playwright drove Chrome for the walkthrough and FFmpeg encoded the video. The app itself uses no AI service or third-party library.

## Local use

Open index.html with solver.js beside it. No installation or account is needed. The clipboard button works best on HTTPS. If clipboard access is unavailable the text is displayed for manual copying.
