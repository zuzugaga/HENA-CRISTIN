export type Difficulty = 'Easy' | 'Medium' | 'Difficult';
export type FieldId = 'software' | 'business';
export type LevelId = 'beginner' | 'intermediate' | 'advanced';

export interface FieldInfo {
  id: FieldId;
  group: 'IT' | 'Non-IT';
  name: string;
  tagline: string;
  skills: string[];
}

export interface MCQ {
  id: string;
  difficulty: Difficulty;
  skill: string;
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface PracticalTask {
  id: string;
  difficulty: Difficulty;
  skill: string;
  title: string;
  prompt: string;
  sampleIn: string;
  sampleOut: string;
  starterPy?: string;
  starterJs?: string;
  keywords?: string[];
}

export interface BeginnerActivity {
  id: string;
  title: string;
  subtitle: string;
  scenario: string;
  clues?: string[];
  options: { label: string; detail: string; skill: string; secondary: string }[];
}

export interface SkillGuide {
  name: string;
  meaning: string;
  whyUseful: string;
  appliedIn: string;
  careers: string[];
  improve: string;
  nextStep: string;
}

export interface Career {
  id: string;
  title: string;
  category: 'IT' | 'Non-IT';
  field: FieldId;
  summary: string;
  education: string;
  skills: { name: string; required: number }[];
  responsibilities: string[];
  tools: string[];
  outlook: string;
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  category: 'IT' | 'Non-IT';
  location: string;
  level: 'Internship' | 'Entry' | 'Mid';
  type: 'Remote' | 'Hybrid' | 'On-site';
  skills: string[];
  summary: string;
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  duration: string;
  items: { id: string; title: string; type: 'Topic' | 'Practice' | 'Project'; resource: string }[];
}

// Kept compact: 2 representative fields (1 IT, 1 Non-IT) supporting full adaptive flows
export const FIELDS: FieldInfo[] = [
  {
    id: 'software',
    group: 'IT',
    name: 'Software Development',
    tagline: 'Algorithms, clean architecture, APIs, and problem solving in code.',
    skills: ['Problem Solving', 'Algorithms', 'System Design', 'Debugging', 'Web Fundamentals'],
  },
  {
    id: 'business',
    group: 'Non-IT',
    name: 'Business & Strategy',
    tagline: 'Decision-making, market analysis, communication, and growth planning.',
    skills: ['Strategic Thinking', 'Analytical Thinking', 'Communication', 'Decision Making', 'Financial Literacy'],
  },
];

export const BEGINNER_ACTIVITIES: BeginnerActivity[] = [
  {
    id: 'mystery',
    title: 'The Mystery Room',
    subtitle: 'Observation & pattern discovery',
    scenario: 'You enter a quiet studio where a prototype clock stopped at 3:15. A folded sketch sits near the window, and one chair faces the whiteboard instead of the desk.',
    clues: ['Blue ink circle around Tuesday on the wall calendar', 'Two empty mugs beside the prototype', 'Window latched from the inside'],
    options: [
      { label: 'Trace the timeline from the clues', detail: 'Line up the calendar mark, clock time, and mugs to spot what changed.', skill: 'Logical Thinking', secondary: 'Observation' },
      { label: 'Inspect the sketch and room layout', detail: 'Study how the chair angle relates to the whiteboard diagram.', skill: 'Observation', secondary: 'Spatial Reasoning' },
      { label: 'Imagine the story behind the team', detail: 'Piece together what the two people were debating before leaving.', skill: 'Communication', secondary: 'Creativity' },
      { label: 'Map possible explanations and rank them', detail: 'List three hypotheses and rule out the least likely one first.', skill: 'Analytical Thinking', secondary: 'Strategic Thinking' },
    ],
  },
  {
    id: 'world',
    title: 'Build Your Own World',
    subtitle: 'Creativity & spatial planning',
    scenario: 'You are designing a neighborhood hub for students, makers, and local families inside one open courtyard.',
    options: [
      { label: 'Create flexible modular zones', detail: 'Movable walls shift from quiet study mornings to workshops at night.', skill: 'Creativity', secondary: 'Spatial Reasoning' },
      { label: 'Design smooth flow paths first', detail: 'Place entrances, seating, and signage so nobody gets lost or crowded.', skill: 'Spatial Reasoning', secondary: 'Problem Solving' },
      { label: 'Center the space around a community table', detail: 'Encourage spontaneous conversations and shared noticeboards.', skill: 'Communication', secondary: 'Adaptability' },
      { label: 'Plan resources and upkeep budget', detail: 'Balance lighting, weather cover, and energy use across seasons.', skill: 'Strategic Thinking', secondary: 'Analytical Thinking' },
    ],
  },
  {
    id: 'escape',
    title: 'The Escape Challenge',
    subtitle: 'Sequencing & adaptability',
    scenario: 'A transit station kiosk goes offline 10 minutes before a group trip. You have a paper map, a battery bank, and two teammates waiting.',
    options: [
      { label: 'Break the problem into quick steps', detail: 'Confirm the route, check departure times, then pick the fastest backup.', skill: 'Problem Solving', secondary: 'Logical Thinking' },
      { label: 'Divide roles immediately', detail: 'Ask one person to verify tracks while the other updates the group.', skill: 'Communication', secondary: 'Decision Making' },
      { label: 'Compare risk vs time on two routes', detail: 'Choose the slightly longer line because it has fewer transfers.', skill: 'Decision Making', secondary: 'Strategic Thinking' },
      { label: 'Improvise a calm backup plan', detail: 'Keep everyone moving smoothly even as the schedule shifts.', skill: 'Adaptability', secondary: 'Problem Solving' },
    ],
  },
  {
    id: 'decision',
    title: 'The Decision Challenge',
    subtitle: 'Judgment & real-life choices',
    scenario: 'Two teammates disagree about launching a project early with rough polish versus delaying one week to refine every detail.',
    options: [
      { label: 'Ship a small pilot to gather feedback', detail: 'Test core value with a small group before committing more time.', skill: 'Analytical Thinking', secondary: 'Adaptability' },
      { label: 'Facilitate a quick alignment chat', detail: 'Surface hidden concerns so both sides agree on what "ready" means.', skill: 'Communication', secondary: 'Decision Making' },
      { label: 'Protect long-term trust and quality', detail: 'Delay slightly if the flaw affects first impressions of the brand.', skill: 'Strategic Thinking', secondary: 'Observation' },
      { label: 'Find a creative middle option', detail: 'Launch the strongest slice now and preview the next upgrade cleanly.', skill: 'Creativity', secondary: 'Problem Solving' },
    ],
  },
];

// Compact MCQ bank per field (15 each: 5 Easy, 5 Medium, 5 Difficult → guarantees 10 unique adaptive questions)
const makeMcq = (
  id: string, difficulty: Difficulty, skill: string, q: string, options: string[], answer: number, explain: string
): MCQ => ({ id, difficulty, skill, q, options, answer, explain });

export const MCQ_BANK: Record<FieldId, Record<LevelId, MCQ[]>> = {
  software: {
    beginner: [],
    intermediate: [
      makeMcq('si-e1', 'Easy', 'Web Fundamentals', 'Which HTTP status code indicates a resource was successfully created?', ['200', '201', '204', '404'], 1, '201 Created confirms a new resource was stored.'),
      makeMcq('si-e2', 'Easy', 'Algorithms', 'Which data structure follows First-In, First-Out (FIFO) ordering?', ['Stack', 'Queue', 'Tree', 'Graph'], 1, 'Queues dequeue items in the same order they arrive.'),
      makeMcq('si-e3', 'Easy', 'Debugging', 'Which Git command shows modified files before committing?', ['git status', 'git push', 'git init', 'git clone'], 0, 'git status summarizes staged, unstaged, and untracked files.'),
      makeMcq('si-e4', 'Easy', 'Problem Solving', 'What is the time complexity of looking up an array item by index?', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 0, 'Direct index access takes constant time.'),
      makeMcq('si-e5', 'Easy', 'Web Fundamentals', 'Which HTML element best wraps primary page navigation links?', ['<div>', '<nav>', '<span>', '<section>'], 1, '<nav> adds semantic meaning for accessibility and SEO.'),
      makeMcq('si-m1', 'Medium', 'Algorithms', 'Which search algorithm requires a sorted array?', ['Linear search', 'Binary search', 'Breadth-first search', 'Depth-first search'], 1, 'Binary search halves the search range using sorted order.'),
      makeMcq('si-m2', 'Medium', 'Debugging', 'In JavaScript, what does `===` check that `==` does not?', ['Value only', 'Type and value', 'Memory address', 'Execution order'], 1, 'Strict equality compares both type and value without coercion.'),
      makeMcq('si-m3', 'Medium', 'System Design', 'Why do APIs use pagination on large list endpoints?', ['Disable caching', 'Reduce payload size and latency', 'Encrypt JSON', 'Skip authentication'], 1, 'Pagination returns manageable chunks to keep responses fast.'),
      makeMcq('si-m4', 'Medium', 'Problem Solving', 'Which approach breaks a problem into overlapping subproblems stored for reuse?', ['Greedy', 'Dynamic programming', 'Brute force', 'Two pointers'], 1, 'Memoization/tabulation avoids recomputing identical subproblems.'),
      makeMcq('si-m5', 'Medium', 'Web Fundamentals', 'Which storage keeps small user preferences after a browser refresh?', ['localStorage', 'session-only variable', 'console', 'stack frame'], 0, 'localStorage persists key-value pairs across reloads.'),
      makeMcq('si-d1', 'Difficult', 'System Design', 'What does idempotency mean for a REST API endpoint like PUT?', ['It always returns 404', 'Repeating the request produces the same state', 'It runs without a database', 'It disables TLS'], 1, 'Multiple identical PUT calls leave the resource in one consistent state.'),
      makeMcq('si-d2', 'Difficult', 'Algorithms', 'What is the average time complexity of inserting into a hash map?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 0, 'Hashing maps keys directly to buckets on average.'),
      makeMcq('si-d3', 'Difficult', 'Debugging', 'What typically causes a race condition in async UI code?', ['Static CSS', 'Out-of-order responses overwriting newer state', 'Using const', 'Short filenames'], 1, 'Slow earlier requests can finish after faster newer requests.'),
      makeMcq('si-d4', 'Difficult', 'System Design', 'Which cache strategy updates the cache only after a database miss?', ['Write-through', 'Cache-aside (lazy loading)', 'Write-behind', 'Ring buffer'], 1, 'Cache-aside loads data into cache when requested and missed.'),
      makeMcq('si-d5', 'Difficult', 'Problem Solving', 'When is a database index most likely to hurt performance?', ['Frequent exact lookups', 'Heavy write-only logging tables', 'Foreign key joins', 'Sorting by timestamp'], 1, 'Every insert/update must also maintain the index structure.'),
    ],
    advanced: [
      makeMcq('sa-e1', 'Easy', 'System Design', 'Which HTTP header helps browsers safely reuse cached assets without re-downloading?', ['ETag', 'Referer', 'Host', 'Origin'], 0, 'ETags enable conditional validation requests (304 Not Modified).'),
      makeMcq('sa-e2', 'Easy', 'Debugging', 'What is the main benefit of parameterized SQL queries?', ['Shorter code only', 'Preventing SQL injection', 'Faster CSS', 'Removing indexes'], 1, 'Parameters separate query logic from untrusted user data.'),
      makeMcq('sa-e3', 'Easy', 'Algorithms', 'Which traversal visits a binary search tree in sorted order?', ['Pre-order', 'In-order', 'Post-order', 'Level-order'], 1, 'In-order (Left, Root, Right) yields ascending keys.'),
      makeMcq('sa-e4', 'Easy', 'Web Fundamentals', 'Why should expensive calculations in React be kept out of tight event loops?', ['Breaks HTML', 'Prevents main-thread UI jank', 'Deletes cookies', 'Blocks DNS'], 1, 'Long synchronous tasks delay frame rendering and input response.'),
      makeMcq('sa-e5', 'Easy', 'Problem Solving', 'What is the worst-case time complexity of quicksort with a poor pivot?', ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], 2, 'Unbalanced partitions degrade quicksort to quadratic time.'),
      makeMcq('sa-m1', 'Medium', 'System Design', 'Under network partitions, a CP system in the CAP theorem prioritizes:', ['Availability over consistency', 'Consistency over availability', 'Zero latency', 'Eventual deletion'], 1, 'CP systems reject or stall requests rather than serving stale data.'),
      makeMcq('sa-m2', 'Medium', 'Algorithms', 'Which algorithm detects shortest paths with non-negative edge weights?', ['Kruskal', 'Dijkstra', 'DFS', 'Bubble sort'], 1, 'Dijkstra greedily settles the closest unvisited vertex.'),
      makeMcq('sa-m3', 'Medium', 'Debugging', 'What causes a memory leak in a SPA using window event listeners?', ['Missing alt text', 'Forgetting to remove listeners on unmount', 'Too many routes', 'Using JSON'], 1, 'Retained closures prevent garbage collection of unmounted components.'),
      makeMcq('sa-m4', 'Medium', 'System Design', 'Why place a message queue between an API server and an email sender?', ['Improve font rendering', 'Decouple slow work and handle spikes', 'Skip validation', 'Replace HTTPS'], 1, 'Queues absorb bursts and let workers retry failed deliveries.'),
      makeMcq('sa-m5', 'Medium', 'Web Fundamentals', 'Which Cookie attribute blocks client-side JavaScript access?', ['SameSite=Lax', 'HttpOnly', 'Path=/', 'Max-Age'], 1, 'HttpOnly mitigates token theft via XSS scripts.'),
      makeMcq('sa-d1', 'Difficult', 'System Design', 'What problem does consistent hashing solve in distributed caches?', ['UI theming', 'Minimizing key remapping when nodes join/leave', 'SQL syntax', 'CSS bundling'], 1, 'Only a small fraction of keys move when ring capacity changes.'),
      makeMcq('sa-d2', 'Difficult', 'System Design', 'Why use a circuit breaker pattern between microservices?', ['Add latency', 'Fail fast and let degraded dependencies recover', 'Disable logging', 'Compress PNGs'], 1, 'Open circuits prevent cascading thread exhaustion across services.'),
      makeMcq('sa-d3', 'Difficult', 'Algorithms', 'What is the amortized cost of appending to a dynamic resizing array?', ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], 0, 'Doubling capacity spreads resize copies across many inserts.'),
      makeMcq('sa-d4', 'Difficult', 'Debugging', 'Which isolation anomaly allows two reads in one transaction to see different rows added by another committed transaction?', ['Dirty read', 'Phantom read', 'Stack overflow', 'Dead pixel'], 1, 'New matching rows appearing mid-transaction define a phantom read.'),
      makeMcq('sa-d5', 'Difficult', 'Problem Solving', 'Which structure gives O(1) get/put for an LRU cache?', ['Heap only', 'Hash map + doubly linked list', 'Binary tree', 'Stack + queue'], 1, 'The map finds nodes in O(1); the list reorders recency in O(1).'),
    ],
  },
  business: {
    beginner: [],
    intermediate: [
      makeMcq('bi-e1', 'Easy', 'Financial Literacy', 'What is gross profit?', ['Revenue minus cost of goods sold', 'Total cash on hand', 'Marketing spend', 'Shareholder equity'], 0, 'Gross profit isolates margin before operating overhead.'),
      makeMcq('bi-e2', 'Easy', 'Strategic Thinking', 'What does the "O" stand for in a SWOT analysis?', ['Operations', 'Opportunities', 'Orders', 'Outcomes'], 1, 'SWOT maps Strengths, Weaknesses, Opportunities, and Threats.'),
      makeMcq('bi-e3', 'Easy', 'Communication', 'Which metric best measures customer loyalty via recommendation intent?', ['NPS', 'CPC', 'SKU', 'COGS'], 0, 'Net Promoter Score tracks willingness to recommend.'),
      makeMcq('bi-e4', 'Easy', 'Analytical Thinking', 'A cohort analysis groups customers primarily by:', ['Eye color', 'Shared start period or trait', 'Office zip code', 'Random shuffle'], 1, 'Cohorts reveal how retention changes over time.'),
      makeMcq('bi-e5', 'Easy', 'Decision Making', 'Which document summarizes key goals and milestones for a new initiative?', ['Project charter', 'Receipt', 'Invoice', 'Payslip'], 0, 'A charter aligns scope, owners, and success criteria early.'),
      makeMcq('bi-m1', 'Medium', 'Financial Literacy', 'If LTV is $600 and CAC is $200, what is the LTV:CAC ratio?', ['1:3', '2:1', '3:1', '4:1'], 2, '$600 / $200 = 3:1, a common healthy benchmark.'),
      makeMcq('bi-m2', 'Medium', 'Strategic Thinking', 'A company enters a crowded market with a sharply lower price to gain share. This is:', ['Skimming', 'Penetration pricing', 'Bundling', 'Dynamic auctions'], 1, 'Penetration pricing accelerates early adoption.'),
      makeMcq('bi-m3', 'Medium', 'Analytical Thinking', 'Why is conversion rate paired with traffic volume in reports?', ['To hide trends', 'High rate on tiny traffic can be misleading', 'Replace revenue', 'Avoid graphs'], 1, 'Sample size prevents overreacting to noisy percentages.'),
      makeMcq('bi-m4', 'Medium', 'Communication', 'In stakeholder updates, what should appear first for executives?', ['Raw log files', 'Bottom-line recommendation and impact', 'Font choices', 'Meeting snacks'], 1, 'Top-down framing respects limited executive attention.'),
      makeMcq('bi-m5', 'Medium', 'Decision Making', 'What is an opportunity cost?', ['Office rent', 'Value of the best forgone alternative', 'Sales tax', 'Refund fee'], 1, 'Every resource choice trades off another possible return.'),
      makeMcq('bi-d1', 'Difficult', 'Financial Literacy', 'What improves working capital without raising debt?', ['Delaying receivables', 'Collecting invoices faster', 'Overstocking inventory', 'Ignoring terms'], 1, 'Faster collections shorten the cash conversion cycle.'),
      makeMcq('bi-d2', 'Difficult', 'Strategic Thinking', 'Which Porter force strengthens when customers can switch suppliers at zero cost?', ['Buyer power', 'Entry barrier', 'Asset turnover', 'Depreciation'], 0, 'Low switching costs let buyers negotiate lower prices.'),
      makeMcq('bi-d3', 'Difficult', 'Analytical Thinking', 'Which fallacy treats two metrics moving together as proof one caused the other?', ['Correlation ≠ causation', 'Survivorship bias only', 'Break-even', 'Amortization'], 0, 'Shared seasonal or hidden factors can move both metrics.'),
      makeMcq('bi-d4', 'Difficult', 'Decision Making', 'What is the main value of running a pre-mortem before launch?', ['Blaming teammates', 'Identifying failure risks while still preventable', 'Extending budgets', 'Skipping QA'], 1, 'Imagining failure surfaces blind spots early.'),
      makeMcq('bi-d5', 'Difficult', 'Communication', 'When negotiating scope with a client, anchoring on outcomes helps avoid:', ['Clear timelines', 'Feature-by-feature price haggling', 'Shared metrics', 'Written approval'], 1, 'Outcome alignment keeps focus on delivered value.'),
    ],
    advanced: [
      makeMcq('ba-e1', 'Easy', 'Financial Literacy', 'Which financial statement shows revenues and expenses over a period?', ['Balance sheet', 'Income statement', 'Cap table', 'Bank slip'], 1, 'The income statement tracks profitability over time.'),
      makeMcq('ba-e2', 'Easy', 'Strategic Thinking', 'What is a key indicator of product-market fit in SaaS?', ['High ad clicks', 'Strong organic retention and referrals', 'Large office', 'Long pitch deck'], 1, 'Users returning without heavy discounts proves real value.'),
      makeMcq('ba-e3', 'Easy', 'Decision Making', 'Which KPI captures the percentage of recurring revenue lost from existing customers?', ['Churn rate', 'Gross margin', 'EBITDA', 'Quick ratio'], 0, 'Revenue churn measures contraction and cancellations.'),
      makeMcq('ba-e4', 'Easy', 'Analytical Thinking', 'Why segment churn by customer plan tier?', ['Hides issues', 'Pinpoints which group is struggling most', 'Reduces sample size only', 'Removes charts'], 1, 'Blended averages conceal tier-specific retention problems.'),
      makeMcq('ba-e5', 'Easy', 'Communication', 'What makes a quarterly OKR measurable?', ['Vague aspiration', 'Specific key results with target numbers', 'Long memo', 'Daily chat'], 1, 'Key results turn objectives into verifiable progress.'),
      makeMcq('ba-m1', 'Medium', 'Financial Literacy', 'If contribution margin per unit is $25 and fixed costs are $10,000, break-even volume is:', ['250 units', '400 units', '500 units', '1,000 units'], 1, '$10,000 / $25 = 400 units.'),
      makeMcq('ba-m2', 'Medium', 'Strategic Thinking', 'Net Dollar Retention above 115% indicates:', ['Heavy shrinking', 'Expansion offsets churn and contraction', 'Zero expenses', 'One-time sales'], 1, 'Existing accounts grow revenue faster than losses.'),
      makeMcq('ba-m3', 'Medium', 'Analytical Thinking', 'Why run an A/B test with a pre-set sample size?', ['Look busy', 'Avoid stopping early on random spikes', 'Skip analytics', 'Cut QA'], 1, 'Peeking early inflates false-positive conclusions.'),
      makeMcq('ba-m4', 'Medium', 'Decision Making', 'Which prioritization factor balances upside impact against build effort and confidence?', ['RICE scoring', 'Alphabetical order', 'Loudest voice', 'Longest doc'], 0, 'Reach, Impact, Confidence, and Effort normalize competing ideas.'),
      makeMcq('ba-m5', 'Medium', 'Communication', 'What helps prevent misalignment in cross-functional launches?', ['Zero meetings', 'RACI ownership matrix', 'Private DMs', 'Late emails'], 1, 'RACI clarifies Responsible, Accountable, Consulted, and Informed roles.'),
      makeMcq('ba-d1', 'Difficult', 'Strategic Thinking', 'A firm cannibalizes a legacy cash cow to launch a lower-margin platform before rivals do. The rationale is:', ['Panic', 'Protecting long-term moat and customer base', 'Short-term tax gain', 'Ignoring margins'], 1, 'Proactive cannibalization beats losing customers to disruptors.'),
      makeMcq('ba-d2', 'Difficult', 'Financial Literacy', 'Why does high revenue growth sometimes decrease short-term cash flow?', ['Lower prices only', 'Upfront acquisition spend and working capital lag', 'No accounting', 'Higher NPS'], 1, 'Customer acquisition and receivables consume cash before payback.'),
      makeMcq('ba-d3', 'Difficult', 'Analytical Thinking', 'What is Simpson’s paradox in funnel analysis?', ['A chart typo', 'A trend reversing when segments are combined', 'Zero traffic', 'Tax error'], 1, 'Uneven segment weights can flip the overall aggregated rate.'),
      makeMcq('ba-d4', 'Difficult', 'Decision Making', 'Under high uncertainty, staging investment into milestone tranches reduces:', ['Learning', 'Downside exposure while preserving upside', 'Innovation', 'Market size'], 1, 'Real-options thinking buys flexibility as evidence arrives.'),
      makeMcq('ba-d5', 'Difficult', 'Communication', 'How should leaders present conflicting model forecasts to a board?', ['Hide the downside', 'Show range scenarios with key assumptions and triggers', 'Pick only the highest', 'Skip numbers'], 1, 'Sensitivity ranges make decisions transparent and resilient.'),
    ],
  },
};

