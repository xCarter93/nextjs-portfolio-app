"use client";

export function LiveDataError({
  source,
  retry,
}: {
  source: string;
  retry: () => void;
}) {
  return (
    <div className="notice" role="alert">
      <h1>{source} didn’t respond</h1>
      <p>This window shows live data, and the request for it failed.</p>
      <button type="button" className="button" onClick={retry}>
        Try again
      </button>
    </div>
  );
}
