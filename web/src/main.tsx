import { ApiConsole } from "./ApiConsole";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { request } from "./api";
import * as domain from "./domain";
import "./style.css";

const endpoint = "/api/links";
function App() {
  const [items, setItems] = useState<domain.Link[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);

  async function refresh() {
    setBusy(true);
    setError("");
    try {
      setItems(await request(endpoint));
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
      await request(endpoint + "/" + id + "/toggle", "PATCH", data);
      await refresh();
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
                  href={domain.shortPath(item.code)}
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
      <ApiConsole endpoint={endpoint} />
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
