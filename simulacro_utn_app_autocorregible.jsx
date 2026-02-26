import React, { useEffect, useMemo, useState } from "react";

function normalize(s) {
  return s.trim();
}

function formatTime(totalSeconds) {
  const s = Math.max(0, totalSeconds);
  const mm = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

function CodeBlock({
  q,
  values,
  setValue,
  disabled,
}) {
  const blankMap = useMemo(() => {
    const m = new Map();
    q.blanks.forEach((b) => m.set(b.id, b));
    return m;
  }, [q.blanks]);

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12 }}>
      <pre style={{ whiteSpace: "pre-wrap", fontSize: 14, lineHeight: 1.6, margin: 0 }}>
        {q.codeLines.map((part, idx) => {
          if (part.type === "text") {
            return <span key={idx}>{part.value}</span>;
          }
          const b = blankMap.get(part.blankId);
          const id = part.blankId;
          const val = values[id] ?? "";
          return (
            <span key={idx} style={{ display: "inline-block", verticalAlign: "middle" }}>
              <input
                value={val}
                onChange={(e) => setValue(id, e.target.value)}
                disabled={disabled}
                placeholder={b?.label ?? "_____"}
                style={{
                  margin: "0 4px",
                  height: 28,
                  width: 120,
                  border: "1px solid #bbb",
                  borderRadius: 6,
                  padding: "4px 8px",
                }}
              />
            </span>
          );
        })}
      </pre>
    </div>
  );
}

function grade(questions, values) {
  let total = 0;
  let correct = 0;

  const perBlank = {};

  for (const q of questions) {
    for (const b of q.blanks) {
      total += 1;
      const got = normalize(values[b.id] ?? "");
      const ok = b.accept.some((a) => normalize(a) === got);
      if (ok) correct += 1;
      perBlank[b.id] = { ok, expected: b.accept, got };
    }
  }

  return { total, correct, perBlank };
}

