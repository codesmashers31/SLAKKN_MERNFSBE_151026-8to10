import { lazy, Suspense, useState } from "react";

const ApplicationHistory = lazy(()=>import("./ApplicationHistory"))

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <main>
      <h1>Loan Dashboard</h1>

      <nav aria-label="Dashboard sections">
        <button onClick={() => setActiveTab("overview")}>
          Overview
        </button>

        <button onClick={() => setActiveTab("history")}>
          Application History
        </button>
      </nav>

      {activeTab === "overview" && (
        <section>
          <h2>Overview</h2>
          <p>Pending applications: 4</p>
        </section>
      )}

      {activeTab === "history" && (
        <Suspense fallback={<p>Loading Application History…</p>}>
          <ApplicationHistory />
        </Suspense>
      )}
    </main>
  );
}