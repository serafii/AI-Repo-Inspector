import { exec } from "node:child_process";
import type { ValidationResult } from "./types.js";

const VALIDATION_TIMEOUT_MS = 60_000;

export function runValidation(
  command: string,
  cwd: string,
): Promise<ValidationResult> {
  return new Promise((resolve) => {
    exec(
      command,
      { cwd, timeout: VALIDATION_TIMEOUT_MS },
      (error, stdout, stderr) => {
        if (error) {
          const output = stdout + stderr;
          const timeoutMessage = `Validation timed out after ${VALIDATION_TIMEOUT_MS}ms.`;
          resolve({
            command,
            status: "failed",
            output: error.killed
              ? `${output}\n${timeoutMessage}`
              : output || error.message,
          });

          return;
        }
        resolve({ command, status: "passed", output: stdout || stderr });
      },
    );
  });
}
export async function runValidations(
  commands: string[],
  cwd: string,
): Promise<ValidationResult[]> {
  const results: ValidationResult[] = [];
  for (const command of commands) {
    results.push(await runValidation(command, cwd));
  }
  return results;
}
