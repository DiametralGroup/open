---
title: You use it. Improve it.
name: Innersource at Diametral
lede: Diametral has adopted an open source approach and culture to work better together on its internal projects and tools. Code is shared, and ideas come from anywhere.
version: 0.4
date: 2026-12-23
status: A working draft that evolves with your contributions.
---

# Why and how {#approach}

## Why we do it {#why}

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
### Start from what exists
### Get better together
### A project outlives its authors

## Innersource in plain words {#what}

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

```diagram
alt: You spot a bug or an idea. The core team gives the green light at its weekly meeting. You propose a PR. The core team approves it. The whole group benefits. For a bug, it can go faster.
you: You
core: Core team
core_note: sets the direction
all: Whole group
spot: Spot it
spot_note: a bug, an idea
go: Green light
go_note: weekly meeting
propose: Propose
propose_note: a PR, even a draft
review: Approval
review_note: PR review
live: In use
live_note: for everyone
fast: a bug? faster
```

# The policy {#policy}

## One tool to steer, one team per project {#project}

```diagram
alt: Dispatch steers all topics. Each project has a Teams team and five channels: General, Devs, CI/CD, Bugs and ideas, and Core team with restricted access.
steer: steers all our topics
itself: Dispatch itself
yours: Your project
channels: In each project, one Teams team and 5 channels
general: General
general_note: announcements
devs_note: discussions
ci_note: builds
bugs: Bugs & ideas
bugs_note: reports
core_note: restricted access
```

# Read the full policy {#full}

## Dispatch at the centre {#dispatch}

We use Dispatch to steer all the topics and actions we want to carry out.

## One Teams team per project {#teams}

Each project has its own Teams team, with 5 channels. Dispatch and Passport lead the way.

| Channel | What for |
|---|---|
| General | All announcements |
| Devs | Discussions between developers |
| CI/CD | The project's CI/CD |
| Core team | PO, tech lead, CTO… Restricted access |
| Bugs & feature ideas | Reported bugs and feature ideas |

## The rules {#rules}

### Everyone can contribute

Anyone can contribute to the repo and propose PRs. Anyone is free to draft a new feature or report a bug.

### The core team sets the direction

It brings together the people who want to get more involved. It sets the objectives, the targets and the roadmap. It approves PRs or turns them down.

### A core team meeting every week

It decides whether to go ahead with a topic, and gives the green light to the person who wants to take it. The aim is to avoid building a feature that already exists or that someone else is building.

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
