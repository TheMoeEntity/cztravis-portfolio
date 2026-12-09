import type { z } from "zod";

import type { clientEnvSchema, serverEnvSchema } from "@/lib/utils/envUtils";

/** Raw, unvalidated variables, as they arrive from process.env. */
export type EnvSource = Record<string, string | undefined>;

/** Validated variables that are safe to ship to the browser (NEXT_PUBLIC_*). */
export type ClientEnv = z.infer<typeof clientEnvSchema>;

/** Validated server-only secrets. */
export type ServerEnv = z.infer<typeof serverEnvSchema>;
