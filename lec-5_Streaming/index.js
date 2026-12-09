// server send event
import dotenv from "dotenv";
dotenv.config();
import { ChatGroq } from "@langchain/groq";
import { createEventTool, listevents } from "./tool.js";
import { createAgent } from "langchain";

const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "openai/gpt-oss-120b",
});

// const stream = await model.stream("Write an eassy on INDIA");

// for await (const token of stream) {
//   process.stdout.write(token.content);
// }

const agent = createAgent({
  model: model,
  tools: [createEventTool, listevents],
});

const stream = await agent.stream(
    {
        messages: [
            {
                role: "user",
                content: "Write an essay on INDIA."
            }
        ]
    },
    {
        streamMode: "messages"
    }
)

for await (const [ token, metadata ] of stream) {
    // console.log(token);
    // console.log(metadata);
    process.stdout.write(token.content);
}