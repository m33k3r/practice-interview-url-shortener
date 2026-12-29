import { ApiConsole } from "./ApiConsole";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import sample from "./sample.json";
import { loadRows, submit } from "./api";
import * as domain from "./domain";
import "./style.css";

const endpoint = "/api/links";
const live =
  new URLSearchParams(window.location.search).get("source") === "rails";
function App() {
  const [preview, setPreview] = useState("");
  const [items, setItems] = useState<domain.Link[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);

  async function refresh() {
    setBusy(true);
    setError("");
    try {
      setItems(await loadRows(live, endpoint, sample));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void refresh();
  }, []);
  async function save(id: number, data?: object) {
    setBusy(true);
    setError("");
    try {
      setPreview(
        await submit(live, endpoint + "/" + id + "/toggle", "PATCH", data),
      );
      if (live) await refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <header>
        <small>Waypoint</small>
        <h1>Short links</h1>
        <p>Open campaign links, track visits and pause distribution.</p>
        <section className="source">
          <strong>{live ? "Rails API" : "Sample data"}</strong>
          <a href={live ? "?source=sample" : "?source=rails"}>
            {live ? "View sample data" : "Use Rails API"}
          </a>
        </section>
        {!live && <p>Actions preview requests without saving changes.</p>}
        <p role="status" className="preview">
          {preview}
        </p>
      </header>
      <button disabled={busy} onClick={refresh}>
        Refresh visits
      </button>
      {error && <p role="alert">{error}</p>}
      {busy && <p role="status">Updating…</p>}
      {!busy && !error && !items.length && <p>No results.</p>}
      {items.map((item) => (
        <article key={item.id}>
          <div>
            <strong>
              {item.enabled ? (
                <a
                  href={live ? domain.shortPath(item.code) : "?source=sample"}
                  onClick={(event) => {
                    if (!live) {
                      event.preventDefault();
                      setPreview(
                        "Preview only · GET " + domain.shortPath(item.code),
                      );
                    }
                  }}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.code}
                </a>
              ) : (
                item.code
              )}
            </strong>
            <p>
              {item.destination} · {item.visits} visits
            </p>
          </div>
          <button disabled={busy} onClick={() => save(item.id)}>
            {item.enabled ? "Pause" : "Resume"}
          </button>
        </article>
      ))}
      {live && <ApiConsole endpoint={endpoint} />}
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