// Practical tasks: Intermediate = 3, Advanced = 5 (distinct tasks per level)
export const PRACTICAL_TASKS: Record<FieldId, Record<'intermediate' | 'advanced', PracticalTask[]>> = {
  software: {
    intermediate: [
      {
        id: 'si-t1', difficulty: 'Easy', skill: 'Algorithms', title: 'Sum Even Numbers',
        prompt: 'Write a function `sum_even(nums)` that returns the sum of all even integers in the list.',
        sampleIn: '[1, 2, 3, 4, 6]', sampleOut: '12',
        starterPy: 'def sum_even(nums):\n    # return sum of even numbers\n    return sum(n for n in nums if n % 2 == 0)\n\nprint(sum_even([1, 2, 3, 4, 6]))',
        starterJs: 'function sumEven(nums) {\n  return nums.filter(n => n % 2 === 0).reduce((a, b) => a + b, 0);\n}\nconsole.log(sumEven([1, 2, 3, 4, 6]));',
      },
      {
        id: 'si-t2', difficulty: 'Medium', skill: 'Problem Solving', title: 'First Unique Character',
        prompt: 'Return the index of the first non-repeating character in a string, or `-1` if none exists.',
        sampleIn: '"aurora"', sampleOut: '1 (character "u")',
        starterPy: 'def first_unique(s):\n    counts = {}\n    for ch in s:\n        counts[ch] = counts.get(ch, 0) + 1\n    for i, ch in enumerate(s):\n        if counts[ch] == 1:\n            return i\n    return -1\n\nprint(first_unique("aurora"))',
        starterJs: 'function firstUnique(s) {\n  const counts = {};\n  for (const ch of s) counts[ch] = (counts[ch] || 0) + 1;\n  return [...s].findIndex(ch => counts[ch] === 1);\n}\nconsole.log(firstUnique("aurora"));',
      },
      {
        id: 'si-t3', difficulty: 'Difficult', skill: 'System Design', title: 'Merge Overlapping Intervals',
        prompt: 'Given meeting intervals `[start, end]`, merge all overlapping ranges and return them sorted.',
        sampleIn: '[[1,3],[2,6],[8,10]]', sampleOut: '[[1,6],[8,10]]',
        starterPy: 'def merge(intervals):\n    intervals.sort()\n    out = []\n    for s, e in intervals:\n        if out and s <= out[-1][1]:\n            out[-1][1] = max(out[-1][1], e)\n        else:\n            out.append([s, e])\n    return out\n\nprint(merge([[1,3],[2,6],[8,10]]))',
        starterJs: 'function merge(intervals) {\n  intervals.sort((a, b) => a[0] - b[0]);\n  return intervals.reduce((out, [s, e]) => {\n    const last = out[out.length - 1];\n    if (last && s <= last[1]) last[1] = Math.max(last[1], e);\n    else out.push([s, e]);\n    return out;\n  }, []);\n}\nconsole.log(merge([[1,3],[2,6],[8,10]]));',
      },
    ],
    advanced: [
      {
        id: 'sa-t1', difficulty: 'Easy', skill: 'Debugging', title: 'Validate Balanced Brackets',
        prompt: 'Check if a string containing `()[]{}` has properly nested and closed brackets.',
        sampleIn: '"{[()]}"', sampleOut: 'true',
        starterPy: 'def is_valid(s):\n    pairs = {")":"(", "]":"[", "}":"{"}\n    stack = []\n    for ch in s:\n        if ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n        else:\n            stack.append(ch)\n    return len(stack) == 0\n\nprint(is_valid("{[()]}"))',
        starterJs: 'function isValid(s) {\n  const pairs = { ")": "(", "]": "[", "}": "{" };\n  const st = [];\n  for (const ch of s) {\n    if (pairs[ch]) { if (st.pop() !== pairs[ch]) return false; }\n    else st.push(ch);\n  }\n  return st.length === 0;\n}\nconsole.log(isValid("{[()]}"));',
      },
      {
        id: 'sa-t2', difficulty: 'Medium', skill: 'Algorithms', title: 'Top K Frequent Items',
        prompt: 'Return the `k` most frequent skill tags from an array of strings.',
        sampleIn: '(["js","py","js","sql","js","py"], 2)', sampleOut: '["js", "py"]',
        starterPy: 'from collections import Counter\ndef top_k(items, k):\n    return [x for x, _ in Counter(items).most_common(k)]\n\nprint(top_k(["js","py","js","sql","js","py"], 2))',
        starterJs: 'function topK(items, k) {\n  const map = new Map();\n  items.forEach(x => map.set(x, (map.get(x) || 0) + 1));\n  return [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, k).map(e => e[0]);\n}\nconsole.log(topK(["js","py","js","sql","js","py"], 2));',
      },
      {
        id: 'sa-t3', difficulty: 'Medium', skill: 'System Design', title: 'Sliding Window Rate Limiter',
        prompt: 'Write `allow(timestamps, now, limit, window)` returning true if requests in `[now-window, now]` are below `limit`.',
        sampleIn: '([1, 4, 8], 10, 3, 10)', sampleOut: 'false (3 already inside window)',
        starterPy: 'def allow(timestamps, now, limit, window):\n    recent = [t for t in timestamps if now - t <= window]\n    return len(recent) < limit\n\nprint(allow([1, 4, 8], 10, 3, 10))',
        starterJs: 'function allow(timestamps, now, limit, window) {\n  return timestamps.filter(t => now - t <= window).length < limit;\n}\nconsole.log(allow([1, 4, 8], 10, 3, 10));',
      },
      {
        id: 'sa-t4', difficulty: 'Difficult', skill: 'Algorithms', title: 'Longest Increasing Subsequence Length',
        prompt: 'Compute the length of the longest strictly increasing subsequence in O(n log n) or O(n²).',
        sampleIn: '[10, 9, 2, 5, 3, 7, 101, 18]', sampleOut: '4',
        starterPy: 'def lis_len(nums):\n    dp = [1] * len(nums)\n    for i in range(len(nums)):\n        for j in range(i):\n            if nums[j] < nums[i]:\n                dp[i] = max(dp[i], dp[j] + 1)\n    return max(dp) if dp else 0\n\nprint(lis_len([10, 9, 2, 5, 3, 7, 101, 18]))',
        starterJs: 'function lisLen(nums) {\n  const dp = Array(nums.length).fill(1);\n  for (let i = 0; i < nums.length; i++)\n    for (let j = 0; j < i; j++)\n      if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);\n  return nums.length ? Math.max(...dp) : 0;\n}\nconsole.log(lisLen([10, 9, 2, 5, 3, 7, 101, 18]));',
      },
      {
        id: 'sa-t5', difficulty: 'Difficult', skill: 'System Design', title: 'LRU Cache Blueprint',
        prompt: 'Outline/implement `get` and `put` on an ordered map ensuring least-recently-used eviction.',
        sampleIn: 'cap=2: put(1,1), put(2,2), get(1), put(3,3)', sampleOut: 'evicts key 2',
        starterPy: 'from collections import OrderedDict\nclass LRU:\n    def __init__(self, cap):\n        self.cap, self.m = cap, OrderedDict()\n    def get(self, k):\n        if k not in self.m: return -1\n        self.m.move_to_end(k)\n        return self.m[k]\n    def put(self, k, v):\n        self.m[k] = v\n        self.m.move_to_end(k)\n        if len(self.m) > self.cap: self.m.popitem(last=False)\n\nc = LRU(2); c.put(1,1); c.put(2,2); c.get(1); c.put(3,3)\nprint(list(c.m.keys()))',
        starterJs: 'class LRU {\n  constructor(cap) { this.cap = cap; this.m = new Map(); }\n  get(k) { if (!this.m.has(k)) return -1; const v = this.m.get(k); this.m.delete(k); this.m.set(k, v); return v; }\n  put(k, v) { if (this.m.has(k)) this.m.delete(k); this.m.set(k, v); if (this.m.size > this.cap) this.m.delete(this.m.keys().next().value); }\n}\nconst c = new LRU(2); c.put(1,1); c.put(2,2); c.get(1); c.put(3,3); console.log([...c.m.keys()]);',
      },
    ],
  },
  business: {
    intermediate: [
      {
        id: 'bi-t1', difficulty: 'Easy', skill: 'Communication', title: 'Launch Announcement Brief',
        prompt: 'A small team built a free resume checklist tool. Write a 2–3 sentence launch message naming the audience, benefit, and next action.',
        sampleIn: 'Target: university graduates', sampleOut: 'Clear hook + concrete benefit + call to action',
        keywords: ['graduate', 'student', 'resume', 'try', 'free', 'checklist', 'start'],
      },
      {
        id: 'bi-t2', difficulty: 'Medium', skill: 'Analytical Thinking', title: 'Diagnose Signup Drop-Off',
        prompt: 'Traffic doubled this month, yet trial signups fell 20%. List two hypotheses and one quick check to confirm the cause.',
        sampleIn: 'Channel mix shifted toward social media', sampleOut: 'Two testable hypotheses + metric to inspect',
        keywords: ['traffic', 'channel', 'mobile', 'page', 'conversion', 'test', 'funnel'],
      },
      {
        id: 'bi-t3', difficulty: 'Difficult', skill: 'Strategic Thinking', title: 'Pricing Tier Recommendation',
        prompt: 'A SaaS product has hobby users and mid-size teams. Recommend a pricing split and explain why it balances adoption and revenue.',
        sampleIn: 'Free vs Pro vs Team', sampleOut: 'Clear tier logic + upgrade trigger',
        keywords: ['tier', 'free', 'team', 'value', 'margin', 'upgrade', 'revenue'],
      },
    ],
    advanced: [
      {
        id: 'ba-t1', difficulty: 'Easy', skill: 'Decision Making', title: 'Prioritize Two Q1 Projects',
        prompt: 'You can only fund one: a 4-week onboarding fix reducing churn 10%, or a 6-week dashboard redesign. State your pick and rationale.',
        sampleIn: 'Churn costs $12k/month', sampleOut: 'Quantified prioritization choice',
        keywords: ['churn', 'retention', 'revenue', 'impact', 'effort', 'onboarding'],
      },
      {
        id: 'ba-t2', difficulty: 'Medium', skill: 'Financial Literacy', title: 'Cash Flow Protection Plan',
        prompt: 'Annual enterprise deals close late while payroll is fixed monthly. Suggest two levers to stabilize cash flow.',
        sampleIn: '60-day payment terms', sampleOut: 'Two practical working-capital actions',
        keywords: ['invoice', 'annual', 'discount', 'milestone', 'cash', 'deposit', 'payment'],
      },
      {
        id: 'ba-t3', difficulty: 'Medium', skill: 'Communication', title: 'Executive Delay Update',
        prompt: 'A flagship partner launch must slip by 10 days due to quality findings. Draft a calm executive summary covering impact and mitigation.',
        sampleIn: 'Board update', sampleOut: 'Bottom-line first + date + risk mitigation',
        keywords: ['delay', 'quality', 'mitigate', 'date', 'launch', 'risk', 'impact'],
      },
      {
        id: 'ba-t4', difficulty: 'Difficult', skill: 'Strategic Thinking', title: 'Defending Against a Low-Cost Rival',
        prompt: 'A new competitor undercuts your price by 40%. Outline a response that avoids a destructive price war.',
        sampleIn: 'B2B market with switching costs', sampleOut: 'Differentiation + retention strategy',
        keywords: ['differentiate', 'value', 'switching', 'service', 'bundle', 'niche', 'retention'],
      },
      {
        id: 'ba-t5', difficulty: 'Difficult', skill: 'Analytical Thinking', title: '90-Day Market Expansion Framework',
        prompt: 'Define three measurable validation gates required before scaling into a new country.',
        sampleIn: 'Limited launch budget', sampleOut: '3 sequenced gates with KPIs',
        keywords: ['gate', 'kpi', 'pilot', 'retention', 'cac', 'ltv', 'regulation', 'demand'],
      },
    ],
  },
};

