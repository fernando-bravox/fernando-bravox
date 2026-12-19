"use client";
import { LanguageProvider, Languages, useLocale } from "./locale.jsx";
import React, { useState, useEffect } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  Wallet,
  Layers,
  ScanLine,
  Activity,
  Truck,
  CodeXml,
  ArrowDownLeft,
} from "lucide-react";
import { seed, apply } from "../projects/domain.js";
const apps = [
  [
    "Pico",
    "School wallet",
    "Fund a student account and trace each debit back to its balance.",
    Wallet,
    "#ccfb79",
  ],
  [
    "Folio",
    "Tuition billing",
    "Issue invoices and settle outstanding fees with wallet credit.",
    Layers,
    "#c6b6ff",
  ],
  [
    "Tally",
    "Settlement review",
    "Compare a gateway export with paid invoices and flag exceptions.",
    ScanLine,
    "#80e4ef",
  ],
  [
    "Relay",
    "Incident response",
    "Prioritize service failures and record the path to recovery.",
    Activity,
    "#ffac85",
  ],
  [
    "Axle",
    "Fleet inspections",
    "Review safety checks and track which vehicles are ready.",
    Truck,
    "#ffda6e",
  ],
];
const formatAmount = (n, lang) =>
  new Intl.NumberFormat(lang === "es" ? "es-EC" : "en-US", {
    style: "currency",
    currency: "USD",
  }).format(n / 100);
