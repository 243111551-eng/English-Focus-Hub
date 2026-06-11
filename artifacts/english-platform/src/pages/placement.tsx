import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BarChart3, CheckCircle2, XCircle, ArrowRight, BookOpen, Trophy } from "lucide-react";

const QUESTIONS = [
  {
    id: 1,
    question: "Choose the correct sentence:",
    options: [
      "She don't like coffee.",
      "She doesn't likes coffee.",
      "She doesn't like coffee.",
      "She not like coffee.",
    ],
    correct: 2,
    explanation: "'She' is third person singular — the verb needs 'doesn't' (not 'don't') and the main verb stays in base form: doesn't like.",
    level: "A1",
  },
  {
    id: 2,
    question: "What is the past tense of 'go'?",
    options: ["Goed", "Went", "Gone", "Goes"],
    correct: 1,
    explanation: "'Went' is the simple past of 'go'. It's irregular — 'goed' doesn't exist. 'Gone' is the past participle (have gone).",
    level: "A1",
  },
  {
    id: 3,
    question: "Choose the correct word: 'There _____ a lot of people at the party.'",
    options: ["was", "were", "is", "be"],
    correct: 1,
    explanation: "'People' is plural, so we use 'were'. 'There were a lot of people' is correct.",
    level: "A2",
  },
  {
    id: 4,
    question: "Complete the sentence: 'I _____ to London three times.'",
    options: ["went", "have been", "was", "have went"],
    correct: 1,
    explanation: "We use the present perfect ('have been') with 'times' to talk about life experiences. 'Have went' is incorrect — the past participle of 'go' is 'been' or 'gone'.",
    level: "A2",
  },
  {
    id: 5,
    question: "Complete: 'When I arrived, she _____ already left.'",
    options: ["has", "had", "have", "was"],
    correct: 1,
    explanation: "We use the past perfect ('had left') for an action that happened before another past action. 'She had already left' — the leaving happened before the arriving.",
    level: "B1",
  },
  {
    id: 6,
    question: "Choose the correct form: 'If I _____ rich, I would travel the world.'",
    options: ["am", "was", "were", "be"],
    correct: 2,
    explanation: "Second conditional uses 'were' for all subjects (not 'was'), even in informal speech. 'If I were rich...' expresses an imaginary or unlikely situation.",
    level: "B1",
  },
  {
    id: 7,
    question: "Which sentence uses the passive voice correctly?",
    options: [
      "The report written by the manager.",
      "The report was written by the manager.",
      "The manager was written the report.",
      "The report has been write by the manager.",
    ],
    correct: 1,
    explanation: "Passive voice = subject + 'to be' + past participle. 'The report was written by the manager' is correct. 'Has been write' is wrong — it should be 'written'.",
    level: "B2",
  },
  {
    id: 8,
    question: "Select the most natural phrase: 'The new policy will _____ employees to work from home.'",
    options: ["allow", "let", "permit", "enable"],
    correct: 3,
    explanation: "'Enable' is the most precise word when a policy or system makes something possible. 'Allow' and 'permit' work but are less precise; 'let' is informal and doesn't fit a formal policy context.",
    level: "B2",
  },
  {
    id: 9,
    question: "Choose the grammatically correct sentence:",
    options: [
      "Had I known earlier, I would have acted differently.",
      "If I had known earlier, I would acted differently.",
      "Had I know earlier, I would have acted differently.",
      "If I knew earlier, I would have acted differently.",
    ],
    correct: 0,
    explanation: "Third conditional inversion: 'Had I known...' = 'If I had known...'. The result clause needs 'would have + past participle': 'I would have acted'. Both halves must be grammatically complete.",
    level: "C1",
  },
  {
    id: 10,
    question: "Which of the following best paraphrases: 'The policy is bound to engender controversy'?",
    options: [
      "The policy is tied to a controversial idea.",
      "The policy will inevitably cause disagreement.",
      "The policy is limited by controversy.",
      "The policy has already caused debate.",
    ],
    correct: 1,
    explanation: "'Bound to' means 'certain to / inevitably will'. 'Engender' means 'to cause or give rise to'. So the sentence means: 'The policy will certainly cause controversy/disagreement.'",
    level: "C1",
  },
];

