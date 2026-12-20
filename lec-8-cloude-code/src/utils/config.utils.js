import fs from "fs/promises";
import { CONFIG_DIR_PATH, CONFIG_FILE_PATH } from "./constant.utils.js";
import axios from "axios";
import rl from "./rl.utils.js";

// is config directory exists
// Check karta hai ki quickbot/config.json exist karta han ke nahi
export async function ensureConfigFile() {
  try {
    await fs.access(CONFIG_DIR_PATH);
  } catch (error) {
    await fs.mkdir(CONFIG_DIR_PATH, { recursive: true });
  }

  try {
    await fs.access(CONFIG_FILE_PATH);
  } catch (error) {
    await fs.writeFile(CONFIG_FILE_PATH, JSON.stringify({}));
  }
}

//config.json ko padh kar JS object mein return karta hai.
export async function readConfigFile() {
  const data = await fs.readFile(CONFIG_FILE_PATH, "utf-8");
  return JSON.parse(data);
}

//Cohere ke /v1/models endpoint ko GET request bhej kar key verify karta hai.
async function checkApiKey(apiKey) {
  try {
    const response = await axios.get("https://api.cohere.com/v1/models", {
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
    });
    return true;
  } catch (error) {
    if (error.statusCode == 401) {
      return false;
    }
  }
}

//Agar key missing ya invalid ho to while loop se user se key maang kar save karta hai.
export async function getApiKey() {
  const config = await readConfigFile();

  while (!config.apiKey || !(await checkApiKey(config.apiKey))) {
    const apiKey = await rl.question("Enter your API key: ");
    config.apiKey = apiKey.trim();
    await fs.writeFile(CONFIG_FILE_PATH , JSON.stringify(config));
  }

  return config.apiKey;
}
