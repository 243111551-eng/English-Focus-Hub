import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useListCourses } from "@workspace/api-client-react";
import { Search, BookOpen, Clock, BarChart3 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import course1Img from "@/assets/course-1.png";
import course2Img from "@/assets/course-2.png";
import course3Img from "@/assets/course-3.png";

const CEFR_LEVELS = [
  { value: "all", label: "Todos los niveles" },
  { value: "a1", label: "A1 – Starter" },
  { value: "a2", label: "A2 – Elementary" },
  { value: "b1", label: "B1 – Pre-Intermediate" },
  { value: "b2", label: "B2 – Intermediate" },
  { value: "c1", label: "C1 – Upper-Intermediate" },
  { value: "c2", label: "C2 – Advanced" },
];

const PEARSON_SERIES = [
  { value: "all", label: "Todas las series" },
  { value: "Speakout", label: "Speakout" },
  { value: "Cutting Edge", label: "Cutting Edge" },
  { value: "New English File", label: "New English File" },
  { value: "Straightforward", label: "Straightforward" },
  { value: "Nivelación", label: "Nivelación" },
];

const LEVEL_BADGE: Record<string, string> = {
  a1: "bg-emerald-100 text-emerald-800 border-emerald-200",
  a2: "bg-teal-100 text-teal-800 border-teal-200",
  b1: "bg-sky-100 text-sky-800 border-sky-200",
  b2: "bg-blue-100 text-blue-800 border-blue-200",
  c1: "bg-violet-100 text-violet-800 border-violet-200",
  c2: "bg-rose-100 text-rose-800 border-rose-200",
  beginner: "bg-emerald-100 text-emerald-800 border-emerald-200",
  intermediate: "bg-sky-100 text-sky-800 border-sky-200",
  advanced: "bg-violet-100 text-violet-800 border-violet-200",
};

export default function Courses() {
  const [level, setLevel] = useState<string>("all");
  const [category, setCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: courses, isLoading } = useListCourses({
    level: level !== "all" ? level : undefined,
    category: category !== "all" ? category : undefined,
  });

  const getCourseImage = (id: number) => {
    if (id % 3 === 1) return course1Img;
    if (id % 3 === 2) return course2Img;
    return course3Img;
  };

  const filteredCourses = courses?.filter((c) =>
    searchQuery === "" ||
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const levelBadge = (lvl: string) =>
    LEVEL_BADGE[lvl.toLowerCase()] ?? "bg-muted text-muted-foreground border-border";

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-muted/30 py-16 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-3">
            <BookOpen className="w-7 h-7 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">Catálogo Pearson</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Cursos por nivel MCER
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Cada curso está basado en un libro o serie Pearson. Elige tu nivel o{" "}
            <Link href="/placement">
              <span className="text-primary underline underline-offset-2 cursor-pointer hover:text-primary/80">
                haz el test gratuito
              </span>
            </Link>{" "}
            para que te lo asignemos.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Filtros MCER rápidos */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CEFR_LEVELS.slice(1).map((lvl) => (
            <button
              key={lvl.value}
              onClick={() => setLevel(level === lvl.value ? "all" : lvl.value)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-all duration-200
                ${level === lvl.value
                  ? "bg-primary text-primary-foreground border-primary shadow"
                  : "bg-muted text-muted-foreground border-border hover:border-primary hover:text-primary"
                }`}
            >
              {lvl.label}
            </button>
          ))}
        </div>

        {/* Filtros barra */}
        <div className="flex flex-col md:flex-row gap-4 mb-12 items-center justify-between p-4 bg-card border rounded-2xl shadow-sm">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Buscar cursos, series, nivel..."
              className="pl-10 h-12 bg-background border-muted"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex w-full md:w-auto gap-4">
            <div className="w-full md:w-52">
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="h-12 bg-background">
                  <SelectValue placeholder="Serie Pearson" />
                </SelectTrigger>
                <SelectContent>
                  {PEARSON_SERIES.map((s) => (
                    <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {(level !== "all" || category !== "all" || searchQuery) && (
              <Button
                variant="ghost"
                className="h-12 px-4 text-muted-foreground"
                onClick={() => { setLevel("all"); setCategory("all"); setSearchQuery(""); }}
              >
                Limpiar filtros
              </Button>
            )}
          </div>
        </div>

        {/* Resultados */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="overflow-hidden border-border/50">
                <Skeleton className="h-48 w-full rounded-none" />
                <CardContent className="p-6">
                  <Skeleton className="h-4 w-24 mb-4" />
                  <Skeleton className="h-6 w-full mb-2" />
                  <Skeleton className="h-4 w-full mb-6" />
                  <div className="flex justify-between">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-16" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredCourses?.length === 0 ? (
          <div className="text-center py-24 bg-card border rounded-2xl border-dashed">
            <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-bold mb-2">Sin resultados</h3>
            <p className="text-muted-foreground mb-6">
              No encontramos cursos con esos filtros. Prueba a cambiar el nivel o la serie.
            </p>
            <Button variant="outline" onClick={() => { setLevel("all"); setCategory("all"); setSearchQuery(""); }}>
              Ver todos los cursos
            </Button>
          </div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-6">
              {filteredCourses?.length} curso{filteredCourses?.length !== 1 ? "s" : ""} encontrado{filteredCourses?.length !== 1 ? "s" : ""}
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses?.map((course, i) => (
                <Link key={course.id} href={`/courses/${course.id}`}>
                  <Card
                    className="h-full overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-1 cursor-pointer border-border/50 group bg-card flex flex-col"
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={course.imageUrl || getCourseImage(course.id)}
                        alt={course.title}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                        <span className={`border px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${levelBadge(course.level)}`}>
                          {course.level.toUpperCase()}
                        </span>
                        {course.isFree && (
                          <span className="bg-secondary text-secondary-foreground px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
                            Gratis
                          </span>
                        )}
                      </div>
                    </div>
                    <CardContent className="p-6 flex-1 flex flex-col">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs font-bold text-primary tracking-wider uppercase bg-primary/10 px-2 py-1 rounded-md">
                          {course.category}
                        </span>
                        <div className="flex items-center text-sm text-muted-foreground font-medium">
                          <Clock className="w-3.5 h-3.5 mr-1.5" />
                          {Math.floor(course.durationMinutes / 60)}h {course.durationMinutes % 60 > 0 ? `${course.durationMinutes % 60}m` : ""}
                        </div>
                      </div>
                      <h3 className="font-serif font-bold text-xl mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1">
                        {course.description}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t mt-auto">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                            {course.instructor?.charAt(0) || "P"}
                          </div>
                          <span className="text-sm font-medium">{course.instructor || "Pearson Certified"}</span>
                        </div>
                        <div className="flex items-center text-sm font-medium text-muted-foreground">
                          <BarChart3 className="w-4 h-4 mr-1.5" />
                          {course.totalLessons} lecciones
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
