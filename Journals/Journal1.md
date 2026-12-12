# Day 1 — Git Fundamentals and Version Control

**Date:** Thursday, 10 December 2026  
**Programme:** AI Software Engineering Journey  
**Topic:** Git from Zero and First Repository  
**Time spent:** Approximately 2 hours 45 minutes  
**Self-assessed understanding:** 4/5

---

## 1. Learning Objectives

Today's session focused on understanding Git, learning how version control works, and creating my first repository for the AI Software Engineering programme.

By the end of the session, I aimed to understand:

- What Git is and why developers use it.
- The difference between a working directory, staging area and commit history.
- How local repositories communicate with remote repositories.
- How to create commits and push changes to GitHub.
- How to inspect changes and track the state of a repository.
- Why meaningful commit messages and small commits matter.

## 2. Core Concepts Learned

### 2.1 What is Git?

Git is a distributed version control system that allows developers to track changes to their code over time.

It records the history of a project, allowing developers to understand what changed, when it changed and which changes introduced particular behaviour.

Git is particularly useful when:
- Working on projects independently or in teams.
- Experimenting with new features.
- Identifying and correcting bugs.
- Reverting unwanted changes.
- Maintaining a history of development decisions.

An important distinction is that Git is the version control system, while GitHub is an online platform that hosts Git repositories and provides collaboration tools.

### 2.2 Understanding the Three Main Areas of Git

Git uses three important areas when managing changes.

**1. Working Directory**

This is the project folder where I create, edit, delete and modify files.

For example, when I edit `sample.py`, the modification initially exists in my working directory.

**2. Staging Area**

The staging area is where I select the changes I want included in my next commit.

The command `git add` moves selected changes into the staging area.

This is useful because I can choose which changes to include rather than committing every modification at once.

**3. Repository / Commit History**

When I execute `git commit`, Git records the staged changes as a snapshot in the local repository's history.

Each commit has a unique identifier and a message describing the change.

The three areas work together:

Working Directory → Staging Area → Local Repository

### 2.3 Local Repository vs Remote Repository

A local repository is the copy of a project stored on my computer.

A remote repository is another copy hosted on a platform such as GitHub.

The remote allows me to back up my work, access it from other machines and collaborate with other developers.

`origin` is the conventional default name given to the primary remote repository.

It is an alias for the remote repository's URL, not the repository itself.

Three important commands:

- `git remote -v` — displays configured remote URLs.
- `git push` — sends local commits to a remote repository.
- `git pull` — retrieves remote changes and integrates them into the local branch.

### 2.4 Important Git Commands

| Command | Purpose |
|---|---|
| `git init` | Initialises a Git repository. |
| `git status` | Shows the current state of the working directory and staging area. |
| `git add filename` | Stages a particular file's changes. |
| `git add .` | Stages changes in the current directory and its subdirectories. |
| `git commit -m "message"` | Records staged changes in local history. |
| `git push` | Sends local commits to the remote repository. |
| `git pull` | Fetches and integrates remote changes. |
| `git log --oneline` | Displays a compact history of commits. |
| `git diff` | Displays changes that have not been staged. |
| `git diff --staged` | Displays changes that have been staged but not committed. |
| `git remote -v` | Displays configured remote repositories. |

### 2.5 Understanding `git status`, `git log` and `git diff`

These commands serve different purposes.

**`git status` — What is happening right now?**

It tells me:
- Which files have been modified.
- Which files are untracked.
- Which changes have been staged.
- Whether my local branch is ahead of or behind its remote counterpart.

**`git log --oneline` — What happened previously?**

It displays the repository's commit history in a compact format.

This helps me understand the sequence of changes made to a project.

**`git diff` — What exactly changed?**

It displays the differences between my working directory and the staging area.

For example, if I edit a file but haven't staged it, `git diff` shows the modifications.

**`git diff --staged` — What am I about to commit?**

It displays the differences between the staging area and the last commit.

This allows me to review staged changes before committing them.

