import "server-only";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import type { OrderRecord, QuoteRecord } from "./types";

/**
 * KHO DỮ LIỆU DEMO — lưu file JSON trên ổ đĩa máy chủ.
 * ---------------------------------------------------------------
 * Phù hợp chạy thử / máy chủ đơn (VPS). KHÔNG phù hợp môi trường
 * serverless (Vercel, Netlify) vì ổ đĩa không bền vững.
 * Khi lên production: thay các hàm dưới đây bằng DB (PostgreSQL/MySQL…),
 * giữ nguyên chữ ký hàm để không phải sửa API.
 */
const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "data");
const FILES = { quote: "quotes.json", order: "orders.json" } as const;
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");

type Kind = keyof typeof FILES;
type RecordOf<K extends Kind> = K extends "quote" ? QuoteRecord : OrderRecord;

// Hàng đợi ghi tuần tự để tránh ghi đè đồng thời trong cùng tiến trình
let queue: Promise<unknown> = Promise.resolve();
function serial<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn);
  queue = run.catch(() => undefined);
  return run;
}

async function readAll<K extends Kind>(kind: K): Promise<RecordOf<K>[]> {
  try {
    const raw = await fs.readFile(path.join(DATA_DIR, FILES[kind]), "utf8");
    return JSON.parse(raw) as RecordOf<K>[];
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e;
  }
}

async function writeAll<K extends Kind>(kind: K, list: RecordOf<K>[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const file = path.join(DATA_DIR, FILES[kind]);
  const tmp = `${file}.${crypto.randomBytes(4).toString("hex")}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(list, null, 2), "utf8");
  await fs.rename(tmp, file); // ghi nguyên tử
}

const ALPHA = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"; // bỏ 0/O/1/I dễ nhầm
export function makeCode(prefix: "BG" | "DH") {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const bytes = crypto.randomBytes(4);
  const rand = Array.from(bytes, (b) => ALPHA[b % ALPHA.length]).join("");
  return `${prefix}-${ymd}-${rand}`;
}

export async function insert<K extends Kind>(kind: K, rec: RecordOf<K>): Promise<RecordOf<K>> {
  return serial(async () => {
    const list = await readAll(kind);
    while (list.some((r) => r.code === rec.code)) rec.code = makeCode(kind === "quote" ? "BG" : "DH");
    list.push(rec);
    await writeAll(kind, list);
    // Đọc lại để xác minh đã lưu thật trước khi trả về thành công
    const check = await readAll(kind);
    const saved = check.find((r) => r.code === rec.code);
    if (!saved) throw new Error("Xác minh lưu dữ liệu thất bại");
    return saved;
  });
}

export async function list<K extends Kind>(kind: K): Promise<RecordOf<K>[]> {
  const all = await readAll(kind);
  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function findByCode(code: string) {
  const c = code.trim().toUpperCase();
  const kind: Kind | null = c.startsWith("BG-") ? "quote" : c.startsWith("DH-") ? "order" : null;
  if (!kind) return null;
  const all = await readAll(kind);
  return all.find((r) => r.code === c) ?? null;
}

export async function updateStatus(code: string, status: string, note?: string) {
  const c = code.trim().toUpperCase();
  const kind: Kind = c.startsWith("BG-") ? "quote" : "order";
  return serial(async () => {
    const all = await readAll(kind);
    const rec = all.find((r) => r.code === c);
    if (!rec) return null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (rec as any).status = status;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (rec.history as any[]).push({ at: new Date().toISOString(), status, note });
    await writeAll(kind, all);
    return rec;
  });
}
