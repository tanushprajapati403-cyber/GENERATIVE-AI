import dotenv from "dotenv";
dotenv.config();
import { createAgent, tool } from "langchain";
import { ChatGroq } from "@langchain/groq";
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

const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "openai/gpt-oss-120b",
});

const listevents = tool(
    async ({ })=>{
        return await fs.readFile("events.json" ,  "utf-8")
    },
    {
        name:"listEvents",
        description:"List all events in user's calendar",
        schema:z.object({})
    }
)

const agent = createAgent({
  model: model,
  tools: [createEventTool , listevents],
});

const response = await agent.invoke({
  messages: [
    {
      role: "human",
      content:
        "abhe time kya hora haan in  india",
    },
  ],
});

console.log(response);
