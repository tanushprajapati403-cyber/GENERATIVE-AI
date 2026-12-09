import dotenv from "dotenv";
dotenv.config();
import { ChatGroq } from "@langchain/groq";
import { tool, createAgent } from "langchain";
import fs from "fs/promises";
import * as z from "zod";

const events = JSON.parse((await fs.readFile("events.json", "utf-8")) || "[]");

const createEventTool = tool(
  async ({ date, description }) => {
    events.push({ date, description });
    await fs.writeFile("events.json", JSON.stringify(events));
    return "event created successfully";
  },
  {
    name: "createEventTool",
    description: "Create a new event in the user's calendar",
    schema: z.object({
      date: z.string(),
      description: z.string(),
    }),
  },
);

//model Groq ke zariye LLM connect karta hai.
const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "openai/gpt-oss-120b",
});

//createAgent model aur tools ko jorta hai taaki model khud decide kar sake ki kab kisi tool ko call karna hai.
const agent = createAgent({
  model: model,
  tools: [createEventTool],
});

const response = await agent.invoke({
  messages: [
    {
      role: "human",
      content:
        "create a new event on 5th dec 2026, the event is on hactober fest",
    },
  ],
});

console.log(response);
