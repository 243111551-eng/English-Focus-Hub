import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckCircle2, Shield, Zap, BookOpen, Headphones, FileText, Award } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// ─────────────────────────────────────────────────────────────────────────────
// TODO: Stripe integration (pendiente de conectar)
//
// 1. Importar hooks cuando Stripe esté conectado:
//    import { useListPlans, useCreateCheckout, useGetSubscription } from "@workspace/api-client-react";
//
// 2. Para cargar planes dinámicos desde Stripe:
//    const { data: plans, isLoading } = useListPlans();
//
// 3. Para iniciar checkout:
//    const createCheckout = useCreateCheckout();
//    createCheckout.mutate({ data: { priceId: "price_xxx", userId: "user-1" } },
//      { onSuccess: (data) => { if (data.url) window.location.href = data.url; } }
//    );
//
// 4. Para verificar suscripción activa:
//    const { data: subscription } = useGetSubscription();
//    if (subscription?.active) { /* mostrar "Ya eres miembro Pro" */ }
//
// 5. IDs de precios (obtener del dashboard Stripe o del script seed-products):
//    MONTHLY_PRICE_ID = "price_..."
//    ANNUAL_PRICE_ID  = "price_..."
// ─────────────────────────────────────────────────────────────────────────────

const PLANS = [
  {
    id: "basic",
    name: "Plan Básico",
    description: "Acceso a los cursos de tu nivel asignado",
    monthlyPrice: 9,
    annualPrice: 79,
    features: [
      "1 nivel MCER asignado",
      "Ejercicios interactivos del libro",
      "Audios originales de la serie",
      "Test de progreso por unidad",
      "Certificado de nivel al completar",
    ],
    cta: "Empezar Básico",
    highlight: false,
  },
  {
    id: "pro",
    name: "Plan Pro",
    description: "Acceso completo a todos los niveles A1–C2",
    monthlyPrice: 19,
    annualPrice: 149,
    features: [
      "Todos los niveles A1–C2 desbloqueados",
      "Todas las series Pearson incluidas",
      "Ejercicios del Student Book + Workbook",
      "Audios y vídeos originales",
      "Test de nivelación ilimitados",
      "Certificados para todos los niveles",
      "Acceso anticipado a nuevos libros",
    ],
    cta: "Empezar Pro",
    highlight: true,
  },
];

