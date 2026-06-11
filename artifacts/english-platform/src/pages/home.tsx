import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useGetCourseStats, useGetFeaturedCourses, useListPlans } from "@workspace/api-client-react";
import { BookOpen, GraduationCap, Globe2, Award, Users, PlayCircle, ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import heroImg from "@/assets/hero.png";
import course1Img from "@/assets/course-1.png";
import course2Img from "@/assets/course-2.png";
import course3Img from "@/assets/course-3.png";

export default function Home() {
  const { data: stats } = useGetCourseStats();
  const { data: featuredCourses } = useGetFeaturedCourses();
  const { data: plans } = useListPlans();

  const getCourseImage = (id: number) => {
    if (id % 3 === 1) return course1Img;
    if (id % 3 === 2) return course2Img;
    return course3Img;
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background pt-20 pb-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
                <Globe2 className="w-4 h-4" />
                <span>Master English. Unlock the World.</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight tracking-tight mb-6">
                Fluency for serious <span className="text-primary italic">professionals.</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
                EnglishPro is the premium learning platform that feels like having a private tutor. Structured, encouraging, and built for your career.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/courses">
                  <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 group">
                    Explore Courses
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 border-primary text-primary hover:bg-primary/5">
                    View Pricing
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl transform rotate-3 scale-105"></div>
              <img src={heroImg} alt="Students learning in a modern language school" className="relative rounded-3xl shadow-2xl object-cover w-full h-auto aspect-video" />
              
              <div className="absolute -bottom-6 -left-6 bg-card border shadow-xl rounded-xl p-4 flex items-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
                <div className="bg-secondary/20 text-secondary-foreground p-3 rounded-full">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-lg">{stats?.totalStudents ? `${stats.totalStudents.toLocaleString()}+` : "10,000+"}</div>
                  <div className="text-sm text-muted-foreground">Active Learners</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center justify-center p-4">
              <Users className="w-8 h-8 mb-4 opacity-80" />
              <div className="text-4xl font-bold font-serif mb-2">{stats?.totalStudents ? stats.totalStudents.toLocaleString() : "10,000"}+</div>
              <div className="text-primary-foreground/80 font-medium">Active Students</div>
            </div>
            <div className="flex flex-col items-center justify-center p-4">
              <BookOpen className="w-8 h-8 mb-4 opacity-80" />
              <div className="text-4xl font-bold font-serif mb-2">{stats?.totalCourses || "50"}+</div>
              <div className="text-primary-foreground/80 font-medium">Premium Courses</div>
            </div>
            <div className="flex flex-col items-center justify-center p-4">
              <PlayCircle className="w-8 h-8 mb-4 opacity-80" />
              <div className="text-4xl font-bold font-serif mb-2">{stats?.totalLessons ? stats.totalLessons.toLocaleString() : "1,200"}+</div>
              <div className="text-primary-foreground/80 font-medium">Video Lessons</div>
            </div>
            <div className="flex flex-col items-center justify-center p-4">
              <GraduationCap className="w-8 h-8 mb-4 opacity-80" />
              <div className="text-4xl font-bold font-serif mb-2">98%</div>
              <div className="text-primary-foreground/80 font-medium">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Featured Learning Paths</h2>
              <p className="text-lg text-muted-foreground">Hand-picked courses designed to take you from basics to business fluency.</p>
            </div>
            <Link href="/courses">
              <Button variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10">
                View all courses <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses?.map((course, i) => (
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
                      <div className="flex items-center text-sm text-muted-foreground">
                        <PlayCircle className="w-4 h-4 mr-1" />
                        {course.totalLessons} lessons
                      </div>
                    </div>
                    <h3 className="font-serif font-bold text-xl mb-2 line-clamp-2 group-hover:text-primary transition-colors">{course.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                      {course.description}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t">
                      <span className="text-sm font-medium">{course.instructor || "Expert Tutor"}</span>
                      {course.isFree ? (
                        <span className="text-sm font-bold text-secondary">Free Course</span>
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

      {/* Benefits Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Why choose EnglishPro?</h2>
            <p className="text-lg text-muted-foreground">We focus on real-world application, not just grammar drills. Your career demands more than just basic phrases.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Structured Curriculum</h3>
              <p className="text-muted-foreground leading-relaxed">Carefully crafted learning paths that build upon each other. No random vocabulary, just clear progression.</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto bg-secondary/10 text-secondary-foreground rounded-2xl flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-primary-foreground transition-colors duration-300">
                <Globe2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Business Focused</h3>
              <p className="text-muted-foreground leading-relaxed">Learn the English actually used in modern workplaces, negotiations, and international meetings.</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Premium Quality</h3>
              <p className="text-muted-foreground leading-relaxed">Cinematic video lessons, comprehensive study materials, and native-speaker instructors.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-24 bg-muted/50 border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Invest in your career</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join thousands of professionals who have transformed their careers by mastering English. Get unlimited access to all courses, materials, and certificates.
              </p>
              <ul className="space-y-4 mb-8">
                {["Unlimited access to 50+ premium courses", "Downloadable study materials and exercises", "Certificate of completion for every course", "Ad-free learning experience"].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="/pricing">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg">
                  View Subscription Plans
                </Button>
              </Link>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 transform -rotate-3 rounded-3xl"></div>
              <Card className="relative bg-card shadow-2xl border-primary/20">
                <CardContent className="p-8 md:p-12 text-center">
                  <div className="inline-block bg-secondary/20 text-secondary-foreground font-bold px-4 py-1.5 rounded-full mb-6 text-sm uppercase tracking-widest">
                    Most Popular
                  </div>
                  <h3 className="text-2xl font-serif font-bold mb-2">Annual Pro Plan</h3>
                  <div className="flex items-baseline justify-center gap-1 mb-6">
                    <span className="text-5xl font-bold tracking-tighter">$149</span>
                    <span className="text-muted-foreground font-medium">/year</span>
                  </div>
                  <p className="text-muted-foreground mb-8">Works out to just $12.41 per month. Cancel anytime.</p>
                  <Link href="/pricing">
                    <Button size="lg" className="w-full h-14 text-lg">
                      Get Started Today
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