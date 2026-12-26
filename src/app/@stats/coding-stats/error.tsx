"use client";

import { LiveDataError } from "@/components/live-data-error";

export default function ErrorBoundary({ reset }: { reset: () => void }) {
  return <LiveDataError source="GitHub or WakaTime" retry={reset} />;
}
