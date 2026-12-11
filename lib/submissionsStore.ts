import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";

export interface StoredSubmission {
  id: string;
  referenceId: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  source: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  webhookStatus: "sent" | "failed" | "not_configured";
  webhookHttpStatus?: number;
  submittedAt: string;
}

const MAX_ITEMS = 2000;
let writeQueue: Promise<void> = Promise.resolve();

function getDataFilePath(): string {
  if (process.env.SUBMISSIONS_FILE_PATH?.trim()) {
    return path.resolve(process.env.SUBMISSIONS_FILE_PATH.trim());
  }
  return path.join(process.cwd(), "data", "submissions.json");
}

async function resolveWritableFile(): Promise<string> {
  const preferred = getDataFilePath();
  try {
    await fs.mkdir(path.dirname(preferred), { recursive: true });
    return preferred;
  } catch {
    const fallback = path.join(os.tmpdir(), "globalnavimumbai-submissions.json");
    await fs.mkdir(path.dirname(fallback), { recursive: true });
    return fallback;
  }
}

export async function readSubmissions(): Promise<StoredSubmission[]> {
  const filePath = await resolveWritableFile();
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredSubmission[]) : [];
  } catch {
    return [];
  }
}

async function writeSubmissions(items: StoredSubmission[]): Promise<void> {
  const filePath = await resolveWritableFile();
  const trimmed = items.slice(0, MAX_ITEMS);
  await fs.writeFile(filePath, JSON.stringify(trimmed, null, 2), "utf8");
}

export function enqueueSubmission(entry: StoredSubmission): Promise<void> {
  writeQueue = writeQueue.then(async () => {
    const existing = await readSubmissions();
    await writeSubmissions([entry, ...existing]);
  });
  return writeQueue;
}

export function updateSubmissionWebhook(
  id: string,
  webhookStatus: StoredSubmission["webhookStatus"],
  webhookHttpStatus?: number
): Promise<void> {
  writeQueue = writeQueue.then(async () => {
    const existing = await readSubmissions();
    const updated = existing.map((item) =>
      item.id === id ? { ...item, webhookStatus, webhookHttpStatus } : item
    );
    await writeSubmissions(updated);
  });
  return writeQueue;
}

export function deleteSubmissionById(id: string): Promise<boolean> {
  let removed = false;
  writeQueue = writeQueue.then(async () => {
    const existing = await readSubmissions();
    const next = existing.filter((item) => item.id !== id);
    removed = next.length !== existing.length;
    if (removed) {
      await writeSubmissions(next);
    }
  });
  return writeQueue.then(() => removed);
}

export function clearAllSubmissions(): Promise<void> {
  writeQueue = writeQueue.then(async () => {
    await writeSubmissions([]);
  });
  return writeQueue;
}