export const SKILL_GUIDES: Record<string, SkillGuide> = {
  'Logical Thinking': {
    name: 'Logical Thinking',
    meaning: 'Spotting patterns, testing assumptions, and moving cleanly from clues to conclusions.',
    whyUseful: 'Reduces guesswork when rules shift or information is incomplete.',
    appliedIn: 'Debugging systems, structured case interviews, process design, and research.',
    careers: ['Full-Stack Developer', 'Data Analyst', 'Product Manager'],
    improve: 'Practice breaking unfamiliar problems into inputs, constraints, and edge cases.',
    nextStep: 'Complete one timed logic puzzle or an Intermediate assessment track.',
  },
  'Analytical Thinking': {
    name: 'Analytical Thinking',
    meaning: 'Evaluating evidence, comparing trade-offs, and separating correlation from cause.',
    whyUseful: 'Helps teams invest effort where measurable outcomes actually move.',
    appliedIn: 'Market research, funnel diagnostics, financial modeling, and engineering metrics.',
    careers: ['Data Analyst', 'Business Strategist', 'Product Manager'],
    improve: 'Ask "what would disprove this?" before committing to a recommendation.',
    nextStep: 'Compare your target role inside Skill Gap Analyzer.',
  },
  'Problem Solving': {
    name: 'Problem Solving',
    meaning: 'Turning ambiguous roadblocks into clear, workable steps under constraints.',
    whyUseful: 'Every modern IT and non-IT role rewards calm execution when plans break.',
    appliedIn: 'Incident response, workflow redesign, product launches, and coding tasks.',
    careers: ['Full-Stack Developer', 'Product Manager', 'Operations Lead'],
    improve: 'Solve one small constraint-driven challenge each week and review alternatives.',
    nextStep: 'Start Phase 1 in your Learning Roadmap.',
  },
  'Creativity': {
    name: 'Creativity',
    meaning: 'Generating original combinations and framing problems from unexpected angles.',
    whyUseful: 'Unlocks differentiation when standard playbooks stop working.',
    appliedIn: 'Interface design, campaign concepts, storytelling, and prototyping.',
    careers: ['Product Designer', 'Growth Marketer', 'Product Manager'],
    improve: 'Sketch three wildly different concepts before refining your favorite.',
    nextStep: 'Explore Non-IT and hybrid roles in Career Explorer.',
  },
  'Observation': {
    name: 'Observation',
    meaning: 'Noticing subtle details, anomalies, and human signals others skim past.',
    whyUseful: 'Surfaces root causes early before small friction turns into major loss.',
    appliedIn: 'User research, QA testing, design critiques, and customer discovery.',
    careers: ['Product Designer', 'Data Analyst', 'Business Strategist'],
    improve: 'Document three friction points from an app or service you use daily.',
    nextStep: 'Try a Business & Strategy discovery scenario.',
  },
  'Communication': {
    name: 'Communication',
    meaning: 'Sharing complex ideas clearly so different stakeholders align fast.',
    whyUseful: 'Multiplies the impact of technical and analytical work.',
    appliedIn: 'Executive briefs, team collaboration, client discovery, and documentation.',
    careers: ['Product Manager', 'Business Strategist', 'Growth Marketer'],
    improve: 'Lead every update with your takeaway in one sentence before details.',
    nextStep: 'Draft a crisp summary line inside Resume Builder.',
  },
  'Strategic Thinking': {
    name: 'Strategic Thinking',
    meaning: 'Looking past immediate tasks to connect choices with long-term positioning.',
    whyUseful: 'Protects focus and avoids reactive busywork.',
    appliedIn: 'Roadmapping, pricing, architecture choices, and market entry.',
    careers: ['Business Strategist', 'Product Manager', 'Full-Stack Developer'],
    improve: 'Write down second-order effects ("and then what?") on key decisions.',
    nextStep: 'Review the Advanced roadmap milestones.',
  },
  'Decision Making': {
    name: 'Decision Making',
    meaning: 'Making timely, defensible choices with imperfect information.',
    whyUseful: 'Keeps teams shipping instead of stalling in analysis loops.',
    appliedIn: 'Prioritization, risk management, vendor selection, and leadership.',
    careers: ['Product Manager', 'Operations Lead', 'Business Strategist'],
    improve: 'Log expected outcomes alongside decisions and review 30 days later.',
    nextStep: 'Compare required role skills in Skill Gap Analyzer.',
  },
  'Spatial Reasoning': {
    name: 'Spatial Reasoning',
    meaning: 'Visualizing how structures, layouts, and flows fit together.',
    whyUseful: 'Strengthens interface architecture, diagramming, and systems thinking.',
    appliedIn: 'UI/UX design, frontend layouts, architecture, and data visualization.',
    careers: ['Product Designer', 'Full-Stack Developer', 'Operations Lead'],
    improve: 'Redraw a cluttered screen or workflow as a clean 3-zone diagram.',
    nextStep: 'Open Career Explorer and filter for design-friendly paths.',
  },
  'Adaptability': {
    name: 'Adaptability',
    meaning: 'Adjusting calmly when goals, tools, or schedules change mid-flight.',
    whyUseful: 'Essential across fast-moving teams and evolving AI workflows.',
    appliedIn: 'Startups, consulting, agile delivery, and cross-functional projects.',
    careers: ['Operations Lead', 'Growth Marketer', 'Product Manager'],
    improve: 'Reflect weekly on one unexpected change and how you handled it.',
    nextStep: 'Browse sample entry and hybrid roles in Jobs & Internships.',
  },
  'Algorithms': { name: 'Algorithms', meaning: 'Designing efficient step-by-step procedures.', whyUseful: 'Scales software cleanly as data grows.', appliedIn: 'Backend APIs, search, analytics pipelines.', careers: ['Full-Stack Developer', 'Data Analyst'], improve: 'Practice one array/hash/graph problem twice a week.', nextStep: 'Take the Advanced Software assessment.' },
  'System Design': { name: 'System Design', meaning: 'Structuring reliable, scalable software components.', whyUseful: 'Prevents bottlenecks and cascading outages.', appliedIn: 'Cloud services, APIs, distributed caches.', careers: ['Full-Stack Developer'], improve: 'Diagram one familiar app end-to-end with bottlenecks.', nextStep: 'Complete the roadmap architecture project.' },
  'Debugging': { name: 'Debugging', meaning: 'Systematically isolating and fixing unexpected behavior.', whyUseful: 'Turns outages into fast, repeatable learnings.', appliedIn: 'Production support, testing, code review.', careers: ['Full-Stack Developer', 'Data Analyst'], improve: 'Reproduce bugs with minimal inputs before changing code.', nextStep: 'Run a coding task in Adaptive Assessments.' },
  'Web Fundamentals': { name: 'Web Fundamentals', meaning: 'Mastering HTTP, semantics, accessibility, and browser state.', whyUseful: 'Makes every frontend and API integration dependable.', appliedIn: 'Web apps, responsive design, performance tuning.', careers: ['Full-Stack Developer', 'Product Designer'], improve: 'Build one accessible page without relying on heavy templates.', nextStep: 'Start the Web Foundations roadmap phase.' },
  'Financial Literacy': { name: 'Financial Literacy', meaning: 'Reading unit economics, margins, cash flow, and budgets.', whyUseful: 'Anchors creative and strategic ideas in reality.', appliedIn: 'Pricing, forecasting, startup planning.', careers: ['Business Strategist', 'Product Manager', 'Operations Lead'], improve: 'Calculate LTV, CAC, and break-even for a product you love.', nextStep: 'Open Skill Gap Analyzer for Business Strategist.' },
};

