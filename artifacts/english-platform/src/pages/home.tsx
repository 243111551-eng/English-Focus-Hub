import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useGetCourseStats, useGetFeaturedCourses } from "@workspace/api-client-react";
import { BookOpen, GraduationCap, Globe2, Award, Users, ArrowRight, CheckCircle2, ChevronRight, FileText, BarChart3, Layers } from "lucide-react";
import heroImg from "@/assets/hero.png";
import course1Img from "@/assets/course-1.png";
import course2Img from "@/assets/course-2.png";
import course3Img from "@/assets/course-3.png";

const CEFR_LEVELS = [
  { code: "A1", label: "Starter", color: "bg-emerald-100 text-emerald-800 border-emerald-200", desc: "Cero conocimiento del inglés" },
  { code: "A2", label: "Elementary", color: "bg-teal-100 text-teal-800 border-teal-200", desc: "Palabras y frases básicas" },
  { code: "B1", label: "Pre-Intermediate", color: "bg-sky-100 text-sky-800 border-sky-200", desc: "Situaciones cotidianas" },
  { code: "B2", label: "Intermediate", color: "bg-blue-100 text-blue-800 border-blue-200", desc: "Conversaciones fluidas" },
  { code: "C1", label: "Upper-Intermediate", color: "bg-violet-100 text-violet-800 border-violet-200", desc: "Uso avanzado y profesional" },
  { code: "C2", label: "Advanced", color: "bg-rose-100 text-rose-800 border-rose-200", desc: "Dominio casi nativo" },
];

const PEARSON_SERIES = [
  { name: "Speakout", desc: "Con contenido de BBC. Enfocado en comunicación oral y comprensión auditiva real.", icon: "🎙️" },
  { name: "Cutting Edge", desc: "Gramática progresiva con tareas comunicativas y vocabulario por bloques temáticos.", icon: "✂️" },
  { name: "New English File", desc: "Pronunciación, gramática y vocabulario integrados en situaciones reales de la vida.", icon: "📂" },
  { name: "Straightforward", desc: "Currículo directo al punto, sin relleno. Progresión clara de A1 a C1.", icon: "➡️" },
];

