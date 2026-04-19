import { createClient } from '@insforge/sdk';
import type { ResumeData, Skill } from '@/types';
import type { SSEEvent, PipelineStepId } from '@/types/aiTailor';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const enc = new TextEncoder();

function send(controller: ReadableStreamDefaultController, event: SSEEvent) {
  try {
    controller.enqueue(enc.encode(`data: ${JSON.stringify(event)}\n\n`));
  } catch {
    // client disconnected
  }
}

function stepStart(controller: ReadableStreamDefaultController, stepId: PipelineStepId) {
  send(controller, { type: 'step_start', stepId });
}

function stepDone(controller: ReadableStreamDefaultController, stepId: PipelineStepId, detail?: string, score?: number) {
  send(controller, { type: 'step_done', stepId, detail, score });
}

function stepError(controller: ReadableStreamDefaultController, stepId: PipelineStepId, detail: string) {
  send(controller, { type: 'step_error', stepId, detail });
}

// ─── Tavily Web Search ────────────────────────────────────────────────────────
async function tavilySearch(companyName: string, role: string): Promise<string> {
  const apiKey = process.env.TAVILY_API_KEY;
  if (!apiKey) return '';

  const res = await fetch('https://api.tavily.com/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      api_key: apiKey,
      query: `${companyName} company culture values tech stack ${role} hiring 2025`,
      search_depth: 'basic',
      max_results: 5,
      include_answer: true,
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) return '';

  const json = await res.json();
  const snippets: string[] = [];
  if (json.answer) snippets.push(json.answer);
  for (const r of (json.results ?? []).slice(0, 5)) {
    if (r.content) snippets.push(String(r.content).slice(0, 500));
  }
  return snippets.join('\n\n').slice(0, 3000);
}

// ─── Gemini Research Analysis ─────────────────────────────────────────────────
async function analyzeCompanyWithGemini(
  client: InsForgeClient,
  companyName: string,
  role: string,
  rawWebData: string,
): Promise<string> {
  const prompt = rawWebData
    ? `You are a career research analyst. Analyze the following web data about ${companyName} and extract the most useful insights for someone applying for a ${role} position.

RAW WEB DATA:
${rawWebData}

Extract and summarize (in 200 words max):
1. Company culture and values relevant to the role
2. Key technologies / tools they use
3. What they look for in candidates for similar roles
4. Any notable achievements, products, or differentiators

Be concise and factual. Output plain text only.`
    : `You are a career research analyst. Provide a brief (150 words max) overview of ${companyName} focusing on:
1. What the company does and their tech focus
2. Culture and values typically associated with them
3. What skills matter for a ${role} role there

Be concise and factual based on your knowledge. Output plain text only.`;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const resp = await (client.ai.chat.completions as any).create({
    model: RESEARCH_MODEL,
    maxTokens: 512,
    messages: [{ role: 'user', content: prompt }],
  });

  const content: string = resp.choices?.[0]?.message?.content ?? resp.text ?? rawWebData;
  return content.trim();
}

// ─── Combined Research Pipeline ───────────────────────────────────────────────
async function researchCompany(client: InsForgeClient, companyName: string, role: string): Promise<string> {
  const rawWebData = await tavilySearch(companyName, role);
  return analyzeCompanyWithGemini(client, companyName, role, rawWebData);
}

