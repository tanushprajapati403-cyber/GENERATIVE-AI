import { tool } from "langchain";
import * as z from "zod";
import fs from "fs/promises";

export const readFileTool = tool(
  async ({ filePath }) => {
    try {
      const content = await fs.readFile(filePath, "utf-8");
      return `Content of ${filePath}:\n${content}`;
    } catch (error) {
      return `Failed to read file at ${filePath}:${error.message}`;
    }
  },
  {
    name: "read_file",
    description: "Reads the content of a file given its file path",
    schema: z.object({
      filePath: z.string().describe("The path to the file to read"),
    }),
  },
);

export const createFileTool = tool(
  async ({ files }) => {
    try {
      const result = await Promise.all(
        files.map(async ({ filePath, content }) => {
          await fs.writeFile(filePath, content, "utf-8");
          return `Successfully created file at ${filePath}`;
        }),
      );
      return JSON.stringify(result);
    } catch (error) {
      return `Failed to create file at ${filePath}:${error.message}`;
    }
  },
  {
    name: "create_file",
    description: "Creates a new file with the specified content",
    schema: z.object({
      filePath: z.string().describe("The path to the file to create"),
      content: z.string().describe("The content to write to the file"),
    }),
  },
);

export const updateFileTool = tool(
  async ({ edits }) => {
    try {
      const result = await Promise.all(
        edits.map(async ({ filePath, oldContent, newContent }) => {
          const fileContent = await fs.writeFile(filePath, "utf-8");
          const updatedContent = fileContent.replace(oldContent, newContent);
          await fs.writeFile(filePath, updatedContent, "utf-8");
          return `file updated at ${filePath}`;
        }),
      );
    } catch (error) {
      return `Failed to update file at ${filePath}:${error.message}`;
    }
  },
  {
    name: "update_file",
    description: "Updates multiple files with the specified edits",
    schema: z.object({
      filePath: z.string().describe("The path to the file to update"),
      oldContent: z
        .string()
        .describe("The old content of the file that should be replaced"),
      newContent: z
        .string()
        .describe("The new content to replace the old content with"),
    }),
  },
);

export const listFilesTool = tool(
  async ({}) => {
    try {
      const files = await fs.readdir(".");
      return files.join("\n");
    } catch (error) {
      return `Failed to list files in directory at ${directoryPath}:${error.message}`;
    }
  },
  {
    name: "list_files",
    description: "Lists all files in a specified directory",
    schema: z.object({}),
  },
);

export default [readFileTool, createFileTool, updateFileTool, listFilesTool];
//human in loop , evals , cardiols