// Score → CEFR level mapping (total correct out of 10)
function scoreToLevel(score: number): string {
  if (score <= 1) return "a1";
  if (score <= 3) return "a2";
  if (score <= 5) return "b1";
  if (score <= 7) return "b2";
  if (score <= 9) return "c1";
  return "c2";
}

const LEVEL_RESULTS: Record<string, { code: string; label: string; book: string; series: string; color: string; badgeColor: string; desc: string }> = {
  a1: {
    code: "A1", label: "Starter", book: "Speakout Starter", series: "Speakout",
    color: "bg-emerald-50 border-emerald-200 text-emerald-900",
    badgeColor: "bg-emerald-500",
    desc: "Comienzas desde cero. Aprenderás saludos, números, colores y frases básicas del día a día con el libro Speakout Starter.",
  },
  a2: {
    code: "A2", label: "Elementary", book: "Speakout Elementary", series: "Speakout",
    color: "bg-teal-50 border-teal-200 text-teal-900",
    badgeColor: "bg-teal-500",
    desc: "Tienes nociones básicas. Avanzarás a conversaciones cotidianas, pasado simple y gramática esencial con Speakout Elementary.",
  },
  b1: {
    code: "B1", label: "Pre-Intermediate", book: "Speakout Pre-Intermediate", series: "Speakout",
    color: "bg-sky-50 border-sky-200 text-sky-900",
    badgeColor: "bg-sky-500",
    desc: "Puedes comunicarte en situaciones conocidas. Trabajaremos fluidez, tiempos verbales complejos y vocabulario variado.",
  },
  b2: {
    code: "B2", label: "Intermediate", book: "Speakout Intermediate", series: "Speakout",
    color: "bg-blue-50 border-blue-200 text-blue-900",
    badgeColor: "bg-blue-500",
    desc: "Tienes buen manejo del inglés. Nos enfocamos en precisión, argumentación y registro profesional con Speakout Intermediate.",
  },
  c1: {
    code: "C1", label: "Upper-Intermediate", book: "Speakout Upper-Intermediate", series: "Speakout",
    color: "bg-violet-50 border-violet-200 text-violet-900",
    badgeColor: "bg-violet-500",
    desc: "Dominas el inglés en la mayoría de contextos. Perfeccionamos matices, estilo académico y vocabulario avanzado.",
  },
  c2: {
    code: "C2", label: "Advanced", book: "Speakout Advanced", series: "Speakout",
    color: "bg-rose-50 border-rose-200 text-rose-900",
    badgeColor: "bg-rose-500",
    desc: "Tienes un nivel casi nativo. Trabajamos comprensión de textos complejos, expresión sofisticada y preparación para CPE.",
  },
};

type Phase = "intro" | "test" | "result";

