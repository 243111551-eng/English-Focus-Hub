import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BarChart3, CheckCircle2, ArrowRight, ChevronLeft, BookOpen } from "lucide-react";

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
    level: "a1",
  },
  {
    id: 2,
    question: "What is the past tense of 'go'?",
    options: ["Goed", "Went", "Gone", "Goes"],
    correct: 1,
    level: "a1",
  },
  {
    id: 3,
    question: "Complete: 'When I arrived, she _____ already left.'",
    options: ["has", "had", "have", "was"],
    correct: 1,
    level: "b1",
  },
  {
    id: 4,
    question: "Choose the correct form: 'If I _____ rich, I would travel the world.'",
    options: ["am", "was", "were", "be"],
    correct: 2,
    level: "b1",
  },
  {
    id: 5,
    question: "Select the best word: 'The new policy will _____ employees to work from home.'",
    options: ["allow", "let", "permit", "enable"],
    correct: 3,
    level: "b2",
  },
  {
    id: 6,
    question: "Which sentence uses the passive voice correctly?",
    options: [
      "The report written by the manager.",
      "The report was written by the manager.",
      "The manager was written the report.",
      "The report has been write by the manager.",
    ],
    correct: 1,
    level: "b2",
  },
  {
    id: 7,
    question: "Choose the most appropriate phrase: 'The company's profits _____ by 20% last quarter.'",
    options: ["fell down", "declined", "dropped off", "decreased down"],
    correct: 1,
    level: "c1",
  },
  {
    id: 8,
    question: "Which sentence is grammatically correct?",
    options: [
      "Had I known earlier, I would have acted differently.",
      "If I had known earlier, I would acted differently.",
      "Had I know earlier, I would have acted differently.",
      "If I knew earlier, I would have acted differently.",
    ],
    correct: 0,
    level: "c1",
  },
  {
    id: 9,
    question: "Select the word that best completes the sentence: 'The author's prose is deliberately _____, forcing the reader to slow down and reflect.'",
    options: ["verbose", "laconic", "elliptical", "fastidious"],
    correct: 2,
    level: "c2",
  },
  {
    id: 10,
    question: "Which of the following best paraphrases 'The policy is bound to engender controversy'?",
    options: [
      "The policy is tied to a controversial idea.",
      "The policy will inevitably cause disagreement.",
      "The policy is limited by controversy.",
      "The policy has already caused debate.",
    ],
    correct: 1,
    level: "c2",
  },
];

const LEVEL_RESULTS: Record<string, { code: string; label: string; book: string; series: string; color: string; desc: string }> = {
  a1: {
    code: "A1", label: "Starter", book: "Speakout Starter", series: "Speakout",
    color: "bg-emerald-50 border-emerald-200 text-emerald-900",
    desc: "Comienzas desde cero. Aprenderás saludos, números, colores y frases básicas del día a día.",
  },
  a2: {
    code: "A2", label: "Elementary", book: "Speakout Elementary", series: "Speakout",
    color: "bg-teal-50 border-teal-200 text-teal-900",
    desc: "Tienes nociones básicas. Avanzarás a conversaciones cotidianas y gramática esencial.",
  },
  b1: {
    code: "B1", label: "Pre-Intermediate", book: "Speakout Pre-Intermediate", series: "Speakout",
    color: "bg-sky-50 border-sky-200 text-sky-900",
    desc: "Puedes comunicarte en situaciones conocidas. Trabajaremos fluidez y variedad de vocabulario.",
  },
  b2: {
    code: "B2", label: "Intermediate", book: "Speakout Intermediate", series: "Speakout",
    color: "bg-blue-50 border-blue-200 text-blue-900",
    desc: "Tienes buen manejo del inglés. Nos enfocamos en precisión, argumentación y registro profesional.",
  },
  c1: {
    code: "C1", label: "Upper-Intermediate", book: "Speakout Upper-Intermediate", series: "Speakout",
    color: "bg-violet-50 border-violet-200 text-violet-900",
    desc: "Dominas el inglés en la mayoría de contextos. Perfeccionamos matices, estilo y vocabulario avanzado.",
  },
  c2: {
    code: "C2", label: "Advanced", book: "Speakout Advanced", series: "Speakout",
    color: "bg-rose-50 border-rose-200 text-rose-900",
    desc: "Tienes un nivel casi nativo. Trabajamos comprensión de textos complejos y expresión sofisticada.",
  },
};

function calculateLevel(answers: Record<number, number>): string {
  const levelScores: Record<string, { correct: number; total: number }> = {
    a1: { correct: 0, total: 0 },
    b1: { correct: 0, total: 0 },
    b2: { correct: 0, total: 0 },
    c1: { correct: 0, total: 0 },
    c2: { correct: 0, total: 0 },
  };

  QUESTIONS.forEach((q) => {
    const lvl = q.level;
    if (!levelScores[lvl]) return;
    levelScores[lvl].total++;
    if (answers[q.id] === q.correct) levelScores[lvl].correct++;
  });

  // Determine highest level where user got ≥50%
  const order = ["c2", "c1", "b2", "b1", "a1"];
  for (const lvl of order) {
    const s = levelScores[lvl];
    if (s && s.total > 0 && s.correct / s.total >= 0.5) return lvl;
  }
  return "a1";
}

type Phase = "intro" | "test" | "result";

