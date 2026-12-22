---
title: Diametral group innersource policy
lede: The software we build for ourselves is open to the whole group. Anyone can read it, use it and improve it. For each project, a known team answers for what goes in.
version: 0.1
date: 2026-12-22
status: Proposal under discussion. This policy is not in force yet.
---

## In short {#en-bref}

1. You see a defect: propose the fix, no permission needed.
2. You want a new feature: open a ticket before you code. You get an answer within 5 working days.
3. A maintainer reviews and merges. Nobody approves their own change.
4. A decision that is not written in the ticket has not been made.
5. Nothing that comes from a client, no secrets, no personal data.

## What it covers {#perimetre}

**R1. An internal project is open by default.** This covers the code, documentation, templates and tools the group makes for its own use. Every employee can read the repository and propose a change.

**R2. An exception is written down.** A project stays closed if it holds personal data, a secret that still works, information useful to an attacker, or a confidential commercial project. The lead records the reason and a review date, six months away at most. Without a written reason, the project is open.

**R3. Nothing from a client goes in.** Not their code, their data, their documents, or their name in an example. This includes what we wrote for them. Only the client's written agreement lifts this rule.

**R4. Innersource does not mean open source.** An innersource project is visible inside the group, not outside. Publishing it is a separate decision, described in [R27](#r27).

## Who does what {#roles}

| Role | Who | What they can do |
|---|---|---|
| Contributor | Any employee of the group | Read, open a ticket, propose a change, review someone else's |
| Maintainer | A contributor the project recognises | Review, merge, triage tickets, help contributors |
| Product owner | One person per project, sometimes the lead | Set priorities and the roadmap |
| Lead | One named person | Make the final call, and answer for the project |

The lead, the product owner and the maintainers form the **core team**.

**R5. One lead and at least two maintainers.** The lead can be one of the two. Their names are in the repository, in `MAINTAINERS.md`. A project with a single maintainer says so and looks for a second: it cannot apply [R11](#r11) properly.

**R6. You join the core team through your contributions, not your title.** A maintainer proposes the person, usually after three accepted contributions. If no other maintainer objects within 5 working days, they are appointed.

**R7. Leaving is no drama.** A maintainer with no activity for three months hands back their rights. They get them back by asking.

## Proposing a change {#proposer}

**R8. The agreement you need depends on the size of the change.**

| Change | Before you code | Who decides |
|---|---|---|
| **Small**: bug, test, documentation, typo | Nothing. Open the pull request directly. | A maintainer, at review |
| **Medium**: new feature, changed behaviour | A ticket. With no answer within 5 working days, you can start. | A maintainer, in the ticket |
| **Large**: architecture, data schema, public interface, heavy new dependency, recurring cost | A one-page [RFC](https://github.com/DiametralGroup/open/blob/main/templates/RFC.md), open to comments for 10 working days | The lead, in writing |

Silence lets you start. It never lets you merge.

**R9. Say you are taking it.** Look for an existing ticket first, then assign it to yourself before you code. This is what prevents doing the same work twice. A ticket with no news for 10 working days is free again.

**R10. Show early.** Open a draft pull request as soon as the idea holds. A remark on twenty lines costs less than one on two thousand.

## Reviewing and merging {#fusionner}

**R11. A maintainer approves, and it is not the author.** This applies to maintainers and to the lead. Nobody pushes directly to the main branch.

**R12. Tests pass before the merge.** They run on the pull request, not afterwards. A change in behaviour comes with its test and its documentation.

**R13. A first answer within 5 working days.** This applies to tickets and to pull requests. After that, chase the lead. A project that misses this for a month says so in its README.

**R14. A refusal is explained.** It is written, it gives the reason and, where possible, another way. A project is allowed to say no.

**R15. An emergency goes faster, not without review.** An emergency stops production, loses data or opens a security hole. A maintainer reviews at once, and the ticket is written afterwards. An ordinary bug follows the small-change path.

**R16. The author stays reachable for 30 days.** They fix the defects of their change during the 30 days after it reaches production. After that, the core team owns it. If they leave for a client assignment in the meantime, they say so and the core team takes over.

**R17. Merging is not deploying.** Deployment stays with the people responsible for the service. A contribution branch never has access to deployment secrets.

## Deciding and talking {#decider}

**R18. One tracker per project.** It holds the tickets, the decisions and the roadmap. By default it is the group's project management tool. The README gives the link.

**R19. Discuss in chat, decide in the ticket.** What was said in a meeting or a private message is copied there in two lines. Someone who was away must be able to understand the decision.

**R20. The meeting unblocks, it does not authorise.** The core team meets every week if topics are waiting, for 30 minutes at most. Nobody waits for that meeting to start. Its agenda and decisions are readable by everyone.

**R21. One open channel per project to begin with.** Add another when the first becomes unreadable. A channel reserved for the core team is only for matters about people, contracts or a security hole.

## Time and recognition {#temps}

**R22. Contributing is work.** It happens during working time, never on time billed to a client. A small fix needs nothing. Beyond one day a month, the time is agreed with your manager and recorded like any other activity.

**R23. The work is visible.** Release notes name the contributors. The maintainer role and contributions count in the annual review.

## Security and AI tools {#securite}

**R24. Report a security hole in private.** Write to the lead, never in a ticket or an open channel. A secret published by mistake is replaced at once: erasing it from the history is not enough.

**R25. The human answers for what the agent writes.** Code produced with AI is welcome and declared in the pull request. The person who proposes it has read it, tested it and can explain it. An agent does not count as a reviewer under [R11](#r11). A maintainer can refuse a batch too large to review.

## Ownership and licence {#licence}

**R26. Every repository says who owns it and what you can do with it.**

- A `LICENSE` file is mandatory. Until a group-wide licence is published, it reads "Internal use within the Diametral group. All rights reserved."
- Someone who is not an employee of the group contributes only if their contract assigns their rights in writing.
- A dependency under MIT, BSD or Apache-2.0 needs nothing. For GPL, AGPL or a non-free licence, ask the lead first.

**R27. Publishing as open source is a separate decision.** It cannot be undone. It needs written agreement from the technical leadership and four checks:

1. The full history, the tickets and the pull requests hold no secret, no client, no personal data and no detail of our organisation.
2. The group owns the rights to all the content, fonts and images included.
3. The licence is chosen. The default is Apache-2.0.
4. Two maintainers commit for a year, and `SECURITY.md` says how to report a security hole.

## Life of a project {#vie}

**R28. The minimum to call yourself innersource.** A project that does not tick every box is open to read, but does not invite contributions yet.

- `README.md`: what it is for, who it is for, how to run it on your machine.
- `CONTRIBUTING.md`: how to propose a change. A [template](https://github.com/DiametralGroup/open/tree/main/templates) exists.
- `MAINTAINERS.md`, `LICENSE` and `SECURITY.md`.
- A protected main branch and tests on every pull request.
- Three tickets a newcomer can take.

**R29. A project is allowed to end.** Without a maintainer, it looks for someone to take over for one month. If nobody does, it is archived read-only, with a note that says what to use instead.

**R30. We measure projects, not people.** Four figures per quarter, public within the group:

- the share of merged changes that come from outside the core team;
- the median time to a first answer;
- the number of projects with at least two maintainers;
- the number of people who contributed to a project that is not theirs.

No individual ranking.

## This policy {#politique}

**R31. It follows its own rules.** Every change goes through a pull request on [this repository](https://github.com/DiametralGroup/open), open to comments for 10 working days. A project can adapt how it works in its `CONTRIBUTING.md`. It cannot relax R3, R11, R17, R22, R24, R26 and R27.

**R32. A disagreement goes up one step at a time.** First in the ticket, then to the lead, then to the leads of the innersource projects together. The technical leadership decides last.

**R33. We start small.** Two pilot projects apply it for three months. Their four figures decide what comes next: extend, correct or stop. The policy is then reviewed every six months.

## Where these rules come from {#sources}

We did not invent everything. These pages helped us:

- InnerSource Commons: [30 day warranty](https://patterns.innersourcecommons.org/p/30-day-warranty), [core team](https://patterns.innersourcecommons.org/p/core-team), [RFCs](https://patterns.innersourcecommons.org/p/transparent-cross-team-decision-making-using-rfcs), [communication tooling](https://patterns.innersourcecommons.org/p/communication-tooling), [innersource licence](https://patterns.innersourcecommons.org/p/innersource-license), [start as an experiment](https://patterns.innersourcecommons.org/p/start-as-experiment).
- [Trimble](https://devguide.trimble.com/innersource/introduction/): protected branch and mandatory review.
- [Zalando](https://github.com/zalando/zalando-howto-open-source): two named maintainers, the right to refuse.
- [Bosch](https://opensource.bosch.com/manifesto/) and [Siemens](https://opensource.siemens.com/manifesto/): look at what exists before writing something new.
