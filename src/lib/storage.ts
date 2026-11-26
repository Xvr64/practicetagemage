import { DEFAULT_STARTER_ORDER } from "@/data/skills";
import { createInitialFreeFeedState, normalizeFreeFeedState } from "@/lib/feed";
import type { DurationBudget, UserState } from "@/types/domain";

export const STORAGE_KEY = "declic:state:v1";

export function createInitialUserState(): UserState {
  return {
    schemaVersion: 1,
    attempts: [],
    reviewedErrorQuestionIds: [],
    starterOrder: [...DEFAULT_STARTER_ORDER],
    preferredMinutes: 10,
    activeTraining: null,
    activeExam: null,
    completedExams: [],
    freeFeed: createInitialFreeFeedState(),
    updatedAt: new Date().toISOString(),
  };
}

let memoryCache: UserState | null = null;

export function loadUserState(): UserState {
  if (typeof window === "undefined") {
    return createInitialUserState();
  }
  if (memoryCache) return memoryCache;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      memoryCache = createInitialUserState();
      return memoryCache;
    }
    const parsed = validateUserState(JSON.parse(raw));
    memoryCache = parsed ?? createInitialUserState();
    return memoryCache;
  } catch {
    memoryCache = createInitialUserState();
    return memoryCache;
  }
}

export function saveUserState(state: UserState): void {
  const stamped: UserState = {
    ...state,
    updatedAt: new Date().toISOString(),
  };
  memoryCache = stamped;
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stamped));
  } catch {
    // Storage quota or private mode fallback: keep in memory
  }
}

export function clearUserState(): UserState {
  const fresh = createInitialUserState();
  memoryCache = fresh;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }
  return fresh;
}

export function validateUserState(input: unknown): UserState | null {
  if (!input || typeof input !== "object") return null;
  const obj = input as Record<string, unknown>;
  if (obj.schemaVersion !== 1) return null;
  if (!Array.isArray(obj.attempts)) return null;

  const validMinutes: DurationBudget =
    obj.preferredMinutes === 5 ||
    obj.preferredMinutes === 10 ||
    obj.preferredMinutes === 20
      ? obj.preferredMinutes
      : 10;

  const starterOrderRaw = Array.isArray(obj.starterOrder)
    ? obj.starterOrder.filter(
        (n): n is 1 | 2 | 3 | 4 | 5 =>
          typeof n === "number" && [1, 2, 3, 4, 5].includes(n),
      )
    : [];
  const starterOrder: Array<1 | 2 | 3 | 4 | 5> =
    starterOrderRaw.length === 5 && new Set(starterOrderRaw).size === 5
      ? starterOrderRaw
      : [...DEFAULT_STARTER_ORDER];

  const reviewedErrorQuestionIds = Array.isArray(obj.reviewedErrorQuestionIds)
    ? obj.reviewedErrorQuestionIds.filter(
        (x): x is string => typeof x === "string",
      )
    : [];

  return {
    schemaVersion: 1,
    attempts: obj.attempts as UserState["attempts"],
    reviewedErrorQuestionIds,
    starterOrder,
    preferredMinutes: validMinutes,
    activeTraining:
      (obj.activeTraining as UserState["activeTraining"]) ?? null,
    activeExam: (obj.activeExam as UserState["activeExam"]) ?? null,
    completedExams: Array.isArray(obj.completedExams)
      ? (obj.completedExams as UserState["completedExams"])
      : [],
    freeFeed: normalizeFreeFeedState(obj.freeFeed),
    updatedAt:
      typeof obj.updatedAt === "string"
        ? obj.updatedAt
        : new Date().toISOString(),
  };
}

export function exportUserStateJson(state: UserState): string {
  return JSON.stringify(
    {
      app: "Déclic — Préparation TAGE MAGE",
      exportedAt: new Date().toISOString(),
      data: state,
    },
    null,
    2,
  );
}

export function parseBackupJson(rawText: string): {
  ok: true;
  state: UserState;
} | {
  ok: false;
  error: string;
} {
  try {
    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    const candidate =
      parsed && typeof parsed === "object" && "data" in parsed
        ? parsed.data
        : parsed;
    const validated = validateUserState(candidate);
    if (!validated) {
      return {
        ok: false,
        error:
          "Ce fichier ne correspond pas à une sauvegarde Déclic valide (schéma v1 attendu).",
      };
    }
    return { ok: true, state: validated };
  } catch {
    return {
      ok: false,
      error: "Fichier JSON illisible. Vérifie qu’il s’agit bien d’un export Déclic.",
    };
  }
}
