import { tool } from "langchain";
import fs from "fs/promises";
import * as z from "zod";

const events = JSON.parse(await fs.readFile("./events.json", "utf-8"));

export const createEventTool = tool(
  async ({ date, discription }) => {
    events.push({ date, discription });
    await fs.writeFile("./events.json", JSON.stringify(events));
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

export const listevents = tool(
  async ({}) => {
    return await fs.readFile("events.json", "utf-8");
  },
  {
    name: "listEvents",
    description: "List all events in user's calendar",
    schema: z.object({}),
  },
);
