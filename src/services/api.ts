// BACKEND INTEGRATION POINT: Replace all functions below with real REST/GraphQL API calls.

export interface RunResult {
  passed: boolean;
  output: string;
  runtimeMs: number;
}

// Simulated code execution until backend connects a secure sandbox runner
export async function runCodeMock(code: string, expectedHint: string, isSubmit = false): Promise<RunResult> {
  await new Promise((r) => setTimeout(r, isSubmit ? 650 : 420));
  const clean = code.trim();
  if (clean.length < 18) {
    return {
      passed: false,
      output: 'Simulated runner error: Please write a complete solution before running.',
      runtimeMs: 12,
    };
  }
  const hasLogic = /(return|print|console\.log|def |function |for |if )/.test(clean);
  if (!hasLogic) {
    return {
      passed: false,
      output: 'Simulated output: No return or print statement detected. Check the sample format.',
      runtimeMs: 19,
    };
  }
  return {
    passed: true,
    output: isSubmit
      ? `Simulated evaluation: All sample checks passed.\nExpected: ${expectedHint}`
      : `Simulated stdout:\n${expectedHint}\n\nNote: Sample runner output — backend sandbox will execute code for real.`,
    runtimeMs: 38,
  };
}

// Simulated practical case evaluation for non-IT tasks
export async function evaluateCaseMock(answer: string, keywords: string[]): Promise<RunResult> {
  await new Promise((r) => setTimeout(r, 500));
  const lower = answer.toLowerCase();
  const hits = keywords.filter((k) => lower.includes(k.toLowerCase()));
  const words = answer.trim().split(/\s+/).filter(Boolean).length;
  if (words < 10) {
    return {
      passed: false,
      output: 'Add a bit more detail (at least 10 words) outlining your reasoning and next step.',
      runtimeMs: 15,
    };
  }
  const passed = hits.length >= 1 || words >= 25;
  return {
    passed,
    output: passed
      ? `Simulated review: Clear structured response. Highlighted concepts: ${hits.length ? hits.join(', ') : 'practical reasoning'}.`
      : `Simulated review: Good start — consider addressing concepts like: ${keywords.slice(0, 3).join(', ')}.`,
    runtimeMs: 28,
  };
}

// Simulated AI Career Assistant reply
export async function askAssistantMock(prompt: string, topSkill?: string, targetCareer?: string): Promise<string> {
  await new Promise((r) => setTimeout(r, 600));
  const q = prompt.toLowerCase();
  const skill = topSkill || 'Logical Thinking';
  const career = targetCareer || 'Full-Stack Developer';

  if (q.includes('result') || q.includes('skill') || q.includes('strength')) {
    return `Sample response: Your strongest demonstrated skill is ${skill}. Pair it with structured communication and one practical portfolio project to stand out for roles like ${career}.`;
  }
  if (q.includes('roadmap') || q.includes('learn') || q.includes('gap')) {
    return `Sample response: To move toward ${career}, focus on 3 weekly blocks: (1) core fundamentals, (2) one small guided build, and (3) reviewing gaps in your Skill Gap Analyzer. Mark activities complete as you go.`;
  }
  if (q.includes('resume') || q.includes('cv')) {
    return `Sample response: Lead each project bullet with the problem solved, the tool used, and a measurable outcome. Use the Resume Builder to showcase your ${skill} strength right near the top.`;
  }
  if (q.includes('interview')) {
    return `Sample response: Prepare 3 concise stories using Situation → Action → Result. Expect one problem-solving prompt testing ${skill} and one question about how you learn unfamiliar tools.`;
  }
  if (q.includes('job') || q.includes('intern') || q.includes('transition')) {
    return `Sample response: Start with sample listings matching ${career} in the Jobs & Internships page. Filter by your current level and tailor two resume bullets to each role's required skills.`;
  }
  return `Sample response: Based on your interest in ${career}, keep building momentum with an adaptive assessment, then compare your scores inside Skill Gap Analyzer to pick your next weekly milestone.`;
}