const sum = (rows) => rows.reduce((t, b) => t + b.amount, 0);
const sample = "4101,3250\n4102,7500\n4104,1000";
function Art({ i }) {
  return (
    <svg className="art" viewBox="0 0 300 220" aria-hidden="true">
      {Array.from({ length: 24 }, (_, j) => {
        const t = j * 4;
        return (
          <g
            key={j}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            transform="translate(150 110)"
          >
            {i === 0 ? (
              <ellipse
                rx="103"
                ry="47"
                transform={"rotate(" + j * 7.5 + ") translate(25 0)"}
              />
            ) : i === 1 ? (
              <rect
                x="-70"
                y="-65"
                width="140"
                height="130"
                rx="12"
                transform={
                  "translate(" +
                  (j * 3 - 34) +
                  " " +
                  (36 - j * 3) +
                  ") rotate(" +
                  (j * 2 - 24) +
                  ")"
                }
              />
            ) : i === 2 ? (
              <ellipse
                rx={100 - t * 0.65}
                ry="80"
                transform={"rotate(" + t + ") translate(0 " + (j - 11) + ")"}
              />
            ) : i === 3 ? (
              <path
                d={
                  "M-145 " +
                  (t - 60) +
                  " Q-70 -90 -42 " +
                  (t - 30) +
                  " T20 " +
                  (45 - t * 1.6) +
                  " T80 " +
                  (65 - t) +
                  " L145 " +
                  (t - 50)
                }
              />
            ) : (
              <polygon
                points="-95,-40 0,-88 95,-40 95,40 0,88 -95,40"
                transform={
                  "scale(" + (1 - j * 0.034) + ") rotate(" + j * 3 + ")"
                }
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
function Home() {
  const { t, lang } = useLocale();
  return (
    <>
      <header>
        <Languages />
        <b>
          <CodeXml /> fernando-bravox
        </b>
        <a href="https://github.com/fernando-bravox/fernando-bravox">
          GitHub <ArrowUpRight />
        </a>
      </header>
      <section>
        <small>
          {lang === "es"
            ? "DESARROLLO FULL STACK / PROYECTOS"
            : "FULL-STACK DEVELOPER / SELECTED WORK"}
        </small>
        <h1>
          {lang === "es" ? "Pagos y operaciones" : "Payments & operations"}
          <span>.</span>
        </h1>
        <p>
          {lang === "es"
            ? "Cinco proyectos interactivos con React, Next.js, Node.js y PostgreSQL."
            : "Five interactive projects built with React, Next.js, Node.js and PostgreSQL."}
        </p>
      </section>
      <div className="grid">
        {apps.map(([name, title, desc, Icon, color], i) => (
          <a
            key={name}
            href={"#" + name}
            style={{ "--accent": color }}
            className="tile"
          >
            <div className="cover">
              <Art i={i} />
              <small>0{i + 1} / 05</small>
              <ArrowUpRight />
              <h2>
                <Icon />
                {name}
              </h2>
            </div>
            <h3>{t(title)}</h3>
            <p>{t(desc)}</p>
          </a>
        ))}
      </div>
    </>
  );
}
function Summary({ i, title, value, caption }) {
  const { t, lang } = useLocale();
  return (
    <div className="hero">
      <Art i={i} />
      <small>{t(title)}</small>
      <strong>{value}</strong>
      {t(caption)}
    </div>
  );
}
function Fields({ invoice = false }) {
  const { t, lang } = useLocale();
  return (
    <>
      <label>
        {t(invoice ? "Fee description" : "Memo")}
        <input
          name="label"
          placeholder={t(invoice ? "Music class" : "Lunch")}
          required
          maxLength="70"
        />
      </label>
      <label>
        {t("Amount in USD")}
        <input
          type="number"
          name="amount"
          min="0.01"
          max="10000"
          step="0.01"
          placeholder="25.00"
          required
        />
      </label>
    </>
  );
}
function WalletView({ s, send }) {
  const { t, lang } = useLocale();
  const money = (n) => formatAmount(n, lang);
  return (
    <div className="split">
      <div>
        <Summary
          i={0}
          title={t("AVAILABLE CREDIT")}
          value={money(s.balance)}
          caption={t("Student account  •  0084")}
        />
        <form onSubmit={send("move")}>
          <h3>{t("New transaction")}</h3>
          <select aria-label={t("Transaction type")} name="direction">
            <option value="Spend">{t("Spend")}</option>
            <option value="Add credit">{t("Add credit")}</option>
          </select>
          <Fields />
          <button>{t("Post transaction")}</button>
        </form>
      </div>
      <article>
        <h3>{t("Account activity")}</h3>
        {s.entries.map((e, k) => (
          <div key={k} className="row">
            <i>{e.delta > 0 ? <ArrowDownLeft /> : <ArrowUpRight />}</i>
            <div>
              {t(e.label)}
              <p>
                {t("Balance")} {money(e.balance)}
              </p>
            </div>
            <b>{money(e.delta)}</b>
          </div>
        ))}
      </article>
    </div>
  );
}
function Bills({ s, send, act }) {
  const { t, lang } = useLocale();
  const money = (n) => formatAmount(n, lang);
  const due = s.bills.filter((b) => !b.paid);
  return (
    <div className="split">
      <div>
        <Summary
          i={1}
          title={t("OUTSTANDING")}
          value={money(sum(due))}
          caption={
            due.length +
            (lang === "es"
              ? due.length === 1
                ? " factura pendiente"
                : " facturas pendientes"
              : due.length === 1
                ? " open invoice"
                : " open invoices")
          }
        />
        <form onSubmit={send("issue")}>
          <h3>{t("Create invoice")}</h3>
          <Fields invoice />
          <button>{t("Issue invoice")}</button>
        </form>
      </div>
      <article>
        <h3>{t("Invoices")}</h3>
        <p>
          {t("Available in Pico")} · {money(s.balance)}
        </p>
        {s.bills.map((b) => (
          <div className="row" key={b.id}>
            <div>
              {t(b.label)}
              <p>INV-{b.id}</p>
            </div>
            <b>{money(b.amount)}</b>
            {b.paid ? (
              <em>{t("Paid")}</em>
            ) : (
              <button onClick={() => act({ type: "pay", id: b.id })}>
                {t("Pay")}
              </button>
            )}
          </div>
        ))}
      </article>
    </div>
  );
}
function Match({ s, send }) {
  const { t, lang } = useLocale();
  const money = (n) => formatAmount(n, lang);
  const count = s.report.filter((r) => r.status !== "Matched").length;
  return (
    <div className="split">
      <div>
        <Summary
          i={2}
          title={t("LAST COMPARISON")}
          value={count + (lang === "es" ? " alertas" : " flagged")}
          caption={
            s.report.length +
            (lang === "es" ? " referencias revisadas" : " references reviewed")
          }
        />
        <form onSubmit={send("match")}>
          <h3>{t("Gateway export")}</h3>
          <label>
            {t("Invoice ID, cents \u00b7 one per line")}
            <textarea name="text" rows="5" defaultValue={sample} required />
          </label>
          <button>{t("Compare records")}</button>
        </form>
      </div>
      <article>
        <h3>{t("Settlement report")}</h3>
        <p>{t("Run again after a payment to update this snapshot.")}</p>
        {s.report.map((r) => (
          <div key={r.id} className="row">
            <div>
              INV-{r.id}
              <p>
                {lang === "es" ? "Pagado" : "Paid"}{" "}
                {r.expected == null ? "—" : money(r.expected)} · {t("Feed")}{" "}
                {r.values.map(money).join(" + ") || "—"}
              </p>
            </div>
            <em className={r.status === "Matched" ? "" : "warn"}>
              {t(r.status)}
            </em>
          </div>
        ))}
      </article>
    </div>
  );
}
function Incidents({ s, send }) {
  const { t, lang } = useLocale();
  return (
    <>
      <form className="bar" onSubmit={send("alert")}>
        <select name="level" aria-label={t("Priority")}>
          <option>P1</option>
          <option>P2</option>
          <option>P3</option>
        </select>
        <input
          name="label"
          aria-label={t("Incident")}
          placeholder={t("Describe the failure")}
          required
          maxLength="70"
        />
        <button>{t("Log incident")}</button>
      </form>
      <div className="board">
        {["Reported", "Investigating", "Resolved"].map((title, stage) => (
          <div key={title}>
            <h3>{t(title)}</h3>
            {s.issues
              .filter((x) => x.stage === stage)
              .sort((a, b) => a.level.localeCompare(b.level))
              .map((x) => (
                <article key={x.id}>
                  <small>
                    {x.level} / INC-00{x.id}
                  </small>
                  <h3>{t(x.label)}</h3>
                  {x.history.map((v, j) => (
                    <p key={j}>
                      {j + 1} · {t(v)}
                    </p>
                  ))}
                  {stage < 2 && (
                    <form onSubmit={send("advance", { id: x.id, stage })}>
                      <input
                        name="label"
                        aria-label={t("Incident note")}
                        placeholder={t(
                          stage ? "Resolution note" : "First finding",
                        )}
                        required
                        maxLength="70"
                      />
                      <button>{t(stage ? "Resolve" : "Investigate")}</button>
                    </form>
                  )}
                </article>
              ))}
            {!s.issues.some((x) => x.stage === stage) && (
              <p>{t("No incidents")}</p>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
function Fleet({ s, send }) {
  const { t, lang } = useLocale();
  const [id, set] = useState(0),
    unit = s.units[id],
    checks = ["Brakes", "Lights", "Tires"];
  return (
    <div className="split">
      <div>
        <Summary
          i={4}
          title={t("CLEARED FOR DISPATCH")}
          value={
            s.units.filter((u) => u.history[0]?.result === "Ready").length +
            " / " +
            s.units.length
          }
          caption={t("Fleet readiness")}
        />
        <article>
          {s.units.map((u) => (
            <button
              className={"unit " + (id === u.id ? "on" : "")}
              key={u.id}
              onClick={() => set(u.id)}
            >
              {t(u.label)}
              <span>{t(u.history[0]?.result || "Pending")}</span>
            </button>
          ))}
        </article>
      </div>
      <article>
        <h3>
          {t(unit.label)} · {t("Inspection")}
        </h3>
        <p>
          {t(
            "Check each passing item. Any unchecked item places the vehicle on hold.",
          )}
        </p>
        <form key={id} onSubmit={send("inspect", { id })}>
          {checks.map((v, j) => (
            <label className="row" key={v}>
              <input type="checkbox" name={"check" + j} />
              {t(v)}
            </label>
          ))}
          <button>{t("Save inspection")}</button>
        </form>
        <h3>{t("Inspection history")}</h3>
        {unit.history.map((e, k) => (
          <div className="row" key={k}>
            {t(e.result)}{" "}
            <p>
              {checks
                .filter((_, j) => !e.checks[j])
                .map(t)
                .join(", ") || t("All checks passed")}
            </p>
          </div>
        ))}
        {!unit.history.length && <p>{t("No inspections yet")}</p>}
      </article>
    </div>
  );
}
function Workspace({ i, school, setSchool, offline }) {
  const { t, lang } = useLocale();
  const [s, set] = useState(null),
    [busy, lock] = useState(false),
    [msg, note] = useState("");
  async function act(action) {
    lock(true);
    note("");
    try {
      const command = action && { ...action, version: s.version };
      let result;
      if (offline) {
        const key = "bravo-v1-" + school;
        const current = JSON.parse(localStorage.getItem(key)) || seed(school);
        result = command ? apply(current, command) : current;
        localStorage.setItem(key, JSON.stringify(result));
      } else {
        const res = await fetch("/api/demo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ school, action: command }),
        });
        result = await res.json();
        if (!res.ok) throw Error(result.error);
      }
      set(result);
      if (action) note("Saved successfully");
      return true;
    } catch (e) {
      note(e.message);
      return false;
    } finally {
      lock(false);
    }
  }
  useEffect(() => {
    act();
  }, []);
  function send(type, extra = {}) {
    return async (event) => {
      event.preventDefault();
      const form = event.currentTarget,
        data = new FormData(form);
      const ok = await act({
        type,
        ...extra,
        label: data.get("label"),
        amount: Math.round(Number(data.get("amount")) * 100),
        credit: data.get("direction") === "Add credit",
        level: data.get("level"),
        text: data.get("text"),
        checks: [0, 1, 2].map((j) => data.has("check" + j)),
      });
      if (ok && type !== "match") form.reset();
    };
  }
  const [name, title, desc, Icon, color] = apps[i],
    View = [WalletView, Bills, Match, Incidents, Fleet][i];
  return (
    <div style={{ "--accent": color }}>
      <header>
        <Languages />
        <a href="#">
          <ArrowLeft /> {t("All projects")}
        </a>
        <select
          aria-label={t("Demo school")}
          disabled={busy}
          value={school}
          onChange={(e) => setSchool(e.target.value)}
        >
          <option value="oak">Oak Academy</option>
          <option value="bay">Bay School</option>
        </select>
      </header>
      <div className="heading">
        <h2>
          <Icon />
          {name}
        </h2>
        <small>{t(title).toUpperCase()}</small>
      </div>
      <nav>
        {apps.map(([n], j) => (
          <a key={n} className={i === j ? "active" : ""} href={"#" + n}>
            {n}
          </a>
        ))}
      </nav>
      <div role="status">
        {t(busy ? "Syncing…" : msg || "Sandbox · fictional data")}
        {msg && msg !== "Saved successfully" && (
          <button onClick={() => act()}>{t("Refresh")}</button>
        )}
      </div>
      <fieldset disabled={busy}>
        {s && <View s={s} send={send} act={act} />}
      </fieldset>
    </div>
  );
}
export default function Page(props) {
  return (
    <LanguageProvider>
      <Screen {...props} />
    </LanguageProvider>
  );
}
function Screen({ offline = false }) {
  const { t, lang } = useLocale();
  const [i, choose] = useState(-1),
    [school, setSchool] = useState("oak");
  useEffect(() => {
    const route = () => {
      choose(apps.findIndex((a) => a[0] === location.hash.slice(1)));
      window.scrollTo(0, 0);
    };
    route();
    window.addEventListener("hashchange", route);
    return () => window.removeEventListener("hashchange", route);
  }, []);
  return (
    <main>
      {i < 0 ? (
        <Home />
      ) : (
        <Workspace key={i + school} {...{ i, school, setSchool, offline }} />
      )}
      <footer>
        fernando-bravox &nbsp; / &nbsp;{" "}
        {t(
          offline
            ? "Offline edition · stored in this browser"
            : "Full-stack edition · demo environment",
        )}
      </footer>
    </main>
  );
}
