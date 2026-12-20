import type { IconSvgElement } from "@hugeicons/react"
import {
  BookOpen01Icon,
  Briefcase01Icon,
  Calendar03Icon,
  ChampionIcon,
  CheckmarkBadge01Icon,
  Coins01Icon,
  Compass01Icon,
  Folder01Icon,
  Mic01Icon,
  Route01Icon,
  Shield01Icon,
  SourceCodeIcon,
  Sword03Icon,
  Target02Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons"

/*
 * The features that are on the way. Each one has a "coming soon" page at /features/<slug>
 * (app/features/[slug]/page.tsx). What they will do comes from docs/product-blueprint.md.
 *
 * When one ships: give it a real page at the same address, remove it here, and update the
 * "What's live" board in components/landing-1/page.tsx and `pillars-data.ts`.
 */

export type Color = "lime" | "pink" | "orange" | "sky" | "violet" | "yellow"

export type Preview = {
  label: string
  title: string
  rows: { name: string; note: string; tag: string; color: Color }[]
  foot: string
}

export type UpcomingFeature = {
  slug: string
  name: string
  /** Second line of the page title, shown highlighted. */
  hook: string
  lead: string
  /** One line, for cards that link here. */
  short: string
  pillar: string
  /** "next" is under "Building now" on the board, "later" under "Later". */
  stage: "next" | "later"
  icon: IconSvgElement
  color: Color
  points: { title: string; body: string }[]
  /** Sample content for the picture in the hero. Always shown with a "Sample" tag. */
  preview: Preview
  related: string[]
}

export const upcoming: UpcomingFeature[] = [
  {
    slug: "career-explorer",
    name: "Career explorer",
    hook: "Find a job to aim for.",
    lead: "Look around careers by industry and function, see what each role is really like, and pick the one you want to work towards.",
    short: "Browse roles, compare them and pick your target.",
    pillar: "Discover",
    stage: "next",
    icon: Compass01Icon,
    color: "yellow",
    points: [
      { title: "See what a job involves", body: "The daily work, the skills it needs and how good you have to be at each one." },
      { title: "Compare roles side by side", body: "Stuck between two? See what they share and where they differ." },
      { title: "See where it leads", body: "Where people usually start in this career, and the steps that come after." },
      { title: "Save more than one goal", body: "Keep a plan A and a plan B, and switch whenever you change your mind." },
    ],
    preview: {
      label: "Career explorer",
      title: "Roles for you",
      rows: [
        { name: "Frontend developer", note: "Technology · builds what people see", tag: "Your target", color: "yellow" },
        { name: "UI/UX designer", note: "Design · plans how it looks and works", tag: "Compare", color: "sky" },
        { name: "Data analyst", note: "Data · finds answers in numbers", tag: "Saved", color: "lime" },
      ],
      foot: "Frontend developer and UI/UX designer share 3 skills.",
    },
    related: ["skill-gap", "roadmaps", "resource-library"],
  },
  {
    slug: "skill-gap",
    name: "Skill gap",
    hook: "Know what's missing.",
    lead: "Compare what you can do today with what your target job needs, and get a short list of what to work on first.",
    short: "What you have, what's weak and what's missing.",
    pillar: "Learn",
    stage: "next",
    icon: Target02Icon,
    color: "lime",
    points: [
      { title: "Start from what you know", body: "Add your skills yourself, or take a quick test so you don't learn things twice." },
      { title: "See the gap clearly", body: "Every skill the role needs, marked as done, weak or missing." },
      { title: "Work on the right thing first", body: "The list is in order of what matters most for the job you picked." },
      { title: "Bring your past with you", body: "Skills from another field count too. You won't start from zero." },
    ],
    preview: {
      label: "Skill gap · Frontend developer",
      title: "What to work on",
      rows: [
        { name: "HTML and CSS", note: "You already have this", tag: "Done", color: "lime" },
        { name: "JavaScript", note: "You know the basics", tag: "Weak", color: "yellow" },
        { name: "React", note: "The role needs it", tag: "Missing", color: "pink" },
        { name: "Testing", note: "The role needs it", tag: "Missing", color: "pink" },
      ],
      foot: "Start with JavaScript: React builds on it.",
    },
    related: ["career-explorer", "roadmaps", "tests"],
  },
  {
    slug: "roadmaps",
    name: "Roadmaps",
    hook: "Always know what's next.",
    lead: "A step-by-step plan for your target job, in the right order and sized to the hours you really have.",
    short: "A step-by-step plan that fits your week.",
    pillar: "Learn",
    stage: "next",
    icon: Route01Icon,
    color: "sky",
    points: [
      { title: "The right order", body: "The basics come first, so nothing feels impossible when you reach it." },
      { title: "Fits your week", body: "Tell it how many hours you have. It plans around college or work." },
      { title: "Changes when life does", body: "Missed a week, or had exams? The dates move. The goal doesn't." },
      { title: "Ends in proof", body: "Every stage finishes with a test, an exercise or a project." },
    ],
    preview: {
      label: "Roadmap · Frontend developer",
      title: "This week",
      rows: [
        { name: "JavaScript core", note: "Finished", tag: "Done", color: "lime" },
        { name: "React and components", note: "3 of 5 lessons", tag: "Now", color: "yellow" },
        { name: "Portfolio project", note: "After React", tag: "Next", color: "sky" },
      ],
      foot: "8 hours planned for this week.",
    },
    related: ["skill-gap", "resource-library", "practice"],
  },
  {
    slug: "resource-library",
    name: "Resource library",
    hook: "Skip the searching.",
    lead: "Good courses, videos, docs and practice sites for each skill, collected in one place and clearly labelled.",
    short: "Hand-picked places to learn each skill.",
    pillar: "Learn",
    stage: "next",
    icon: BookOpen01Icon,
    color: "orange",
    points: [
      { title: "Free or paid, up front", body: "You see the price, level, length and language before you click." },
      { title: "Chosen per skill", body: "A few good options for each step, not a thousand search results." },
      { title: "Learn your way", body: "Videos, docs, books or practice sites. Pick what suits you." },
      { title: "Save it for later", body: "Keep your own list, and tell us when a link stops working." },
    ],
    preview: {
      label: "Resources · JavaScript",
      title: "Picked for this step",
      rows: [
        { name: "MDN: JavaScript guide", note: "Docs · all levels · English", tag: "Free", color: "lime" },
        { name: "freeCodeCamp: algorithms", note: "Practice · beginner · English", tag: "Free", color: "lime" },
        { name: "A full video course", note: "Video · beginner · Hindi", tag: "Paid", color: "orange" },
      ],
      foot: "We point you to the best places. We don't resell courses.",
    },
    related: ["roadmaps", "skill-gap", "practice"],
  },
  {
    slug: "practice",
    name: "Practice and projects",
    hook: "Learn it by doing it.",
    lead: "Short exercises for every step, and real projects written for the job you want. What you make becomes your proof.",
    short: "Exercises, coding challenges and real projects.",
    pillar: "Practice",
    stage: "next",
    icon: SourceCodeIcon,
    color: "pink",
    points: [
      { title: "Exercises with hints", body: "Get stuck, take a hint, try again. As many times as you need." },
      { title: "Tasks like the real job", body: "Fix a bug, read a brief or clean up messy data." },
      { title: "Projects with clear rules", body: "You see how it will be reviewed before you start." },
      { title: "Keep what you build", body: "Hand in a GitHub repo or a live link. It goes into your portfolio." },
    ],
    preview: {
      label: "Project · React",
      title: "Budget tracker app",
      rows: [
        { name: "Add and delete expenses", note: "Works as described", tag: "Done", color: "lime" },
        { name: "Show a monthly chart", note: "Works as described", tag: "Done", color: "lime" },
        { name: "Write 5 unit tests", note: "2 of 5 written", tag: "Now", color: "yellow" },
      ],
      foot: "Hand in: GitHub repo and live link.",
    },
    related: ["tests", "portfolio", "roadmaps"],
  },
  {
    slug: "tests",
    name: "Tests and mock tests",
    hook: "Find out what you really know.",
    lead: "Skill tests, aptitude tests and timed mock tests, with an explanation for every answer.",
    short: "Skill, aptitude and timed mock tests.",
    pillar: "Evaluate",
    stage: "next",
    icon: CheckmarkBadge01Icon,
    color: "violet",
    points: [
      { title: "Test one skill", body: "Pass it, and the skill is marked Assessed on your profile." },
      { title: "Get ready for placements", body: "Aptitude, reasoning and coding rounds, with a timer." },
      { title: "Learn from every answer", body: "See why an answer is right, and which topics to go over." },
      { title: "Watch yourself improve", body: "Try again later and compare your results." },
    ],
    preview: {
      label: "JavaScript skill test",
      title: "Passed · 82%",
      rows: [
        { name: "Arrays and objects", note: "9 of 10 right", tag: "Strong", color: "lime" },
        { name: "Functions", note: "8 of 10 right", tag: "Strong", color: "lime" },
        { name: "Async code", note: "5 of 8 right", tag: "Go over it", color: "yellow" },
      ],
      foot: "JavaScript is now Assessed.",
    },
    related: ["practice", "skill-passport", "mock-interviews"],
  },
  {
    slug: "skill-passport",
    name: "Skill Passport",
    hook: "Show how you proved it.",
    lead: "One link with all your skills, each with the test or project behind it. Anyone can write “expert”. You can show why.",
    short: "One link with every skill and its proof.",
    pillar: "Prepare",
    stage: "next",
    icon: Shield01Icon,
    color: "lime",
    points: [
      { title: "Proof on every skill", body: "Assessed, shown in a project, or only your word so far. Always labelled." },
      { title: "One link to share", body: "Put it on your resume, on LinkedIn or in an email." },
      { title: "You choose who sees it", body: "Keep it private, or share it when you're ready." },
      { title: "No hiring score", body: "It shows what you've proved. It never guesses your chance of getting a job." },
    ],
    preview: {
      label: "Skill Passport",
      title: "Aisha Khan",
      rows: [
        { name: "JavaScript", note: "Passed the skill test · 82%", tag: "Assessed", color: "lime" },
        { name: "React", note: "Budget tracker app", tag: "In a project", color: "sky" },
        { name: "Git", note: "Added by Aisha", tag: "Her word", color: "yellow" },
      ],
      foot: "Every label links to the proof.",
    },
    related: ["portfolio", "tests", "practice"],
  },
  {
    slug: "portfolio",
    name: "Portfolio",
    hook: "Let your work speak.",
    lead: "A simple page for the projects you're proud of: what you built, how you built it, and a link to try it.",
    short: "Your projects, with links and write-ups.",
    pillar: "Prepare",
    stage: "next",
    icon: Folder01Icon,
    color: "sky",
    points: [
      { title: "Fills itself in", body: "Projects you finish on Skill Otter can go straight in." },
      { title: "Tell the story", body: "A short write-up for each one: the problem, your part and the result." },
      { title: "Links that work", body: "Send people to the code or the live version." },
      { title: "Matches your resume", body: "The same projects in both places, so nothing contradicts." },
    ],
    preview: {
      label: "Portfolio",
      title: "Aisha's projects",
      rows: [
        { name: "Budget tracker app", note: "React · code and live link", tag: "Reviewed", color: "lime" },
        { name: "College fest website", note: "HTML and CSS · live link", tag: "Added", color: "sky" },
      ],
      foot: "Next: write up what she learned.",
    },
    related: ["skill-passport", "practice", "mock-interviews"],
  },
  {
    slug: "mock-interviews",
    name: "Mock interviews",
    hook: "Practise until it feels easy.",
    lead: "Try technical, HR and behavioural rounds before the real one, and get feedback on how you answered.",
    short: "Technical, HR and behavioural rounds.",
    pillar: "Prepare",
    stage: "later",
    icon: Mic01Icon,
    color: "orange",
    points: [
      { title: "Questions for your role", body: "Based on the job you picked, not a random list." },
      { title: "Feedback you can use", body: "How clear you were, how you built your answer and what to add." },
      { title: "As often as you like", body: "Nobody is watching, so it's fine to get it wrong." },
      { title: "Coaching, not judging", body: "It helps you prepare. It never decides if you should be hired." },
    ],
    preview: {
      label: "HR round · question 2 of 5",
      title: "“Tell me about a project.”",
      rows: [
        { name: "Clear start", note: "You named the problem first", tag: "Good", color: "lime" },
        { name: "Your own part", note: "Say what you did yourself", tag: "Add this", color: "yellow" },
        { name: "The result", note: "You finished without one", tag: "Missing", color: "pink" },
      ],
      foot: "Feedback from AI will always be labelled.",
    },
    related: ["tests", "portfolio", "application-tracker"],
  },
  {
    slug: "application-tracker",
    name: "Application tracker",
    hook: "Never lose track again.",
    lead: "Every job you applied to, which resume you sent and when to follow up, in one list.",
    short: "Every application and follow-up in one list.",
    pillar: "Prepare",
    stage: "later",
    icon: Briefcase01Icon,
    color: "violet",
    points: [
      { title: "One list for everything", body: "From saved to applied, interview and offer." },
      { title: "Know which resume you sent", body: "Link each application to the version you used." },
      { title: "Remember to follow up", body: "Add a date, and see what needs your attention." },
      { title: "Find jobs that fit", body: "Later on: jobs that match the skills you've proved." },
    ],
    preview: {
      label: "Applications",
      title: "This month",
      rows: [
        { name: "Junior frontend developer", note: "Interview on Friday", tag: "Interview", color: "lime" },
        { name: "React intern", note: "Follow up tomorrow", tag: "Applied", color: "sky" },
        { name: "Web developer trainee", note: "Resume not sent yet", tag: "Saved", color: "yellow" },
      ],
      foot: "1 follow-up due tomorrow.",
    },
    related: ["mock-interviews", "skill-passport", "career-explorer"],
  },
  {
    slug: "rewards",
    name: "XP, streaks and coins",
    hook: "Make progress feel good.",
    lead: "Earn XP for real work, keep a streak that allows rest days, and spend coins on extras. None of it can be bought.",
    short: "Rewards for real progress, never for sale.",
    pillar: "Grow",
    stage: "next",
    icon: Coins01Icon,
    color: "yellow",
    points: [
      { title: "XP for real work", body: "Lessons, projects and tests count. Opening the app doesn't." },
      { title: "Streaks with rest days", body: "A day off doesn't send you back to zero." },
      { title: "Coins you earn", body: "Spend them on extra tests, practice packs and themes. They can't be cashed out." },
      { title: "Fair for everyone", body: "Nobody can buy XP, a rank or a better score." },
    ],
    preview: {
      label: "This week",
      title: "12-day streak",
      rows: [
        { name: "Passed a skill test", note: "JavaScript", tag: "XP", color: "lime" },
        { name: "Weekly quest", note: "2 of 5 unit tests written", tag: "In progress", color: "yellow" },
        { name: "Rest day", note: "Streak is safe", tag: "Fine", color: "sky" },
      ],
      foot: "Earned, not bought.",
    },
    related: ["clans", "leaderboards", "skill-battles"],
  },
  {
    slug: "clans",
    name: "Clans",
    hook: "Learn with your people.",
    lead: "Join a small group that's working on the same things. Share a weekly goal and keep each other going.",
    short: "Small groups with a shared weekly goal.",
    pillar: "Grow",
    stage: "next",
    icon: UserGroupIcon,
    color: "pink",
    points: [
      { title: "Start one or join one", body: "Bring your friends with an invite code, or find a group for your skill." },
      { title: "One goal a week", body: "Everyone adds to it, so showing up matters." },
      { title: "See how it's going", body: "A simple feed of what people in your clan finished." },
      { title: "Safe to be in", body: "Mute, block, report or leave at any time." },
    ],
    preview: {
      label: "Clans · this week",
      title: "Night Owls",
      rows: [
        { name: "Weekly goal", note: "14 of 20 exercises done", tag: "On track", color: "lime" },
        { name: "Skill", note: "JavaScript and React", tag: "Focus", color: "sky" },
        { name: "Members", note: "6 of 8 active this week", tag: "Open", color: "yellow" },
      ],
      foot: "Join with an invite code.",
    },
    related: ["leaderboards", "skill-battles", "events"],
  },
  {
    slug: "skill-battles",
    name: "Skill Battles",
    hook: "Same questions. Fair fight.",
    lead: "Short contests in one subject, like JavaScript, SQL or aptitude. Everyone gets the same questions and the same time.",
    short: "Short contests with the same questions for all.",
    pillar: "Grow",
    stage: "later",
    icon: Sword03Icon,
    color: "violet",
    points: [
      { title: "Pick a subject", body: "Choose the topic and the level before you start." },
      { title: "Right beats fast", body: "Correct answers win. Time only breaks a tie." },
      { title: "Learn from it", body: "Go through every question afterwards, win or lose." },
      { title: "No paid advantage", body: "Money can't buy easier questions or extra time." },
    ],
    preview: {
      label: "Skill Battle · JavaScript",
      title: "You won 8 to 6",
      rows: [
        { name: "Arrays", note: "3 of 3 right", tag: "You", color: "lime" },
        { name: "Functions", note: "3 of 4 right", tag: "You", color: "lime" },
        { name: "Async code", note: "2 of 3 right", tag: "Tie", color: "yellow" },
      ],
      foot: "Same 10 questions, same 10 minutes.",
    },
    related: ["leaderboards", "clans", "tests"],
  },
  {
    slug: "leaderboards",
    name: "Leaderboards",
    hook: "See how far you've come.",
    lead: "Weekly boards for friends, clans and skills. You choose to join, and everyone starts fresh each season.",
    short: "Weekly boards you choose to join.",
    pillar: "Grow",
    stage: "later",
    icon: ChampionIcon,
    color: "orange",
    points: [
      { title: "Join only if you want", body: "You're not on any board until you say so." },
      { title: "Compare with your people", body: "Friends, your clan or others learning the same skill." },
      { title: "Fresh starts", body: "Seasons reset the board, so it's never too late to join." },
      { title: "Earned places only", body: "Rank comes from learning. It can't be bought." },
    ],
    preview: {
      label: "Clans · this week",
      title: "Top three",
      rows: [
        { name: "Chai & Code", note: "18,240 XP", tag: "1st", color: "yellow" },
        { name: "Night Owls", note: "16,905 XP · your clan", tag: "2nd", color: "lime" },
        { name: "Ctrl+Alt+Elite", note: "15,310 XP", tag: "3rd", color: "orange" },
      ],
      foot: "Resets every Monday.",
    },
    related: ["clans", "skill-battles", "rewards"],
  },
  {
    slug: "events",
    name: "Events and seasons",
    hook: "Something to look forward to.",
    lead: "Themed seasons with weekly missions, and contests between clans. A good reason to keep going together.",
    short: "Themed seasons and contests between clans.",
    pillar: "Grow",
    stage: "later",
    icon: Calendar03Icon,
    color: "sky",
    points: [
      { title: "Weekly missions", body: "Small goals that match what you're already learning." },
      { title: "Clan contests", body: "Clans take the same test, and size alone doesn't win." },
      { title: "Badges to keep", body: "What you earn in a season stays on your profile." },
      { title: "Free to take part", body: "Every season has a free track with real rewards." },
    ],
    preview: {
      label: "Season · placement prep",
      title: "Week 3 of 8",
      rows: [
        { name: "Finish one mock test", note: "Aptitude", tag: "Done", color: "lime" },
        { name: "Fix a real bug", note: "Practice", tag: "Now", color: "yellow" },
        { name: "Clan contest", note: "SQL · this weekend", tag: "Soon", color: "sky" },
      ],
      foot: "Miss a week? You can still catch up.",
    },
    related: ["clans", "skill-battles", "rewards"],
  },
]

export const featureHref = (slug: string) => `/features/${slug}`

export function getFeature(slug: string) {
  return upcoming.find((feature) => feature.slug === slug)
}
