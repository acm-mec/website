export const posts = [
  {
    id: "getting-started-with-git",
    title: "Getting Started with Git: A Beginner's Guide",
    author: "ACM MEC Editorial",
    date: "2026-08-20",
    status: "published",
    excerpt: "The five Git commands you'll actually use in your first month.",
    content:
      "## Why Git\n\nMost of what trips people up with Git isn't the tool — it's the mental model. Git doesn't track changes the way you might expect; it tracks snapshots.\n\n## The five commands\n\n1. `git status` — See what's changed and what's staged.\n2. `git add <file>` — Stage a change for the next commit.\n3. `git commit -m \"message\"` — Save your staged snapshot with a message.\n4. `git push` — Upload your local commits to a remote.\n5. `git pull` — Fetch and merge remote changes into your branch.\n\n## A typical workflow\n\n```bash\ngit status\ngit add .\ngit commit -m \"Fix: resolve login redirect bug\"\ngit push origin main\n```\n\nStart small, commit often, and don't be afraid to break things — that's what branches are for.",
    tags: ["Git", "Beginner"],
    coverImage: "/src/assets/images/blog/git-guide.jpg",
    alt: "Terminal window showing a git log",
  },
  {
    id: "hackathon-recap-fall-2026",
    title: "Hackathon Recap: 24 Hours, 12 Teams, 1 Winner",
    author: "ACM MEC Editorial",
    date: "2026-10-05",
    status: "published",
    excerpt: "What twelve teams built in twenty-four hours, and what we'd change next time.",
    content:
      "## The turnout\n\nTwelve teams showed up — up from eight last semester. That's a 50% jump, and the energy in the room reflected it.\n\n## What won\n\nFirst place went to a team that built a real-time collaborative code editor in under 12 hours. Second place was a campus event-discovery app. Third went to a CLI tool that converts lecture slides into Markdown notes.\n\n## What we'd change next time\n\n- More power strips near the back rows.\n- A scheduled midnight snack break (non-negotiable).\n- Earlier judge briefing so scoring starts on time.\n\nHuge thanks to everyone who stayed until sunrise. See you at the next one.",
    tags: ["Hackathon", "Recap"],
    coverImage: "/src/assets/images/blog/hackathon-recap.jpg",
    alt: "Students presenting a project on stage",
  },
  {
    id: "open-source-first-contribution",
    title: "Your First Open-Source Contribution: A Step-by-Step Walkthrough",
    author: "ACM MEC Editorial",
    date: "2026-09-14",
    status: "published",
    excerpt: "From forking a repo to getting your first PR merged — without the jargon.",
    content:
      "## Step 1: Find a beginner-friendly repo\n\nLook for labels like `good first issue`, `beginner-friendly`, or `help wanted` on GitHub. Many projects maintain a curated list just for newcomers.\n\n## Step 2: Fork and clone\n\nFork the repo to your own account, then clone it locally:\n\n```bash\ngit clone https://github.com/YOUR_USERNAME/repo-name.git\ncd repo-name\n```\n\n## Step 3: Create a branch\n\nNever push directly to `main`.\n\n```bash\ngit checkout -b fix/typo-in-readme\n```\n\n## Step 4: Make your change and commit\n\nKeep it small and focused. Write a clear commit message.\n\n## Step 5: Open a pull request\n\nPush your branch and open a PR against the original repo. Be patient — maintainers are volunteers too.\n\nYour first PR doesn't have to be perfect. It just has to be open.",
    tags: ["Open Source", "Beginner"],
    coverImage: "/src/assets/images/blog/first-pr.jpg",
    alt: "GitHub pull request interface",
  },
];