export const CAREERS: Career[] = [
  {
    id: 'fullstack', title: 'Full-Stack Developer', category: 'IT', field: 'software',
    summary: 'Build responsive interfaces, reliable APIs, and data layers that power web products end-to-end.',
    education: 'Computer Science degree, bootcamp, or self-taught portfolio with shipped apps.',
    skills: [{ name: 'Problem Solving', required: 85 }, { name: 'Algorithms', required: 70 }, { name: 'Web Fundamentals', required: 85 }, { name: 'Debugging', required: 80 }, { name: 'System Design', required: 65 }],
    responsibilities: ['Architect clean frontend components and state flows', 'Design RESTful APIs and database schemas', 'Review code, debug production issues, and ship tests'],
    tools: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Git'],
    outlook: 'Strong demand across startups, product teams, and enterprise platforms.',
  },
  {
    id: 'data-analyst', title: 'Data Analyst', category: 'IT', field: 'software',
    summary: 'Transform raw operational data into clear dashboards, trends, and actionable recommendations.',
    education: 'Degree in Analytics, Economics, CS, or equivalent project portfolio.',
    skills: [{ name: 'Analytical Thinking', required: 90 }, { name: 'Logical Thinking', required: 80 }, { name: 'Problem Solving', required: 75 }, { name: 'Communication', required: 75 }, { name: 'Debugging', required: 60 }],
    responsibilities: ['Query and clean messy datasets', 'Build KPI dashboards and cohort reports', 'Present insights that guide product decisions'],
    tools: ['SQL', 'Python', 'Spreadsheets', 'BI Dashboards'],
    outlook: 'High cross-industry demand from fintech to healthcare and retail.',
  },
  {
    id: 'product-designer', title: 'Product Designer', category: 'IT', field: 'software',
    summary: 'Craft intuitive user journeys, wireframes, and cohesive visual systems grounded in research.',
    education: 'Design, HCI, or multidisciplinary background backed by 2–3 case studies.',
    skills: [{ name: 'Creativity', required: 85 }, { name: 'Spatial Reasoning', required: 85 }, { name: 'Observation', required: 80 }, { name: 'Communication', required: 80 }, { name: 'Problem Solving', required: 70 }],
    responsibilities: ['Run user discovery interviews', 'Prototype interactive flows and test usability', 'Maintain clean, accessible design systems'],
    tools: ['Figma', 'Prototyping', 'Design Tokens', 'Usability Testing'],
    outlook: 'Growing need for designers fluent in accessibility and AI workflows.',
  },
  {
    id: 'business-strategist', title: 'Business Strategist', category: 'Non-IT', field: 'business',
    summary: 'Evaluate markets, pricing models, and growth bets to help organizations win long-term.',
    education: 'Business, Economics, Finance, or analytical liberal arts degree.',
    skills: [{ name: 'Strategic Thinking', required: 90 }, { name: 'Analytical Thinking', required: 85 }, { name: 'Financial Literacy', required: 80 }, { name: 'Communication', required: 85 }, { name: 'Decision Making', required: 80 }],
    responsibilities: ['Research competitive landscapes', 'Model revenue and unit-economics scenarios', 'Deliver clear board-ready recommendations'],
    tools: ['Financial Models', 'Slide Decks', 'CRM Analytics', 'Market Research'],
    outlook: 'Consistent demand in consulting, corporate strategy, and venture teams.',
  },
  {
    id: 'product-manager', title: 'Product Manager', category: 'Non-IT', field: 'business',
    summary: 'Connect customer insight, engineering execution, and business outcomes into a clear roadmap.',
    education: 'Flexible degree; valued for communication, empathy, and prioritization track record.',
    skills: [{ name: 'Decision Making', required: 85 }, { name: 'Communication', required: 90 }, { name: 'Strategic Thinking', required: 80 }, { name: 'Problem Solving', required: 80 }, { name: 'Analytical Thinking', required: 75 }],
    responsibilities: ['Prioritize features with measurable goals', 'Align designers, engineers, and stakeholders', 'Track post-launch adoption and iterate'],
    tools: ['Roadmaps', 'Product Analytics', 'User Interviews', 'Docs'],
    outlook: 'Central role bridging technical and non-technical teams.',
  },
  {
    id: 'growth-marketer', title: 'Growth Marketer', category: 'Non-IT', field: 'business',
    summary: 'Design experiments across content, onboarding, and channels to turn attention into loyal users.',
    education: 'Marketing, Communications, Psychology, or hands-on campaign portfolio.',
    skills: [{ name: 'Creativity', required: 85 }, { name: 'Communication', required: 85 }, { name: 'Analytical Thinking', required: 75 }, { name: 'Adaptability', required: 80 }, { name: 'Observation', required: 75 }],
    responsibilities: ['Run rapid messaging and funnel A/B tests', 'Analyze conversion and retention cohorts', 'Coordinate launches across channels'],
    tools: ['Analytics Suites', 'A/B Testing', 'Copywriting', 'Lifecycle Email'],
    outlook: 'High demand for marketers who combine storytelling with data rigor.',
  },
];

