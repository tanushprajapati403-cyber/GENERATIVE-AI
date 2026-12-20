#!/usr/bin/env node
import graph from "./ai/graph.js";
import { ensureConfigFile, getApiKey } from "./utils/config.utils.js";
import rl from "./utils/rl.utils.js";
import { HumanMessage } from "langchain";

await ensureConfigFile();
await getApiKey();

let messages = [];

while (true) {
  const userInput = await rl.question("Enter your input: ");

  const response = await graph.invoke({
    messages: [...messages, new HumanMessage(userInput)],
  });

  messages = response.messages;
}





// these code are distribute other folder section like config , constant , model , rl:-

// import { ChatOpenAI } from "@langchain/openai";
// import axios from "axios";
// import fs from "fs/promises";
// import { homedir } from "node:os";
// import path from "path";
// import readline from "readline/promises";

// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout,
// });

// //env file alag se banaa code bases:-
// const homeDir = homedir();
// const configDir = path.join(homeDir, "quickbot");
// const configFile = path.join(configDir, "config.json");

// async function checkApiKey(apiKey) {
//   try {
//     const response = await axios.get("https://api.cohere.com/v1/models", {
//       headers: {
//         Authorization: `Bearer ${apiKey}`,
//       },
//     });
//     return true;
//   } catch (error) {
//     if (error.statusCode == 401) {
//       return false;
//     }
//   }
// }

// // is config directory exists
// try {
//   await fs.access(configDir);
// } catch (error) {
//   await fs.mkdir(configDir);
// }

// try {
//   await fs.access(configFile);
// } catch (error) {
//   await fs.writeFile(configFile, JSON.stringify({}));
// }

// const config = JSON.parse(await fs.readFile(configFile, "utf-8")); //file ka text padhkar use JavaScript object mein convert karta hai.

// while (!(await checkApiKey(config.apiKey))) {
//   const apiKey = await rl.question("Enter your API key: ");
//   config.apiKey = apiKey.trim();
//   await fs.writeFile(configFile, JSON.stringify(config, null, 2));
// }

// const model = new ChatOpenAI({
//   apiKey:config.apiKey,
//   model:"command-a-plus-05-2026",
//   configuration:{
//    baseURL:"https://api.cohere.ai/compatibility/v1",
//   },
// })

// const response = await model.invoke("hello");

// console.log(response);
