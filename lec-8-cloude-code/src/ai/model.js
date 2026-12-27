import { ChatOpenAI } from "@langchain/openai";
import toolsArray from "./tool.js";

function createModel(apiKey) {
  const model = new ChatOpenAI({
    apiKey: apiKey,
    model: "command-a-plus-05-2026",
    configuration: {
      baseURL: "https://api.cohere.ai/compatibility/v1",
    },
  });
  // return model;
  // return model.bindTools([readFileTool , createFileTool , updateFile]);
  return model.bindTools(toolsArray);
}

export default createModel;