These commands complement one another:
- `git status` tells me the state of my work.
- `git log` tells me the history of my work.
- `git diff` tells me the details of my changes.

## 3. Practical Implementation

During the practical session, I worked with my existing JavaScript and Python implementations of `mostUrgent`.

I used Git to initialise and manage the project, organise the files and record the development process.

I also created commits representing individual logical changes.

### Commit History

My repository currently contains five commits:

| Commit | Description |
|---|---|
| `8e16ec9` | Sample Python and JavaScript files created |
| `3a85da4` | Removed copy of array from sample.py |
| `b801c55` | Changed return variable name and fixed logic issue |
| `7dad9fc` | Removed unnecessary comments to reduce confusion |
| `9e8245d` | Updated README to include testing note |

This gave me practical experience with recording incremental changes instead of treating the entire development session as one change.

### Understanding Commit Messages

A commit message should communicate what changed and, where useful, why it changed.

For example:

Weak: `Fixed stuff`

Better: `Fix priority comparison in mostUrgent function`

Good commit messages make it easier for another developer to understand a project's history without having to inspect every file.

## 4. Why Small Commits Matter

One of the important lessons from today's session was the importance of making small, logical commits.

A large commit containing unrelated changes makes it harder to:
- Identify the source of a bug.
- Review code.
- Understand individual development decisions.
- Revert a particular change without affecting unrelated work.

Smaller commits provide a more understandable history and make debugging and collaboration easier.

## 5. Challenges and Areas for Improvement

Although I completed the initial Git workflow, my knowledge check exposed some gaps.

**Challenge 1: Understanding staging correctly**

Initially, I described `git add` as primarily adding files for tracking.

I learned that it also stages modifications and deletions to files already tracked by Git.

**Challenge 2: Distinguishing `git status` from `git log`**

I understood what `git status` did but did not clearly explain what `git log` provided.

The distinction is that status describes the current state of the repository, whereas log displays its recorded commit history.

**Challenge 3: Choosing the correct diff command**

I incorrectly answered that `git diff --staged` shows unstaged modifications.

The correct distinction is:

- `git diff`: Shows unstaged changes.
- `git diff --staged`: Shows staged changes.

This is something I need to reinforce through repetition.

## 6. What I Can Now Do

Following today's session, I have practised:

- Initialising a Git repository.
- Adding files to version control.
- Staging changes.
- Creating commits with descriptive messages.
- Inspecting commit history.
- Connecting a local repository to GitHub.
- Pushing local commits to a remote repository.

My practical implementation produced five commits, and my displayed Git history showed that `HEAD` and `origin/main` were aligned.

## 7. What I Still Need to Practise

I need to demonstrate that I can independently:

1. Explain the difference between the working directory, staging area and repository.
2. Distinguish between `git status`, `git log` and `git diff`.
3. Inspect staged and unstaged changes correctly.
4. Pull a change made directly through GitHub's website.
5. Explain every command used in the Git workflow without relying on notes.

I also need to document my AI-assisted commit message review and complete the outstanding repository documentation tasks.

## 8. Key Takeaways

Today's most important lesson is that Git is not simply a way to upload code to GitHub. It is a system for managing the development history of software.

The ability to make intentional changes, stage them, commit them and understand the resulting history is a fundamental software engineering skill.

I should develop the habit of checking my repository frequently, reviewing changes before committing and writing meaningful commit messages.

## 9. Personal Reflection

I spent approximately 2 hours and 45 minutes on the session, including the reading and practical implementation.

I rated my understanding at 4/5. However, my knowledge check showed that my practical familiarity is currently stronger than my ability to explain every concept precisely.

My next objective is to move from being able to follow a Git workflow to being able to execute and explain it independently.

**Overall assessment:** Good practical start. Conceptual understanding requires further reinforcement.

---

**Day 1 Status:** In Progress — outstanding evidence and knowledge-check revisions remain.

**Next session:** Week 1, Day 2 — continue building software engineering fundamentals and reinforce today's Git concepts.