export const JOBS: JobListing[] = [
  { id: 'j1', title: 'Frontend Developer Intern', company: 'Northstar Labs', category: 'IT', location: 'Remote', level: 'Internship', type: 'Remote', skills: ['Web Fundamentals', 'Problem Solving', 'Debugging'], summary: 'Help ship accessible React interfaces and refine interactive animations with senior engineers.' },
  { id: 'j2', title: 'Junior Software Engineer', company: 'Meridian Systems', category: 'IT', location: 'Singapore', level: 'Entry', type: 'Hybrid', skills: ['Algorithms', 'Web Fundamentals', 'System Design'], summary: 'Build API integrations and customer workflow features in TypeScript and Python.' },
  { id: 'j3', title: 'Product Data Analyst', company: 'Clearline Health', category: 'IT', location: 'London', level: 'Mid', type: 'Hybrid', skills: ['Analytical Thinking', 'Logical Thinking', 'Communication'], summary: 'Turn product usage funnels into weekly executive insights and retention experiments.' },
  { id: 'j4', title: 'Strategy Associate', company: 'Harbor Advisory', category: 'Non-IT', location: 'New York', level: 'Entry', type: 'On-site', skills: ['Strategic Thinking', 'Financial Literacy', 'Communication'], summary: 'Support market-entry research, competitor benchmarking, and client strategy decks.' },
  { id: 'j5', title: 'Growth Marketing Intern', company: 'Solis Studio', category: 'Non-IT', location: 'Remote', level: 'Internship', type: 'Remote', skills: ['Creativity', 'Communication', 'Adaptability'], summary: 'Craft launch storytelling, assist with A/B headline tests, and track newsletter signups.' },
  { id: 'j6', title: 'Associate Product Manager', company: 'Kestrel Mobility', category: 'Non-IT', location: 'Toronto', level: 'Mid', type: 'Hybrid', skills: ['Decision Making', 'Strategic Thinking', 'Problem Solving'], summary: 'Own onboarding improvements end-to-end alongside design and engineering partners.' },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'Phase 01', title: 'Clarify Your Foundation', duration: 'Weeks 1–2',
    items: [
      { id: 'r1', title: 'Complete your Beginner or Adaptive assessment', type: 'Practice', resource: 'Aurora Assessments' },
      { id: 'r2', title: 'Pick one primary target role in Career Explorer', type: 'Topic', resource: 'Career Explorer' },
      { id: 'r3', title: 'Log top 2 skill gaps and weekly study block', type: 'Practice', resource: 'Skill Gap Analyzer' },
    ],
  },
  {
    phase: 'Phase 02', title: 'Build Core Fluency', duration: 'Weeks 3–5',
    items: [
      { id: 'r4', title: 'Study core principles for your #1 missing skill', type: 'Topic', resource: 'Guided Handbook / Docs' },
      { id: 'r5', title: 'Solve 5 progressive practice prompts', type: 'Practice', resource: 'Adaptive Practice Bank' },
      { id: 'r6', title: 'Publish a concise mini case study or repo', type: 'Project', resource: 'Portfolio Draft' },
    ],
  },
  {
    phase: 'Phase 03', title: 'Demonstrate & Launch', duration: 'Weeks 6–8',
    items: [
      { id: 'r7', title: 'Add measurable outcomes to Resume Builder', type: 'Project', resource: 'Resume Builder' },
      { id: 'r8', title: 'Rehearse 3 interview stories with AI Assistant', type: 'Practice', resource: 'AI Career Assistant' },
      { id: 'r9', title: 'Shortlist 3 matching sample opportunities', type: 'Topic', resource: 'Jobs & Internships' },
    ],
  },
];

export const SUGGESTED_PROMPTS = [
  'Explain my strongest assessment skill',
  'Build a weekly learning roadmap for me',
  'How do I improve my resume bullets?',
  'Help me prepare for my next interview',
  'Which sample jobs fit my target career?',
];