export default function Home() {
  const { data: stats } = useGetCourseStats();
  const { data: featuredCourses } = useGetFeaturedCourses();

  const getCourseImage = (id: number) => {
    if (id % 3 === 1) return course1Img;
    if (id % 3 === 2) return course2Img;
    return course3Img;
  };

  return (
    <div className="flex flex-col min-h-screen">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-background pt-20 pb-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
                <BookOpen className="w-4 h-4" />
                <span>Metodología Pearson · Niveles A1–C2</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight tracking-tight mb-6">
                Aprende inglés con los <span className="text-primary italic">mejores libros del mundo.</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
                Plataforma de nivelación basada en libros y ejercicios Pearson. Detectamos tu nivel MCER,
                te ubicamos en el libro correcto y avanzas lección a lección con ejercicios reales.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/placement">
                  <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 group">
                    Hacer prueba de nivelación
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/courses">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 border-primary text-primary hover:bg-primary/5">
                    Ver cursos por nivel
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl transform rotate-3 scale-105"></div>
              <img src={heroImg} alt="Estudiantes aprendiendo inglés con libros Pearson" className="relative rounded-3xl shadow-2xl object-cover w-full h-auto aspect-video" />
              <div className="absolute -bottom-6 -left-6 bg-card border shadow-xl rounded-xl p-4 flex items-center gap-4">
                <div className="bg-secondary/20 text-secondary-foreground p-3 rounded-full">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-lg">{stats?.totalStudents ? `${stats.totalStudents.toLocaleString()}+` : "10,000+"}</div>
                  <div className="text-sm text-muted-foreground">Estudiantes nivelados</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Niveles MCER ── */}
      <section className="py-20 bg-muted/30 border-y">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Escala MCER de Referencia</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              El Marco Común Europeo de Referencia (MCER) define 6 niveles. Nuestra prueba de nivelación
              te ubica exactamente y abre el libro Pearson correspondiente.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CEFR_LEVELS.map((lvl) => (
              <Link key={lvl.code} href={`/courses?level=${lvl.code.toLowerCase()}`}>
                <div className={`border rounded-2xl p-4 text-center cursor-pointer hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 ${lvl.color}`}>
                  <div className="text-3xl font-black mb-1">{lvl.code}</div>
                  <div className="text-sm font-bold mb-2">{lvl.label}</div>
                  <div className="text-xs opacity-75 leading-tight">{lvl.desc}</div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/placement">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/5">
                ¿No sabes tu nivel? → Hacer test gratuito
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center justify-center p-4">
              <Users className="w-8 h-8 mb-4 opacity-80" />
              <div className="text-4xl font-bold font-serif mb-2">{stats?.totalStudents ? stats.totalStudents.toLocaleString() : "10,000"}+</div>
              <div className="text-primary-foreground/80 font-medium">Estudiantes activos</div>
            </div>
            <div className="flex flex-col items-center justify-center p-4">
              <BookOpen className="w-8 h-8 mb-4 opacity-80" />
              <div className="text-4xl font-bold font-serif mb-2">{stats?.totalCourses || "24"}+</div>
              <div className="text-primary-foreground/80 font-medium">Cursos Pearson</div>
            </div>
            <div className="flex flex-col items-center justify-center p-4">
              <FileText className="w-8 h-8 mb-4 opacity-80" />
              <div className="text-4xl font-bold font-serif mb-2">{stats?.totalLessons ? stats.totalLessons.toLocaleString() : "800"}+</div>
              <div className="text-primary-foreground/80 font-medium">Ejercicios del libro</div>
            </div>
            <div className="flex flex-col items-center justify-center p-4">
              <GraduationCap className="w-8 h-8 mb-4 opacity-80" />
              <div className="text-4xl font-bold font-serif mb-2">6</div>
              <div className="text-primary-foreground/80 font-medium">Niveles MCER</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Series Pearson ── */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Libros y series incluidos</h2>
            <p className="text-lg text-muted-foreground">
              Trabajamos con las colecciones más reconocidas de Pearson. Cada unidad del libro
              se convierte en lecciones interactivas, ejercicios y evaluaciones.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PEARSON_SERIES.map((series) => (
              <Card key={series.name} className="border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{series.icon}</div>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{series.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{series.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cursos destacados ── */}
      <section className="py-24 bg-muted/30 border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Cursos más populares</h2>
              <p className="text-lg text-muted-foreground">Basados en los libros del catálogo Pearson, con ejercicios reales de cada unidad.</p>
            </div>
            <Link href="/courses">
              <Button variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10">
                Ver todos los niveles <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses?.map((course) => (
              <Link key={course.id} href={`/courses/${course.id}`}>
                <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border-border/50 group bg-card">
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={course.imageUrl || getCourseImage(course.id)}
                      alt={course.title}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-background/90 backdrop-blur text-foreground px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                      {course.level}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-medium text-primary">{course.category}</span>
                      <span className="text-sm text-muted-foreground">{course.totalLessons} lecciones</span>
                    </div>
                    <h3 className="font-serif font-bold text-xl mb-2 line-clamp-2 group-hover:text-primary transition-colors">{course.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-4">{course.description}</p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t">
                      <span className="text-sm font-medium">{course.instructor || "Pearson Certified"}</span>
                      {course.isFree ? (
                        <span className="text-sm font-bold text-secondary">Gratis</span>
                      ) : (
                        <span className="text-sm font-bold text-foreground">Premium</span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Metodología ── */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">¿Cómo funciona?</h2>
            <p className="text-lg text-muted-foreground">Tres pasos para empezar a aprender con la metodología Pearson.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: <BarChart3 className="w-8 h-8" />, title: "1. Prueba de nivelación", desc: "Completa nuestro test gratuito de 20 minutos. Te ubicamos en tu nivel MCER exacto (A1–C2).", color: "bg-primary/10 text-primary" },
              { icon: <Layers className="w-8 h-8" />, title: "2. Tu libro asignado", desc: "Accedes al libro Pearson de tu nivel. Cada unidad incluye vocabulario, gramática y ejercicios del libro.", color: "bg-secondary/10 text-secondary-foreground" },
              { icon: <GraduationCap className="w-8 h-8" />, title: "3. Avanza y certifícate", desc: "Completa las unidades, acumula puntos y obtén tu certificado de nivel para compartir en LinkedIn.", color: "bg-primary/10 text-primary" },
            ].map((step) => (
              <div key={step.title} className="text-center group">
                <div className={`w-16 h-16 mx-auto ${step.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA suscripción ── */}
      <section className="py-24 bg-muted/50 border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Acceso completo a todos los libros</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Con tu suscripción tienes acceso ilimitado a todos los niveles, libros Pearson digitalizados,
                ejercicios interactivos, audios y certificados.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Todos los niveles A1–C2 desbloqueados",
                  "Ejercicios interactivos del workbook Pearson",
                  "Audios y vídeos originales de cada serie",
                  "Test de nivelación ilimitados",
                  "Certificado digital de cada nivel superado",
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="/pricing">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg">
                  Ver planes y precios
                </Button>
              </Link>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 transform -rotate-3 rounded-3xl"></div>
              <Card className="relative bg-card shadow-2xl border-primary/20">
                <CardContent className="p-8 md:p-12 text-center">
                  <div className="inline-block bg-secondary/20 text-secondary-foreground font-bold px-4 py-1.5 rounded-full mb-6 text-sm uppercase tracking-widest">
                    Más popular
                  </div>
                  <h3 className="text-2xl font-serif font-bold mb-2">Plan Anual Pro</h3>
                  {/* 
                    TODO: Precio dinámico desde Stripe
                    Conectar Stripe para mostrar precio real:
                    const { data: plans } = useListPlans();
                    plans?.find(p => p.interval === 'year')
                  */}
                  <div className="flex items-baseline justify-center gap-1 mb-6">
                    <span className="text-5xl font-bold tracking-tighter">$149</span>
                    <span className="text-muted-foreground font-medium">/año</span>
                  </div>
                  <p className="text-muted-foreground mb-8">Equivale a $12.41 al mes. Cancela cuando quieras.</p>
                  <Link href="/pricing">
                    <Button size="lg" className="w-full h-14 text-lg">
                      Comenzar ahora
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
