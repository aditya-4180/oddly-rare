
const CATEGORIES = [
  "Games",
  "Anime",
  "Music",
  "Movies",
  "Animals",
  "Internet culture",
  "Sports",
  "Hobbies",
  "Food & drink"
];

const QUESTION_SCHEMA = {
  type: "OBJECT",
  properties: {
    questions: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          category: { type: "STRING" },
          prompt: { type: "STRING" },
          answers: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                name: { type: "STRING" },
                aliases: {
                  type: "ARRAY",
                  items: { type: "STRING" }
                },
                tier: {
                  type: "INTEGER",
                  minimum: 0,
                  maximum: 6
                }
              },
              required: ["name", "aliases", "tier"]
            }
          }
        },
        required: ["category", "prompt", "answers"]
      }
    }
  },
  required: ["questions"]
};

function cleanQuestion(question, mode, requestedCategory) {
  if (!question || typeof question.prompt !== "string") {
    throw new Error("Invalid question");
  }

  if (!CATEGORIES.includes(question.category)) {
    throw new Error("Invalid category");
  }

  if (mode === "selected" &&
      question.category !== requestedCategory) {
    throw new Error("Question has the wrong category");
  }

  if (!Array.isArray(question.answers) ||
      question.answers.length < 5) {
    throw new Error("Not enough accepted answers");
  }

  const answers = question.answers.map(answer => {
    const tier = Number(answer.tier);

    if (
      typeof answer.name !== "string" ||
      !answer.name.trim() ||
      !Number.isInteger(tier) ||
      tier < 0 ||
      tier > 6
    ) {
      throw new Error("Invalid answer data");
    }

    return {
      name: answer.name.trim(),
      aliases: Array.isArray(answer.aliases)
        ? answer.aliases
            .filter(a => typeof a === "string")
            .map(a => a.trim())
            .filter(Boolean)
            .slice(0, 8)
        : [],
      tier
    };
  });

  return {
    category: question.category,
    prompt: question.prompt.trim(),
    answers
  };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "Gemini API key is not configured."
    });
  }

  try {
    const { mode, category, excludePrompts = [] } = req.body || {};

    if (!["selected", "mystery"].includes(mode)) {
      return res.status(400).json({
        error: "Invalid game mode."
      });
    }

    if (mode === "selected" && !CATEGORIES.includes(category)) {
      return res.status(400).json({
        error: "Invalid category."
      });
    }

    const excluded = Array.isArray(excludePrompts)
      ? excludePrompts
          .filter(p => typeof p === "string")
          .slice(0, 40)
      : [];

    const instructions = `
You generate questions for a free-text rarity discovery game.

Generate EXACTLY five different questions.

Available categories:
${CATEGORIES.join(", ")}

GAME MODE: ${mode}
${mode === "selected"
  ? `Every question MUST belong to ${category}.`
  : `Use at least three different categories. Choose categories randomly from the available categories.`}

Previously used questions (do not repeat):
${excluded.join("\n")}

QUESTION RULES:
- Questions must be clear and objectively answerable.
- Use interesting discovery-style prompts.
- Avoid subjective questions and ambiguous wording.
- Every question must have 7 to 12 accepted answers.
- Every accepted answer must genuinely satisfy its question.
- Include common names and useful aliases.
- Do not invent fictional entities or incorrect facts.
- Give each answer a rarity tier from 0 to 6.

RARITY TIERS:
0 = Basic
1 = Uncommon
2 = Hidden Gem
3 = Underground
4 = Cult Classic
5 = Legendary Find
6 = One of One

Assign tiers according to estimated general familiarity.
Do not pretend these estimates are real community statistics.
Include a sensible spread of common and obscure answers.
Make questions varied and entertaining.
`;

    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

    const endpoint =
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      signal: AbortSignal.timeout(45000),
      body: JSON.stringify({
        contents: [{
          parts: [{ text: instructions }]
        }],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: QUESTION_SCHEMA,
          temperature: 0.9
        }
      })
    });

    if (!response.ok) {
      const details = await response.text();
      console.error("Gemini error:", details);

      return res.status(502).json({
        error: "Question generation service failed."
      });
    }

    const data = await response.json();

    const text = data.candidates?.[0]?.content?.parts
      ?.find(part => part.text)?.text;

    if (!text) {
      throw new Error("Gemini returned an empty response");
    }

    const generated = JSON.parse(text);

    if (
      !Array.isArray(generated.questions) ||
      generated.questions.length !== 5
    ) {
      throw new Error("Invalid question count");
    }

    const questions = generated.questions.map(question =>
      cleanQuestion(question, mode, category)
    );

    if (
      mode === "mystery" &&
      new Set(questions.map(q => q.category)).size < 3
    ) {
      throw new Error("Mystery questions lack category variety");
    }

    return res.status(200).json({
      questions,
      source: "gemini"
    });

  } catch (error) {
    console.error("Question API error:", error);

    return res.status(500).json({
      error: "Could not generate questions. Please try again."
    });
  }
}
