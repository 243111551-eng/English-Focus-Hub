import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { BookOpen, GraduationCap, LayoutDashboard, Menu, BarChart3 } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();

  const links = [
    { href: "/courses", label: "Cursos", icon: <BookOpen className="w-4 h-4 mr-2" /> },
    { href: "/placement", label: "Test de Nivel", icon: <BarChart3 className="w-4 h-4 mr-2" /> },
    { href: "/pricing", label: "Planes", icon: <GraduationCap className="w-4 h-4 mr-2" /> },
    { href: "/dashboard", label: "Mi Progreso", icon: <LayoutDashboard className="w-4 h-4 mr-2" /> },
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6 md:gap-10">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                <GraduationCap className="h-6 w-6" />
              </div>
              <span className="font-bold text-xl tracking-tight text-foreground">EnglishPro</span>
              <span className="hidden sm:inline-flex items-center text-xs font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded-full ml-1">Pearson</span>
            </Link>
            <nav className="hidden md:flex gap-6">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center text-sm font-medium transition-colors hover:text-primary ${
                    location === link.href ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-4">
              <Link href="/placement">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/5">
                  Test de Nivelación
                </Button>
              </Link>
              <Link href="/pricing">
                <Button>Empezar ahora</Button>
              </Link>
            </div>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Menú</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex items-center gap-2 mb-8 mt-2">
                  <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="font-bold text-lg">EnglishPro</span>
                </div>
                <nav className="flex flex-col gap-2">
                  {links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`flex items-center text-base font-medium p-3 rounded-md transition-colors ${
                        location === link.href
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      {link.icon}
                      {link.label}
                    </Link>
                  ))}
                  <div className="mt-6 pt-6 border-t space-y-3">
                    <Link href="/placement" className="w-full">
                      <Button variant="outline" className="w-full border-primary text-primary">
                        Test de Nivelación
                      </Button>
                    </Link>
                    <Link href="/pricing" className="w-full">
                      <Button className="w-full">Empezar ahora</Button>
                    </Link>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t bg-muted/40 py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="bg-primary/20 text-primary p-1 rounded-md">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <span className="font-semibold text-lg">EnglishPro</span>
              </div>
              <p className="text-sm text-muted-foreground max-w-xs">
                Plataforma de inglés basada en libros y metodología Pearson. Niveles A1–C2.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 text-sm">
              <div>
                <h4 className="font-semibold mb-3">Plataforma</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><Link href="/courses" className="hover:text-primary transition-colors">Cursos</Link></li>
                  <li><Link href="/placement" className="hover:text-primary transition-colors">Test de Nivel</Link></li>
                  <li><Link href="/pricing" className="hover:text-primary transition-colors">Planes</Link></li>
                  <li><Link href="/dashboard" className="hover:text-primary transition-colors">Mi Progreso</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Niveles</h4>
                <ul className="space-y-2 text-muted-foreground">
                  {["A1", "A2", "B1", "B2", "C1", "C2"].map((lvl) => (
                    <li key={lvl}>
                      <Link href={`/courses?level=${lvl.toLowerCase()}`} className="hover:text-primary transition-colors">
                        {lvl}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} EnglishPro · Contenido basado en metodología Pearson · Todos los derechos reservados
          </div>
        </div>
      </footer>
    </div>
  );
}