export default function Placement() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  // Store the computed level directly to avoid stale-state timing issues
  const [finalLevel, setFinalLevel] = useState<string>("a1");
  const [finalAnswers, setFinalAnswers] = useState<Record<number, number>>({});

  const question = QUESTIONS[currentQ];

  const handleSelect = (optionIdx: number) => {
    if (confirmed) return;
    setSelected(optionIdx);
  };

  const handleConfirm = () => {
    if (selected === null || confirmed) return;
    setConfirmed(true);
  };

  const handleNext = () => {
    if (selected === null) return;

    const newAnswers = { ...answers, [question.id]: selected };
    setAnswers(newAnswers);
    setSelected(null);
    setConfirmed(false);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      // Compute level NOW from newAnswers (avoids React stale state bug)
      const score = QUESTIONS.filter((q) => newAnswers[q.id] === q.correct).length;
      const level = scoreToLevel(score);
      setFinalLevel(level);
      setFinalAnswers(newAnswers);
      setPhase("result");
    }
  };

  const restart = () => {
    setPhase("intro");
    setCurrentQ(0);
    setAnswers({});
    setSelected(null);
    setConfirmed(false);
    setFinalLevel("a1");
    setFinalAnswers({});
  };

  // ── INTRO ──────────────────────────────────────────────────────────────────
  if (phase === "intro") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center py-16 px-4">
        <div className="max-w-2xl w-full text-center">
          <div className="w-20 h-20 bg-primary/10 text-primary rounded-3xl flex items-center justify-center mx-auto mb-8">
            <BarChart3 className="w-10 h-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Prueba de Nivelación MCER
          </h1>
          <p className="text-xl text-muted-foreground mb-4">10 preguntas · ~5 minutos · Gratuito</p>
          <p className="text-muted-foreground mb-10 leading-relaxed max-w-xl mx-auto">
            Detectamos tu nivel exacto (A1–C2) según el Marco Común Europeo de Referencia.
            Al finalizar, te asignamos el libro Pearson que corresponde a tu nivel con
            explicaciones de cada respuesta.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 mb-10 text-left">
            {[
              { icon: "📝", title: "10 preguntas", desc: "Gramática graduada A1 → C1" },
              { icon: "💡", title: "Explicaciones", desc: "Aprende de cada respuesta" },
              { icon: "📚", title: "Libro asignado", desc: "Acceso directo al curso correcto" },
            ].map((item) => (
              <div key={item.title} className="bg-muted/40 border rounded-xl p-4">
                <div className="text-2xl mb-2">{item.icon}</div>
                <div className="font-bold text-sm mb-1">{item.title}</div>
                <div className="text-xs text-muted-foreground">{item.desc}</div>
              </div>
            ))}
          </div>

          {/* Score scale preview */}
          <div className="bg-muted/30 border rounded-2xl p-5 mb-10 text-left">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">Escala de puntuación</p>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {[
                { range: "0–1", level: "A1", color: "bg-emerald-100 text-emerald-800" },
                { range: "2–3", level: "A2", color: "bg-teal-100 text-teal-800" },
                { range: "4–5", level: "B1", color: "bg-sky-100 text-sky-800" },
                { range: "6–7", level: "B2", color: "bg-blue-100 text-blue-800" },
                { range: "8–9", level: "C1", color: "bg-violet-100 text-violet-800" },
                { range: "10", level: "C2", color: "bg-rose-100 text-rose-800" },
              ].map((s) => (
                <div key={s.level} className={`rounded-lg p-2 text-center ${s.color}`}>
                  <div className="font-black text-sm">{s.level}</div>
                  <div className="text-xs opacity-70">{s.range} aciertos</div>
                </div>
              ))}
            </div>
          </div>

          <Button size="lg" className="h-14 px-10 text-lg" onClick={() => setPhase("test")}>
            Comenzar prueba <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    );
  }

  // ── TEST ───────────────────────────────────────────────────────────────────
  if (phase === "test") {
    const progress = (currentQ / QUESTIONS.length) * 100;
    const isLast = currentQ + 1 === QUESTIONS.length;

    return (
      <div className="min-h-screen bg-background py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between text-sm font-medium text-muted-foreground mb-2">
              <span>Pregunta {currentQ + 1} de {QUESTIONS.length}</span>
              <span className="font-bold text-foreground">{question.level}</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <Card className="border-border/50 shadow-lg">
            <CardContent className="p-8">
              <h2 className="text-xl md:text-2xl font-serif font-bold mb-8 leading-snug">
                {question.question}
              </h2>

              <div className="space-y-3 mb-6">
                {question.options.map((option, idx) => {
                  let style =
                    "border-border/50 hover:border-primary hover:bg-primary/5 cursor-pointer text-foreground";

                  if (selected === idx && !confirmed) {
                    style = "border-primary bg-primary/10 text-foreground cursor-pointer";
                  } else if (confirmed) {
                    if (idx === question.correct) {
                      style = "border-emerald-400 bg-emerald-50 text-emerald-900 cursor-default";
                    } else if (idx === selected) {
                      style = "border-red-400 bg-red-50 text-red-900 cursor-default";
                    } else {
                      style = "border-border/20 opacity-40 cursor-default";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelect(idx)}
                      disabled={confirmed}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 font-medium text-sm flex items-start gap-3 ${style}`}
                    >
                      <span className="font-bold text-muted-foreground shrink-0 w-5">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span className="flex-1">{option}</span>
                      {confirmed && idx === question.correct && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      )}
                      {confirmed && idx === selected && idx !== question.correct && (
                        <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation shown after confirming */}
              {confirmed && (
                <div className={`rounded-xl p-4 mb-6 text-sm leading-relaxed border ${
                  selected === question.correct
                    ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                    : "bg-amber-50 border-amber-200 text-amber-900"
                }`}>
                  <p className="font-bold mb-1">
                    {selected === question.correct ? "✅ ¡Correcto!" : "❌ Incorrecto"}
                  </p>
                  <p>{question.explanation}</p>
                </div>
              )}

              {/* Buttons */}
              <div className="flex justify-between items-center">
                <div className="text-sm text-muted-foreground">
                  {!confirmed && selected === null && "Selecciona una opción"}
                  {!confirmed && selected !== null && "¿Seguro de tu respuesta?"}
                </div>
                <div className="flex gap-3">
                  {!confirmed ? (
                    <Button
                      onClick={handleConfirm}
                      disabled={selected === null}
                      variant="outline"
                    >
                      Confirmar
                    </Button>
                  ) : (
                    <Button onClick={handleNext} className="gap-2">
                      {isLast ? (
                        <>Ver mi resultado <Trophy className="w-4 h-4" /></>
                      ) : (
                        <>Siguiente <ArrowRight className="w-4 h-4" /></>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // ── RESULT ─────────────────────────────────────────────────────────────────
  const result = LEVEL_RESULTS[finalLevel];
  const correctCount = QUESTIONS.filter((q) => finalAnswers[q.id] === q.correct).length;
  const scorePercent = Math.round((correctCount / QUESTIONS.length) * 100);

  return (
    <div className="min-h-screen bg-background py-16 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Level badge */}
        <div className="text-center mb-10">
          <div className="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-6 text-white text-4xl font-black shadow-lg" style={{ background: `var(--tw-${result.badgeColor})` }}>
            <div className={`w-24 h-24 rounded-3xl flex items-center justify-center ${result.badgeColor}`}>
              {result.code}
            </div>
          </div>
          <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-1">Tu nivel MCER</p>
          <h1 className="text-5xl font-black mb-1">{result.code}</h1>
          <h2 className="text-2xl font-serif text-muted-foreground">{result.label}</h2>
          <p className="text-sm text-muted-foreground mt-3">
            {correctCount} de {QUESTIONS.length} correctas · {scorePercent}% de acierto
          </p>
        </div>

        {/* Score bar */}
        <div className="bg-muted/30 border rounded-2xl p-5 mb-6">
          <div className="flex justify-between text-xs font-bold text-muted-foreground mb-2 uppercase tracking-widest">
            <span>A1</span><span>A2</span><span>B1</span><span>B2</span><span>C1</span><span>C2</span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-700"
              style={{ width: `${scorePercent}%` }}
            />
          </div>
          <div className="text-center mt-2 text-sm font-medium text-primary">{correctCount}/10 aciertos</div>
        </div>

        {/* Recommended book */}
        <div className={`border-2 rounded-2xl p-6 mb-6 ${result.color}`}>
          <p className="text-xs font-bold uppercase tracking-widest mb-2 opacity-70">Libro recomendado para ti</p>
          <p className="text-2xl font-bold font-serif mb-1">{result.book}</p>
          <p className="text-sm opacity-75">Serie {result.series} · Pearson Education</p>
          <hr className="border-current opacity-20 my-4" />
          <p className="text-sm leading-relaxed">{result.desc}</p>
        </div>

        {/* Question review */}
        <div className="border rounded-2xl overflow-hidden mb-8">
          <div className="bg-muted/40 px-5 py-3 border-b">
            <p className="font-bold text-sm">Repaso de respuestas</p>
          </div>
          <div className="divide-y">
            {QUESTIONS.map((q, i) => {
              const userAnswer = finalAnswers[q.id];
              const isCorrect = userAnswer === q.correct;
              return (
                <div key={q.id} className="px-5 py-4">
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 shrink-0 ${isCorrect ? "text-emerald-500" : "text-red-500"}`}>
                      {isCorrect ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium mb-1">{i + 1}. {q.question}</p>
                      {!isCorrect && (
                        <p className="text-xs text-muted-foreground mb-1">
                          Tu respuesta: <span className="text-red-600 font-medium">{q.options[userAnswer]}</span>
                          {" · "}
                          Correcta: <span className="text-emerald-600 font-medium">{q.options[q.correct]}</span>
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground leading-relaxed">{q.explanation}</p>
                    </div>
                    <span className="text-xs font-bold text-muted-foreground shrink-0 mt-0.5">{q.level}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href={`/courses?level=${finalLevel}`}>
            <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg gap-2">
              Ver cursos {result.code} <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8" onClick={restart}>
            Repetir test
          </Button>
        </div>
      </div>
    </div>
  );
}