const FEATURES_HIGHLIGHT = [
  { icon: <BookOpen className="w-5 h-5" />, label: "Speakout, Cutting Edge, Straightforward y más" },
  { icon: <Headphones className="w-5 h-5" />, label: "Audios originales de cada serie Pearson" },
  { icon: <FileText className="w-5 h-5" />, label: "Workbook digital interactivo por unidad" },
  { icon: <Award className="w-5 h-5" />, label: "Certificado MCER compartible en LinkedIn" },
];

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);
  const { toast } = useToast();

  // TODO: reemplazar con createCheckout.mutate() cuando Stripe esté conectado
  const handleSubscribe = (planId: string) => {
    toast({
      title: "Pagos próximamente",
      description: "La integración de pagos estará disponible muy pronto. ¡Gracias por tu interés!",
    });
    // STRIPE_TODO:
    // const priceId = isAnnual ? ANNUAL_PRICE_IDS[planId] : MONTHLY_PRICE_IDS[planId];
    // createCheckout.mutate({ data: { priceId, userId: "user-1" } }, {
    //   onSuccess: (data) => { if (data.url) window.location.href = data.url; },
    //   onError: () => toast({ title: "Error", description: "No se pudo iniciar el pago.", variant: "destructive" }),
    // });
  };

  return (
    <div className="min-h-screen bg-background pb-24">

      {/* Header */}
      <div className="bg-muted/30 py-20 border-b text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Aprende con los mejores libros.<br />
            <span className="text-primary italic">Avanza de nivel.</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-10">
            Acceso a todos los libros y ejercicios Pearson. Sin sorpresas. Cancela cuando quieras.
          </p>

          {/* Toggle mensual/anual */}
          <div className="inline-flex items-center bg-card border rounded-full p-1 shadow-sm">
            <button
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                !isAnnual ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => setIsAnnual(false)}
            >
              Mensual
            </button>
            <button
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${
                isAnnual ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => setIsAnnual(true)}
            >
              Anual{" "}
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider ${
                  isAnnual ? "bg-secondary/90 text-secondary-foreground" : "bg-secondary/20 text-secondary"
                }`}
              >
                Ahorra 30%
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* TODO: mostrar badge "Ya eres miembro Pro" cuando Stripe esté conectado
            STRIPE_TODO:
            {subscription?.active && (
              <div className="max-w-3xl mx-auto mb-12 bg-primary/10 border border-primary/20 rounded-xl p-6 text-center">
                <Shield className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="text-xl font-bold text-primary mb-2">Ya eres miembro Pro</h3>
                <p className="text-muted-foreground">Tu suscripción está activa hasta {subscription.currentPeriodEnd}.</p>
              </div>
            )}
        */}

        {/* Tarjetas de planes */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20">
          {PLANS.map((plan) => {
            const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
            const period = isAnnual ? "año" : "mes";

            return (
              <Card
                key={plan.id}
                className={`relative overflow-hidden flex flex-col transition-all duration-300 ${
                  plan.highlight
                    ? "border-primary shadow-xl md:scale-105 z-10"
                    : "border-border/50 shadow-md"
                }`}
              >
                {plan.highlight && (
                  <div className="bg-primary text-primary-foreground text-center py-1.5 text-xs font-bold uppercase tracking-widest">
                    Más popular
                  </div>
                )}

                <CardHeader className="p-8 text-center border-b border-border/50 bg-muted/20">
                  <h3 className="text-2xl font-serif font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6 min-h-[40px]">{plan.description}</p>

                  <div className="flex items-end justify-center gap-1 mb-1">
                    <span className="text-5xl font-bold tracking-tighter">${price}</span>
                    <span className="text-muted-foreground font-medium mb-1">/{period}</span>
                  </div>

                  {isAnnual && (
                    <p className="text-sm text-secondary font-medium mt-2">
                      ${(price / 12).toFixed(2)}/mes · facturado anualmente
                    </p>
                  )}
                </CardHeader>

                <CardContent className="p-8 flex-1 flex flex-col">
                  <ul className="space-y-4 mb-8 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle2
                          className={`w-5 h-5 shrink-0 ${plan.highlight ? "text-primary" : "text-muted-foreground"}`}
                        />
                        <span className="text-sm font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    size="lg"
                    className="w-full h-14 text-lg"
                    variant={plan.highlight ? "default" : "outline"}
                    onClick={() => handleSubscribe(plan.id)}
                  >
                    {plan.cta}
                  </Button>
                  <p className="text-xs text-center text-muted-foreground mt-3">
                    {/* STRIPE_TODO: cambiar a "Pago seguro con Stripe" cuando esté conectado */}
                    Próximamente · Cancela cuando quieras
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Qué incluye */}
        <div className="max-w-3xl mx-auto mb-20">
          <h2 className="text-2xl font-serif font-bold text-center mb-8">Incluido en todos los planes</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {FEATURES_HIGHLIGHT.map((f) => (
              <div key={f.label} className="flex items-center gap-3 p-4 bg-card border rounded-xl">
                <div className="text-primary">{f.icon}</div>
                <span className="text-sm font-medium">{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-4 text-center max-w-2xl mx-auto">
          <Zap className="w-8 h-8 text-secondary mx-auto mb-4" />
          <h2 className="text-2xl font-serif font-bold mb-4">Preguntas frecuentes</h2>
          <div className="text-left space-y-6 mt-8">
            {[
              {
                q: "¿Cómo sé qué nivel me corresponde?",
                a: "Hacemos una prueba de nivelación gratuita de 20 minutos al registrarte. También puedes repetirla cuando quieras desde tu dashboard.",
              },
              {
                q: "¿Los libros Pearson son los oficiales?",
                a: "Los contenidos están basados en la metodología y estructura de las series Pearson, digitalizados en formato interactivo con ejercicios, audios y evaluaciones.",
              },
              {
                q: "¿Puedo cancelar en cualquier momento?",
                a: "Sí. Si cancelas, conservas el acceso hasta el final del periodo facturado. Sin penalizaciones.",
              },
              {
                q: "¿Cómo funciona el pago?",
                a: "Los pagos se procesan de forma segura con Stripe. Puedes usar tarjeta de crédito o débito. La integración estará disponible muy pronto.",
                // STRIPE_TODO: actualizar a "Pagos seguros con Stripe. Usamos cifrado TLS y no almacenamos datos de tarjeta."
              },
            ].map((item) => (
              <div key={item.q} className="border-b pb-6">
                <h3 className="font-bold mb-2">{item.q}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
