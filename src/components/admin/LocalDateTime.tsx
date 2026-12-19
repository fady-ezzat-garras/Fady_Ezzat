"use client";

import { useSyncExternalStore } from "react";

type LocalDateTimeProps = {
  value: string;
  className?: string;
};

function subscribe() {
  return () => {};
}

export function LocalDateTime({ value, className }: LocalDateTimeProps) {
  const formatted = useSyncExternalStore(
    subscribe,
    () =>
      new Date(value).toLocaleString(undefined, {
        dateStyle: "short",
        timeStyle: "medium",
      }),
    () => "",
  );

  return <span className={className}>{formatted || "—"}</span>;
}
