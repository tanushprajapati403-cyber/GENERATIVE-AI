import dotenv from "dotenv";
dotenv.config();
import { ChatGroq } from "@langchain/groq";
import { createEventTool, listEvents } from "./tool.js";
import { createAgent } from "langchain";

const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "openai/gpt-oss-120b",
});

const agent = createAgent({
  model: model,
  tools: [createEventTool, listEvents],
});

const stream = await agent.stream(
  {
    messages: [
      {
        role: "user",
        content: "show me all the events",
      },
    ],
  },
  {
    streamMode: ["messages", "values"],
  },
);

for await (const [streamMode, chunk] of stream) {
  if (streamMode === "messages") {
    process.stdout.write(chunk[0].content);
  }

  if (streamMode === "values") {
    console.log("[Values]");
    console.log(chunk);
  }
}