export default function App() {
  const QUESTIONS = useMemo(
    () => [
      {
        id: "q1",
        title: "Ejercicio 1 — Conteo de dígitos (while + % y //)",
        statement: (
          <div>
            Completa para contar ceros y dígitos pares de un entero positivo.
          </div>
        ),
        codeLines: [
          { type: "text", value: "n = int(input(\"Ingrese un entero positivo: \\n\"))\n\n" },
          { type: "text", value: "ceros = 0\npares = 0\n\n" },
          { type: "text", value: "while n > 0:\n    d = n % 10\n    if d == " },
          { type: "blank", blankId: "q1b1" },
          { type: "text", value: ":\n        ceros += 1\n    if d % 2 == " },
          { type: "blank", blankId: "q1b2" },
          { type: "text", value: ":\n        pares += 1\n    n = n // " },
          { type: "blank", blankId: "q1b3" },
          { type: "text", value: "\n\nprint(\"Cantidad de ceros:\", ceros)\nprint(\"Cantidad de dígitos pares:\", pares)\n" },
        ],
        blanks: [
          { id: "q1b1", label: "?", accept: ["0"] },
          { id: "q1b2", label: "?", accept: ["0"] },
          { id: "q1b3", label: "?", accept: ["10"] },
        ],
      },
      {
        id: "q2",
        title: "Ejercicio 2 — Promedio hasta centinela (break + contador)",
        statement: (
          <div>
            Lee notas hasta -1 y muestra promedio entero.
          </div>
        ),
        codeLines: [
          { type: "text", value: "suma = 0\ncant = 0\n\n" },
          { type: "text", value: "while True:\n    x = int(input(\"Nota (-1 para terminar): \\n\"))\n    if x == " },
          { type: "blank", blankId: "q2b1" },
          { type: "text", value: ":\n        break\n    suma += x\n    cant += " },
          { type: "blank", blankId: "q2b2" },
          { type: "text", value: "\n\nprom = suma // cant\nprint(\"Promedio:\", prom)\n" },
        ],
        blanks: [
          { id: "q2b1", label: "?", accept: ["-1"] },
          { id: "q2b2", label: "?", accept: ["1"] },
        ],
      },
      {
        id: "q3",
        title: "Ejercicio 3 — Patrón con condición (for anidado + if)",
        statement: (
          <div>
            Imprime una X (diagonal principal y secundaria) con # y .
          </div>
        ),
        codeLines: [
          { type: "text", value: "n = 7\nfor i in range(n):\n    for j in range(n):\n        if j == " },
          { type: "blank", blankId: "q3b1" },
          { type: "text", value: " or j == " },
          { type: "blank", blankId: "q3b2" },
          { type: "text", value: ":\n            print(\"#\", end=\"\")\n        else:\n            print(\".\", end=\"\")\n    print()\n" },
        ],
        blanks: [
          { id: "q3b1", label: "?", accept: ["i"] },
          { id: "q3b2", label: "?", accept: ["n - 1 - i", "(n-1)-i", "n-1-i"] },
        ],
      },
      {
        id: "q4",
        title: "Ejercicio 4 — String: contar vocales (sin count)",
        statement: (
          <div>
            Cuenta vocales minúsculas a,e,i,o,u.
          </div>
        ),
        codeLines: [
          { type: "text", value: "texto = input(\"Texto: \\n\")\nv = 0\n\nfor ch in texto:\n    if ch in \"aeiou\":\n        v += " },
          { type: "blank", blankId: "q4b1" },
          { type: "text", value: "\n\nprint(\"Vocales:\", v)\n" },
        ],
        blanks: [{ id: "q4b1", label: "?", accept: ["1"] }],
      },
      {
        id: "q5",
        title: "Ejercicio 5 — Validación y acumulación (continue)",
        statement: (
          <div>
            Suma números entre 1 y 100 inclusive; termina con 0; ignora fuera de rango.
          </div>
        ),
        codeLines: [
          { type: "text", value: "suma = 0\n\nwhile True:\n    n = int(input())\n    if n == " },
          { type: "blank", blankId: "q5b1" },
          { type: "text", value: ":\n        break\n\n    if n < 1 or n > " },
          { type: "blank", blankId: "q5b2" },
          { type: "text", value: ":\n        continue\n\n    suma += n\n\nprint(\"Suma:\", suma)\n" },
        ],
        blanks: [
          { id: "q5b1", label: "?", accept: ["0"] },
          { id: "q5b2", label: "?", accept: ["100"] },
        ],
      },
      {
        id: "q6",
        title: "Ejercicio 6 — Secuencia Collatz (while)",
        statement: (
          <div>
            Completa la regla: par → n/2, impar → 3n+1.
          </div>
        ),
        codeLines: [
          { type: "text", value: "n = int(input(\"n: \\n\"))\npasos = 0\n\nwhile n != 1:\n    if n % 2 == 0:\n        n = n // " },
          { type: "blank", blankId: "q6b1" },
          { type: "text", value: "\n    else:\n        n = " },
          { type: "blank", blankId: "q6b2" },
          { type: "text", value: " * n + " },
          { type: "blank", blankId: "q6b3" },
          { type: "text", value: "\n    pasos += 1\n\nprint(\"Pasos:\", pasos)\n" },
        ],
        blanks: [
          { id: "q6b1", label: "?", accept: ["2"] },
          { id: "q6b2", label: "?", accept: ["3"] },
          { id: "q6b3", label: "?", accept: ["1"] },
        ],
      },
      {
        id: "q7",
        title: "Ejercicio 7 — Mayor y segundo mayor (sin listas)",
        statement: (
          <div>
            Lee 5 números y muestra el mayor y el segundo mayor.
          </div>
        ),
        codeLines: [
          { type: "text", value: "mayor = None\nsegundo = None\n\nfor _ in range(5):\n    x = int(input())\n\n    if mayor is None or x > mayor:\n        segundo = " },
          { type: "blank", blankId: "q7b1" },
          { type: "text", value: "\n        mayor = x\n    elif segundo is None or x > segundo:\n        if x != mayor:\n            segundo = " },
          { type: "blank", blankId: "q7b2" },
          { type: "text", value: "\n\nprint(\"Mayor:\", mayor)\nprint(\"Segundo:\", segundo)\n" },
        ],
        blanks: [
          { id: "q7b1", label: "?", accept: ["mayor"] },
          { id: "q7b2", label: "?", accept: ["x"] },
        ],
      },
      {
        id: "q8",
        title: "Ejercicio 8 — Lógica booleana (XOR) con caracteres",
        statement: (
          <div>
            Cuenta caracteres que son letra o dígito (pero no ambos). Usa isalpha / isdigit.
          </div>
        ),
        codeLines: [
          { type: "text", value: "t = input(\"Texto: \\n\")\nc = 0\n\nfor ch in t:\n    es_letra = ch.isalpha()\n    es_digito = ch.isdigit()\n\n    if (es_letra or es_digito) and not (es_letra and es_digito):\n        c += " },
          { type: "blank", blankId: "q8b1" },
          { type: "text", value: "\n\nprint(\"Cuenta:\", c)\n" },
        ],
        blanks: [{ id: "q8b1", label: "?", accept: ["1"] }],
      },
      {
        id: "q9",
        title: "Ejercicio 9 — Búsqueda de pico (for)",
        statement: (
          <div>
            Detecta si existe i tal que a[i] sea mayor que sus vecinos.
          </div>
        ),
        codeLines: [
          { type: "text", value: "a = [3, 5, 4, 6, 2, 2, 7, 1]\nhay_pico = False\n\nfor i in range(1, len(a) - 1):\n    if a[i] > a[i-1] and a[i] > " },
          { type: "blank", blankId: "q9b1" },
          { type: "text", value: ":\n        hay_pico = True\n        break\n\nprint(hay_pico)\n" },
        ],
        blanks: [{ id: "q9b1", label: "?", accept: ["a[i+1]"] }],
      },
      {
        id: "q10",
        title: "Ejercicio 10 — Conversión a binario (sin bin)",
        statement: (
          <div>
            Construye el binario de un entero positivo.
          </div>
        ),
        codeLines: [
          { type: "text", value: "n = int(input(\"n: \\n\"))\nbinario = \"\"\n\nwhile n > 0:\n    bit = n % " },
          { type: "blank", blankId: "q10b1" },
          { type: "text", value: "\n    binario = str(bit) + binario\n    n = n // " },
          { type: "blank", blankId: "q10b2" },
          { type: "text", value: "\n\nprint(binario)\n" },
        ],
        blanks: [
          { id: "q10b1", label: "?", accept: ["2"] },
          { id: "q10b2", label: "?", accept: ["2"] },
        ],
      },
    ],
    []
  );

  const allBlankIds = useMemo(() => {
    const ids = [];
    for (const q of QUESTIONS) for (const b of q.blanks) ids.push(b.id);
    return ids;
  }, [QUESTIONS]);

  const [values, setValues] = useState(() => {
    const init = {};
    allBlankIds.forEach((id) => (init[id] = ""));
    return init;
  });

  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60 * 60);

  const result = useMemo(() => grade(QUESTIONS, values), [QUESTIONS, values]);

  useEffect(() => {
    if (!started || finished) return;
    if (secondsLeft <= 0) {
      setFinished(true);
      return;
    }
    const t = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [started, finished, secondsLeft]);

  function setValue(id, v) {
    setValues((prev) => ({ ...prev, [id]: v }));
  }

  function resetAll() {
    const init = {};
    allBlankIds.forEach((id) => (init[id] = ""));
    setValues(init);
    setSecondsLeft(60 * 60);
    setStarted(false);
    setFinished(false);
  }

  const scorePct = result.total ? Math.round((result.correct / result.total) * 100) : 0;

  return (
    <div style={{ maxWidth: 980, margin: "0 auto", padding: 16, fontFamily: "sans-serif" }}>
      <div style={{ marginBottom: 20, display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <div>
          <h1 style={{ margin: 0 }}>Simulacro UTN - App autocorregible</h1>
          <p style={{ marginTop: 8 }}>
            Completa los blancos y presiona <strong>Corregir</strong>. Tiempo: 60 min.
          </p>
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ border: "1px solid #ccc", borderRadius: 6, padding: "4px 8px" }}>
            Tiempo: {formatTime(secondsLeft)}
          </span>
          {!started ? (
            <button type="button" onClick={() => setStarted(true)}>
              Comenzar
            </button>
          ) : (
            <button type="button" onClick={() => setFinished(true)}>
              Corregir
            </button>
          )}
          <button type="button" onClick={resetAll}>
            Reiniciar
          </button>
        </div>
      </div>

      {finished && (
        <div style={{ marginBottom: 20, border: "1px solid #ddd", borderRadius: 8, padding: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <div>
                <div style={{ fontSize: 18, fontWeight: 600 }}>Resultado</div>
                <div>
                  Correctas: {result.correct} / {result.total} ({scorePct}%)
                </div>
              </div>
              <div>
                <button type="button" onClick={() => setFinished(false)}>
                  Volver a editar
                </button>
              </div>
          </div>
        </div>
      )}

      <div style={{ display: "grid", gap: 12 }}>
        {QUESTIONS.map((q, idx) => (
          <div key={q.id} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12 }}>
              <div style={{ marginBottom: 8, display: "flex", alignItems: "start", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <div style={{ fontWeight: 600 }}>
                    {idx + 1}. {q.title}
                  </div>
                  <div style={{ marginTop: 4 }}>{q.statement}</div>
                </div>
                {finished && (
                  <span style={{ border: "1px solid #ccc", borderRadius: 6, padding: "2px 6px" }}>
                    {q.blanks.filter((b) => result.perBlank[b.id]?.ok).length}/{q.blanks.length}
                  </span>
                )}
              </div>

              <CodeBlock q={q} values={values} setValue={setValue} disabled={!started || finished} />

              {finished && (
                <div style={{ marginTop: 12 }}>
                  <div style={{ fontWeight: 600, marginBottom: 8 }}>Corrección por blanco</div>
                  <div style={{ display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
                    {q.blanks.map((b) => {
                      const r = result.perBlank[b.id];
                      const ok = r?.ok;
                      return (
                        <div
                          key={b.id}
                          style={{ border: "1px solid #ddd", borderRadius: 8, padding: 10, fontSize: 14 }}
                        >
                          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                            <div style={{ fontWeight: 600 }}>{b.id}</div>
                            <span
                              style={{
                                border: "1px solid #ccc",
                                borderRadius: 6,
                                padding: "2px 6px",
                                color: ok ? "#116611" : "#991111",
                              }}
                            >
                              {ok ? "OK" : "Incorrecto"}
                            </span>
                          </div>
                          <div style={{ marginTop: 6 }}>
                            Tu respuesta: <strong>{r?.got || "(vacío)"}</strong>
                          </div>
                          <div style={{ marginTop: 4 }}>
                            Aceptadas: <strong>{r?.expected.join(" | ")}</strong>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20, border: "1px solid #ddd", borderRadius: 8, padding: 12, fontSize: 14 }}>
        <div style={{ fontWeight: 600 }}>Notas</div>
        <ul style={{ marginTop: 8 }}>
          <li>La corrección es por igualdad exacta (ignorando espacios al inicio/fin).</li>
          <li>Algunos blancos aceptan variantes equivalentes (por ejemplo <code>n-1-i</code>).</li>
          <li>Si el tiempo llega a 00:00 se corrige automáticamente.</li>
        </ul>
      </div>
    </div>
  );
}