export default function Placement() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selected, setSelected] = useState<number | null>(null);
  const [, setLocation] = useLocation();

  const question = QUESTIONS[currentQ];
  const resultLevel = phase === "result" ? calculateLevel(answers) : null;
  const result = resultLevel ? LEVEL_RESULTS[resultLevel] : null;

  const handleAnswer = (optionIdx: number) => {
    if (selected !== null) return;
    setSelected(optionIdx);
  };

  const handleNext = () => {
    if (selected === null) return;
    const newAnswers = { ...answers, [question.id]: selected };
    setAnswers(newAnswers);
    setSelected(null);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      setPhase("result");
    }
  };

  const restart = () => {
    setPhase("intro");
    setCurrentQ(0);
    setAnswers({});
    setSelected(null);
  };

  if (phase === "intro") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center py-16 px-4">
        <div className="max-w-2xl w-full text-center">
          <div className="w-20 h-20 bg-primary/10 text-primary rounded-3xl flex items-center justify-center mx-auto mb-8">
            <BarChart3 className="w-10 h-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Prueba de Nivelación MCER
          </h1>
          <p className="text-xl text-muted-foreground mb-4 leading-relaxed">
            10 preguntas · ~5 minutos · Gratuito
          </p>
          <p className="text-muted-foreground mb-10 leading-relaxed max-w-xl mx-auto">
            Detectamos tu nivel exacto (A1–C2) según el Marco Común Europeo de Referencia.
            Al finalizar, te asignamos el libro Pearson que corresponde a tu nivel y puedes
            empezar a aprender de inmediato.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 mb-10 text-left">
            {[
              { icon: "📝", title: "10 preguntas", desc: "De gramática y vocabulario" },
              { icon: "⚡", title: "Resultado inmediato", desc: "Tu nivel MCER al instante" },
              { icon: "📚", title: "Libro asignado", desc: "Acceso directo al curso correcto" },
            ].map((item) => (
              <div key={item.title} className="bg-muted/40 border rounded-xl p-4">
                <div className="text-2xl mb-2">{item.icon}</div>
                <div className="font-bold text-sm mb-1">{item.title}</div>
                <div className="text-xs text-muted-foreground">{item.desc}</div>
              </div>
            ))}
          </div>
          <Button size="lg" className="h-14 px-10 text-lg" onClick={() => setPhase("test")}>
            Comenzar prueba <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    );
  }

  if (phase === "test") {
    const progress = ((currentQ) / QUESTIONS.length) * 100;

    return (
      <div className="min-h-screen bg-background py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm font-medium text-muted-foreground mb-2">
              <span>Pregunta {currentQ + 1} de {QUESTIONS.length}</span>
              <span>{Math.round(progress)}% completado</span>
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
              <div className="text-xs font-bold text-primary uppercase tracking-widest mb-4">
                {question.level.toUpperCase()} · Pregunta {currentQ + 1}
              </div>
              <h2 className="text-2xl font-serif font-bold mb-8 leading-snug">
                {question.question}
              </h2>

              <div className="space-y-3">
                {question.options.map((option, idx) => {
                  let style = "border-border/50 hover:border-primary hover:bg-primary/5 cursor-pointer";
                  if (selected !== null) {
                    if (idx === question.correct) {
                      style = "border-emerald-400 bg-emerald-50 text-emerald-900";
                    } else if (idx === selected && selected !== question.correct) {
                      style = "border-red-400 bg-red-50 text-red-900";
                    } else {
                      style = "border-border/30 opacity-50";
                    }
                  } else if (selected === idx) {
                    style = "border-primary bg-primary/10";
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(idx)}
                      disabled={selected !== null}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 font-medium text-sm ${style}`}
                    >
                      <span className="font-bold mr-3 text-muted-foreground">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {option}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div className="mt-8 flex justify-between items-center">
                  <div className="text-sm font-medium">
                    {selected === question.correct ? (
                      <span className="text-emerald-600 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" /> Correcto
                      </span>
                    ) : (
                      <span className="text-red-600">
                        Respuesta correcta: <strong>{question.options[question.correct]}</strong>
                      </span>
                    )}
                  </div>
                  <Button onClick={handleNext} className="gap-2">
                    {currentQ + 1 < QUESTIONS.length ? "Siguiente" : "Ver resultado"}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Result phase
  if (!result || !resultLevel) return null;

  const correctCount = QUESTIONS.filter((q) => answers[q.id] === q.correct).length;

  return (
    <div className="min-h-screen bg-background py-16 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-20 h-20 bg-primary/10 text-primary rounded-3xl flex items-center justify-center mx-auto mb-6">
          <BookOpen className="w-10 h-10" />
        </div>

        <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-2">
          Tu nivel MCER es
        </p>
        <h1 className="text-6xl font-black mb-2">{result.code}</h1>
        <h2 className="text-2xl font-serif font-bold text-foreground mb-2">{result.label}</h2>
        <p className="text-sm text-muted-foreground mb-8">
          Aciertos: {correctCount} de {QUESTIONS.length}
        </p>

        <div className={`border-2 rounded-2xl p-6 mb-8 text-left ${result.color}`}>
          <p className="text-sm font-bold uppercase tracking-wider mb-2">Descripción de tu nivel</p>
          <p className="leading-relaxed">{result.desc}</p>
        </div>

        <div className="bg-muted/40 border rounded-2xl p-6 mb-8 text-left">
          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Libro recomendado</p>
          <p className="text-xl font-bold font-serif">{result.book}</p>
          <p className="text-sm text-muted-foreground">Serie {result.series} · Pearson</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href={`/courses?level=${resultLevel}`}>
            <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg gap-2">
              Ver cursos de nivel {result.code}
              <ArrowRight className="w-5 h-5" />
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
