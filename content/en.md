---
title: You use it. Improve it.
name: Innersource at Diametral
lede: Diametral has adopted an open source approach and culture to work better together on its internal projects and tools. Code is shared, and ideas come from anywhere.
version: 0.5
date: 2026-12-23
status: A working draft that evolves with your contributions.
---

# Why and how {#approach}

## Why we do it {#why}

In a group like ours, several teams often have the same need at the same time. If every project stays closed, each team solves it alone. If it is open, one good idea serves everyone.

```diagram
alt: On the left, three teams each build the same tool. On the right, they share a single one.
alone: Each in its own corner
together: Open
team: Team
same: The same tool
shared: One tool, shared
alone_note: The same work, three times.
together_note: One good idea serves everyone.
```

### Change what bothers you

A wrong calculation, a confusing screen, one step too many. You no longer have to wait for someone to get to it: you can propose the fix.

### Start from what exists

Before writing a line, we look at what colleagues have already done. We start from their work, and give ours back.

### Get better together

Reading other people's code and having yours reviewed is one of the best ways to learn. Here, you do it with people from other jobs, other cities and other countries.

### A project outlives its authors

People change assignment, team, country. When several people know a project, it carries on without them.

## Innersource in plain words {#what}

It is open source practice, applied inside a company. The code stays with the group. What changes is who can work on it.

```diagram
alt: Closed project: one team sees, proposes and approves. Innersource: the whole group sees and proposes, the team approves. Open source: everyone sees and proposes, the team approves.
closed: Closed project
inner: Innersource
open: Open source
see: See
propose: Propose
approve: Approve
team: team
group: group
world: world
```

[What is innersource?](https://about.gitlab.com/topics/version-control/what-is-innersource/), by GitLab. [InnerSource Commons](https://innersourcecommons.org/), the community.

## How to contribute {#how}

You do not need to know how to code: an idea or a sentence to rewrite is already a contribution. Say so in the project's "Bugs & feature ideas" channel, or open a PR straight away. For a big feature, ask the core team first: it will save you work for nothing.

```diagram
alt: You spot a bug or an idea, and propose a PR straight away. When in doubt, you first ask the core team at its weekly meeting. The core team approves the PR, or hands it back to be reworked. Once approved, it serves the whole group.
you: You
core: Core team
core_note: sets the direction
all: Whole group
spot: Spot it
spot_note: a bug, an idea
ask: In doubt?
ask_note: ask at the meeting
propose: Propose
propose_note: a PR, even a draft
review: Approval
review_note: PR review
rework: to rework
live: In use
live_note: for everyone
```

## Where to start {#start}

- **Dispatch** and **Passport**, the first two projects to open up.
- **[The design system](https://github.com/DiametralGroup/design-system)**, already open source. This page uses it.
- **[This page](https://github.com/DiametralGroup/open)**. Does a sentence bother you? There is your first contribution.

# The policy {#policy}

## One tool to steer, one team per project {#project}

We use Dispatch to steer all the topics and actions we want to carry out.

Each project has its own Teams team, with 5 channels. Dispatch and Passport lead the way. The Core team channel (PO, tech lead, CTO…) has restricted access.

```diagram
alt: Dispatch steers all topics. Each project has a Teams team and five channels: General, Devs, CI/CD, Bugs and ideas, and Core team with restricted access.
steer: steers all our topics
itself: Dispatch itself
yours: Your project
channels: In each project, one Teams team and 5 channels
general: General
general_note: all announcements
devs_note: between developers
ci_note: the project's own
bugs: Bugs & ideas
bugs_note: reported bugs, ideas
core_note: restricted access
```

## The rules {#rules}

### Everyone can contribute

Anyone can contribute to the repo and propose PRs. Anyone is free to draft a new feature or report a bug. No need to wait for a green light.

### A PR is never lost

If it does not fit, you rework it, or it is turned down. Either way it stays visible: the next person with the same idea will find it, and can back it with a thumbs up.

### The core team sets the direction

It sets the objectives, the targets and the roadmap. It approves PRs or turns them down.

### The core team chooses its members

It welcomes committed people who want to spend time on the project, and people appointed by the group.

### A core team meeting every week

It decides whether to go ahead with a topic, and gives the green light to the person who wants to take it. The aim is to avoid building a feature that already exists or that someone else is building. For a big feature, go through it before you code: a PR the project does not need can be turned down.

### Faster on bugs

We reserve the right to move faster when it is a bug.

## From idea to use {#flow}

### One topic, one name

When you take a topic, your name is on it. With no news for 10 working days, it is free again.

### An answer within a week

A bug, an idea or a PR gets a first answer within 5 working days. A refusal comes with a reason.

### Show it early

Open your PR as a draft as soon as the idea holds. Tests pass before the merge.

### Never alone

Nobody approves their own PR, core team included. Even in an emergency, someone reviews.

### What is decided is written down

The decisions of the meeting can be read afterwards, even by people who were not there.

### The author stays reachable

You fix the defects of your change for 30 days after it goes to production. After that, the core team takes over.

### Merging is not releasing

Going to production stays with the people responsible for the service.

### Your name in the release notes

Release notes name the people who contributed.

## What we protect {#protect}

- **Clients.** Not their code, not their data, not their name in a shared project.
- **Secrets.** A secret published by mistake is replaced at once. Deleting it is not enough.
- **Vulnerabilities.** They are reported to the core team in private, never in an open channel.
- **Quality, with AI too.** You have read, tested and understood what your assistant wrote. An agent does not replace a person's review.
- **The line with the outside.** Innersource means open to the group. Publishing a project as open source is a separate decision.

## A project ready to welcome {#ready}

An internal project is open by default. If it has to stay closed, the reason is written down.

- A README that says what it is for and how to run it.
- A guide to contributing.
- At least two people who can approve a PR, and their names.
- A few easy topics to start with.

## Each team adapts {#adapt}

This is a common base. Each team can then adapt the way it works.
