import React, { Suspense } from "react";

// This component renders > 12,800 bytes of HTML, exceeding React 19.2's default
// progressiveChunkSize (12,800 bytes). No Promise is thrown — the content renders
// synchronously and successfully on the server.
function Content({ n }: { n: number }) {
  return (
    <div>
      <h1>Content with a bit more than {n} bytes</h1>
      <p>{"x".repeat(n)}</p>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <h1>Pages Router Repro</h1>
      <Suspense
        fallback={
          <p style={{ color: "red", fontWeight: "bold" }}>
            Fallback for n=10000
          </p>
        }
      >
        <Content n={10000} />
      </Suspense>
      <Suspense
        fallback={
          <p style={{ color: "red", fontWeight: "bold" }}>
            Fallback for n=12800
          </p>
        }
      >
        <Content n={12800} />
      </Suspense>
      <Suspense
        fallback={
          <p style={{ color: "red", fontWeight: "bold" }}>
            Fallback for n=10000 AND n=12800
          </p>
        }
      >
        <Content n={10000} />
        <Content n={12800} />
      </Suspense>
    </main>
  );
}
