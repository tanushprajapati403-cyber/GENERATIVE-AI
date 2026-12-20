import { homedir } from "node:os";
import path from "node:path";

//env file alag se banaa code bases:-
export const HOME_DIR_PATH = homedir();
export const CONFIG_DIR_PATH = path.join(HOME_DIR_PATH, "quickbot");
export const CONFIG_FILE_PATH = path.join(CONFIG_DIR_PATH, "config.json");


// const homeDir = homedir();
// const configDir = path.join(homeDir, "quickbot");
// const configFile = path.join(configDir, "config.json");