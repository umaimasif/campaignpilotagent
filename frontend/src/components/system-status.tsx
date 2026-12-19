"use client";

import { useEffect, useState } from "react";
import { CircleAlert, CircleCheck, LoaderCircle, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { apiGet } from "@/lib/api";

type CheckState = "checking" | "ok" | "down";
type Result = { api: CheckState; database: CheckState };

const CHECKING: Result = { api: "checking", database: "checking" };

async function runChecks(): Promise<Result> {
  // Run both checks at the same time; one failing must not hide the other.
  const [api, database] = await Promise.allSettled([apiGet("/health"), apiGet("/health/database")]);
  return {
    api: api.status === "fulfilled" ? "ok" : "down",
    database: database.status === "fulfilled" ? "ok" : "down",
  };
}

const ROWS = [
  {
    key: "api" as const,
    name: "Backend API",
    ok: "Connected",
    fix: "Start the backend: run  uvicorn app.main:app --reload  inside the backend folder.",
  },
  {
    key: "database" as const,
    name: "Database",
    ok: "Connected",
    fix: "Make sure MongoDB is running and MONGODB_URI in backend/.env is correct.",
  },
];

export function SystemStatus() {
  const [result, setResult] = useState<Result>(CHECKING);

  useEffect(() => {
    let cancelled = false;
    runChecks().then((r) => {
      if (!cancelled) setResult(r);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  function recheck() {
    setResult(CHECKING);
    runChecks().then(setResult);
  }

  const busy = result.api === "checking" || result.database === "checking";

  return (
    <section aria-labelledby="connection-heading">
      <div className="flex items-baseline justify-between border-b border-rule pb-3">
        <h2 id="connection-heading" className="font-display text-2xl">
          Connections
        </h2>
        <Button variant="outline" size="sm" onClick={recheck} disabled={busy}>
          <RefreshCw size={14} aria-hidden className={busy ? "animate-spin" : ""} />
          Check again
        </Button>
      </div>

      <ul aria-live="polite" className="divide-y divide-rule">
        {ROWS.map(({ key, name, ok, fix }) => {
          const state = result[key];
          return (
            <li key={key} className="flex gap-4 py-4">
              <span className="mt-0.5">
                {state === "checking" && <LoaderCircle size={18} className="animate-spin text-graphite" aria-hidden />}
                {state === "ok" && <CircleCheck size={18} className="text-ok" aria-hidden />}
                {state === "down" && <CircleAlert size={18} className="text-accent" aria-hidden />}
              </span>
              <div>
                <p className="font-medium">
                  {name}
                  <span className="ml-3 font-normal text-graphite">
                    {state === "checking" ? "Checking…" : state === "ok" ? ok : "Not reachable"}
                  </span>
                </p>
                {state === "down" && <p className="mt-1 max-w-prose text-sm text-graphite">{fix}</p>}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
