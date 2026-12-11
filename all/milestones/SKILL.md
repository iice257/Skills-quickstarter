---
name: milestones
description: Catch the moments worth keeping while building (a new interaction idea, an insight that cracked a problem, a feat, a first) and turn them into a dated milestone on that project's portfolio page, after the user has reviewed the wording. Also brings the changelog up to date across every project. Use automatically, without being asked, when the user invents something, reasons their way past a wall, or ships something notable; also on /milestones, "note this for my portfolio", "add a milestone" or "update my changelogs".
argument-hint: "[the moment | review | sync]"
---

# milestones

Good ideas happen mid-conversation and are gone by the next one. Note them as they happen, let the user approve the words, then publish them where the project lives.

## What counts

Note it when at least one is true:

- **An idea with no obvious precedent in the project**: a new interaction, mechanic or way of looking at the problem.
- **A wall came down**: the user reasoned from a constraint to a solution nobody had proposed.
- **A feat**: a hard number, a first, a launch, something that used to be impossible here.
- **A change of direction that turned out to be the point.**

Routine features, fixes, refactors, polish and work the agent thought of by itself are not milestones; the changelog has those. One real milestone a week beats ten thin ones. When unsure, note it as "maybe" and let the user decide.

## 1. Note it, right away

Finish what you were asked to do first; never stop the work for this. Then add an entry to the inbox, `~/.claude/milestones/inbox.md` (create it if it is missing; in a cloud session, where it does not last, put the draft in the closing message):

```markdown
## <Title, five words or fewer>
- project: <portfolio slug, or repo name>
- date: <YYYY-MM-DD, the day it happened>
- status: draft | maybe | approved | published | dropped
- draft: <one or two sentences for the page>
- why: <the constraint or thought that led to it, in the user's own words where possible>
- proof: <PR, demo, video or commit, if there is one>
```

Check the inbox and the page first, and update an entry instead of adding it twice.

## 2. Write it well

- First person, the user's voice, plain words. Say what the constraint was and what they came up with. The thought is the story; the feature is the evidence.
- Only what happened. No "first ever", "revolutionary" or invented numbers; a claim needs proof in the entry.
- Nothing private: no client names, unreleased plans, credentials, or anything from a private repo that its owner has not made public.

Weak: "Added a flip button to posters."
Better: "Posters on a phone have no room for buttons, so I gave them a back. Flip one and every list it is on is there, ready to open or take off."

## 3. Hand it over for review

At the end of that turn, show the draft in the closing message: title, date, text. One question: publish, change or drop. Several drafts go together. Never publish unreviewed words on a public page; the user's yes is for the exact text shown.

## 4. Publish

In the portfolio repo, on a branch of its own:

1. Add it to that project's `milestones` in the data file, newest first: `{ date, title, text, href? }`.
2. The project page shows **Milestones** in its left column. If the page has no such section yet, build it once from the page's existing styles, hidden for projects without any.
3. Run the repo's checks, look at the page on a phone and a desktop, open the PR, merge it, and set the entry to `published`.

A project without a portfolio page keeps its entry in the inbox until it has one.

## 5. Changelogs

When publishing, or on `sync`, bring the changelog up to date for every tracked project too:

1. Run the portfolio's own changelog script (`npm run changelog:sync`). It only adds merged work, so it is safe to repeat.
2. Read what it added. Fix headlines that only a developer would understand, and drop anything private.
3. Ship it with the milestone, or on its own.

## Commands

- `/milestones <moment>`: note one now and show the draft.
- `/milestones review`: list every draft and maybe, and settle them.
- `/milestones sync`: step 5.
