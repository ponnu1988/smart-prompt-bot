require("dotenv").config();
const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const client = new OpenAI({
  apiKey: process.env.FUTUREX_API_KEY,
  baseURL: "https://api.futurexailab.com/v1"
});

// SMART PROMPT DESIGNER
function createSmartPrompts(task) {
  return {
    basic: `Answer the following task:\n${task}`,
    advanced: `
You are an expert AI assistant.
Follow these steps:
1. Understand the task deeply
2. Explain reasoning clearly
3. Give a final concise answer

Task:
${task}
`
  };
}

// COMPARE OUTPUTS
app.post("/compare", async (req, res) => {
  try {
    const task = req.body.task;
    if (!task) {
      return res.json({ error: "Task is required" });
    }

    const prompts = createSmartPrompts(task);

    const basicResponse = await client.responses.create({
      model: "gpt-5-mini",
      input: prompts.basic
    });

    const advancedResponse = await client.responses.create({
      model: "gpt-5-mini",
      input: prompts.advanced
    });

    res.json({
      basic_prompt: prompts.basic,
      advanced_prompt: prompts.advanced,
      basic_output: basicResponse.output_text,
      advanced_output: advancedResponse.output_text
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI comparison failed" });
  }
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

