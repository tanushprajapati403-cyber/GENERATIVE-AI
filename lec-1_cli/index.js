import dotenv from "dotenv";
dotenv.config();
import { ChatGroq } from "@langchain/groq";
import fs from "fs/promises";

const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "qwen/qwen3.8-27b",
});

//NORMAL RESPONE JO BHE QUESTION HO TERMINAL MEIN ANSWER
// const response = await model.invoke("what do i like?");
// console.log("Ai response :-" , response.content);

//USER KA INPUT VARIABLE KE DUARA LEKAR AI GIVES ANSWER AND STORE THE MESSAGE ARRAY(messages.json)
const message = JSON.parse(await fs.readFile("./messages.json"));
const UserInput = "what is the capital of mexico";

console.log("UserInput :- ", UserInput);

message.push({
  role: "user",
  content: UserInput,
});

await fs.writeFile("./messages.json", JSON.stringify(message));
const response = await model.invoke(message);

console.log("assistant(AI) :- ", response.content);

message.push({
  role: "assistant",
  content: response.content,
});

await fs.writeFile("./messages.json", JSON.stringify(message));

// ess mein ek error hain ke (node index.js) ess se run karoge too hee terminal assitent output ayega or messages.json mein mein show hoga
//agar aap (npx nodemon) ka use karte haain too loop banega loop na baanae ke liye tumhe ye command likh na hoga (npx nodemon --ignore messages.json index.js)
//lekin fir bhe assitence ka kuch nahii aye nodemon se fir bhe bass restart ho gi file basss.
