import React, { Suspense } from "react";

function Content({ n }: { n: number }) {
  return (
    <div>
      <h1>Content with a bit more than {n} bytes</h1>
      <p>{"x".repeat(n)}</p>
    </div>
  );
}

export default function Page() {
  return (
    <main>
      <h1>App Router Repro</h1>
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
