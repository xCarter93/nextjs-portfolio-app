export function Loading({ children }: { children: string }) {
  return (
    <p className="loading">
      {children}
      <noscript> This part is live data and needs JavaScript.</noscript>
    </p>
  );
}