// ─── Prompt Builders ─────────────────────────────────────────────────────────
function buildTailoringPrompt(
  resumeData: ResumeData,
  companyName: string,
  role: string,
  jobDescription: string,
  companyContext: string,
): string {
  const resumeSlice = {
    summary: resumeData.summary,
    experience: resumeData.experience.map((e) => ({
      id: e.id,
      company: e.company,
      position: e.position,
      description: e.description,
    })),
    skills: resumeData.skills.map((s) => ({
      id: s.id,
      name: s.name,
      level: s.level,
      category: s.category,
    })),
    projects: resumeData.projects.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description,
    })),
  };

  return `You are an expert resume writer. Tailor the following resume for a specific job application.

TARGET ROLE: ${role}
TARGET COMPANY: ${companyName}
${companyContext ? `\nCOMPANY CONTEXT:\n${companyContext}\n` : ''}
JOB DESCRIPTION:
${jobDescription}

CURRENT RESUME DATA (JSON):
${JSON.stringify(resumeSlice, null, 2)}

INSTRUCTIONS:
1. Rewrite "summary" (2–3 sentences) to directly address the role at ${companyName}. Use keywords from the JD naturally.
2. Update each experience "description" — keep bullet structure (lines starting with •). Add JD-relevant keywords where truthful. Do NOT invent accomplishments or fabricate metrics.
3. Reorder "skills" array to front-load skills most relevant to the JD first. Do not add or remove skills.
4. Update each project "description" to emphasize aspects most relevant to the role. Keep it truthful.

CRITICAL RULES:
- Return ONLY a valid JSON object with exactly these keys: "summary", "experience", "skills", "projects"
- "experience" is an array of objects with ONLY { id, description }
- "skills" is the FULL reordered array of { id, name, level, category } — same length as input
- "projects" is an array of objects with ONLY { id, description }
- Preserve ALL original IDs exactly as given
- Do NOT change personal info, education, certifications, or languages
- Do NOT wrap JSON in markdown code fences
- Output ONLY raw JSON, nothing else

EXAMPLE OUTPUT FORMAT:
{"summary":"...","experience":[{"id":"abc123","description":"• Led...\\n• Built..."}],"skills":[{"id":"def456","name":"React","level":"Expert","category":"Frontend"}],"projects":[{"id":"ghi789","description":"Built a..."}]}`;
}

function buildScoringPrompt(
  tailoredData: ResumeData,
  jobDescription: string,
  role: string,
): string {
  return `You are an ATS (Applicant Tracking System) and hiring manager expert.

Score this tailored resume for the following role on a scale of 0–100.

ROLE: ${role}

JOB DESCRIPTION:
${jobDescription.slice(0, 1500)}

RESUME SUMMARY:
${tailoredData.summary}

TOP SKILLS: ${tailoredData.skills.slice(0, 8).map((s) => s.name).join(', ')}

EXPERIENCE DESCRIPTIONS:
${tailoredData.experience
  .slice(0, 3)
  .map((e) => `${e.position} at ${e.company}:\n${e.description}`)
  .join('\n\n')}

Scoring criteria:
- Keyword alignment with JD (40 points)
- Quantified achievements present (25 points)
- Role-specific summary quality (20 points)
- Skills relevance ordering (15 points)

Respond with ONLY a single integer between 0 and 100. No explanation. No other text.`;
}

// ─── JSON Parser ──────────────────────────────────────────────────────────────
function parseTailoredJSON(text: string, fallback: ResumeData): ResumeData {
  try {
    const cleaned = text
      .replace(/^```(?:json)?\s*/im, '')
      .replace(/\s*```$/m, '')
      .trim();
    const parsed = JSON.parse(cleaned);

    return {
      ...fallback,
      summary: typeof parsed.summary === 'string' ? parsed.summary : fallback.summary,
      experience: fallback.experience.map((exp) => {
        const match = (parsed.experience as { id: string; description: string }[] | undefined)?.find(
          (e) => e.id === exp.id
        );
        return match ? { ...exp, description: match.description ?? exp.description } : exp;
      }),
      skills:
        Array.isArray(parsed.skills) && parsed.skills.length === fallback.skills.length
          ? (parsed.skills as Skill[]).map((s, i) => ({ ...fallback.skills[i], ...s }))
          : fallback.skills,
      projects: fallback.projects.map((proj) => {
        const match = (parsed.projects as { id: string; description: string }[] | undefined)?.find(
          (p) => p.id === proj.id
        );
        return match ? { ...proj, description: match.description ?? proj.description } : proj;
      }),
    };
  } catch {
    return fallback;
  }
}

// ─── InsForge Model Gateway Client ───────────────────────────────────────────
// Model IDs use provider/model.version format (dots, not dashes)
const TAILOR_MODEL = process.env.INSFORGE_TAILOR_MODEL ?? 'anthropic/claude-sonnet-4.6';
const RESEARCH_MODEL = process.env.INSFORGE_RESEARCH_MODEL ?? 'google/gemini-3-pro-image-preview';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type InsForgeClient = ReturnType<typeof createClient>;

function createInsForgeClient(): InsForgeClient {
  return createClient({
    baseUrl: process.env.INSFORGE_API_BASE_URL ?? 'https://rme548ii.ap-southeast.insforge.app',
    edgeFunctionToken: process.env.INSFORGE_API_KEY ?? '',
  });
}

// ─── AI Calls (Claude Sonnet 4.6) ────────────────────────────────────────────
async function tailorResume(
  client: InsForgeClient,
  resumeData: ResumeData,
  companyName: string,
  role: string,
  jobDescription: string,
  companyContext: string,
): Promise<ResumeData> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const resp = await (client.ai.chat.completions as any).create({
    model: TAILOR_MODEL,
    maxTokens: 4096,
    messages: [
      { role: 'user', content: buildTailoringPrompt(resumeData, companyName, role, jobDescription, companyContext) },
    ],
  });
  // InsForge SDK wraps response in OpenAI-compatible format
  const text: string = resp.choices?.[0]?.message?.content ?? resp.text ?? '';
  return parseTailoredJSON(text, resumeData);
}

async function scoreResume(
  client: InsForgeClient,
  tailoredData: ResumeData,
  jobDescription: string,
  role: string,
): Promise<number> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const resp = await (client.ai.chat.completions as any).create({
    model: TAILOR_MODEL,
    maxTokens: 64,
    messages: [{ role: 'user', content: buildScoringPrompt(tailoredData, jobDescription, role) }],
  });
  const text: string = resp.choices?.[0]?.message?.content ?? resp.text ?? '0';
  const match = text.match(/\b(\d{1,3})\b/);
  return Math.min(100, Math.max(0, match ? parseInt(match[1], 10) : 50));
}

// ─── Route Handler ────────────────────────────────────────────────────────────
export async function POST(request: Request) {
  const { resumeData, companyName, role, jobDescription } = await request.json();

  const stream = new ReadableStream({
    async start(controller) {
      const client = createInsForgeClient();

      try {
        // Step 1: Company Research (Tavily → Gemini 3.1 Pro analysis)
        stepStart(controller, 'research');
        let companyContext = '';
        try {
          companyContext = await researchCompany(client, companyName, role);
          stepDone(
            controller,
            'research',
            companyContext ? `Gemini analyzed ${companyName}` : 'Proceeding without web data'
          );
        } catch {
          stepError(controller, 'research', 'Research unavailable — continuing without company context');
        }

        // Step 2: Resume Tailoring
        stepStart(controller, 'tailoring');
        let tailoredData: ResumeData;
        try {
          tailoredData = await tailorResume(client, resumeData, companyName, role, jobDescription, companyContext);
          stepDone(controller, 'tailoring', `Tailored for ${role} at ${companyName}`);
        } catch (err) {
          stepError(controller, 'tailoring', String(err));
          send(controller, { type: 'fatal_error', error: 'Tailoring failed. Check your INSFORGE_API_KEY in .env.local.' });
          return; // finally block closes controller
        }

        // Step 3: Quality Scoring
        stepStart(controller, 'scoring');
        let score = 0;
        try {
          score = await scoreResume(client, tailoredData, jobDescription, role);
          stepDone(controller, 'scoring', `Score: ${score}/100`, score);
        } catch {
          stepError(controller, 'scoring', 'Scoring failed — running improvement anyway');
          score = 0;
        }

        // Step 4: Auto-Improvement
        if (score < 85) {
          stepStart(controller, 'improvement');
          try {
            tailoredData = await tailorResume(client, tailoredData, companyName, role, jobDescription, companyContext);
            stepDone(controller, 'improvement', `Re-tailored (initial score was ${score}/100)`);
          } catch {
            stepError(controller, 'improvement', 'Improvement failed — using first version');
          }
        } else {
          stepDone(controller, 'improvement', `Score ${score}/100 — no improvement needed`);
        }

        send(controller, { type: 'result', tailoredData });
        send(controller, { type: 'done' });
      } catch (err) {
        send(controller, { type: 'fatal_error', error: String(err) });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
      Connection: 'keep-alive',
    },
  });
}
