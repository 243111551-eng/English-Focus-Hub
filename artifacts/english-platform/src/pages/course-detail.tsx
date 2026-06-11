import { useRoute, Link } from "wouter";
import { useGetCourse, useCreateEnrollment, useListEnrollments } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { 
  PlayCircle, Clock, BookOpen, GraduationCap, CheckCircle2, 
  Users, Star, ChevronLeft, ArrowRight, Video, FileText, CheckSquare
} from "lucide-react";
import course1Img from "@/assets/course-1.png";
import course2Img from "@/assets/course-2.png";
import course3Img from "@/assets/course-3.png";

export default function CourseDetail() {
  const [, params] = useRoute("/courses/:id");
  const id = params?.id ? parseInt(params.id) : 0;
  const { toast } = useToast();

  const { data: course, isLoading } = useGetCourse(id);
  const { data: enrollments, refetch: refetchEnrollments } = useListEnrollments();
  const createEnrollment = useCreateEnrollment();

  const isEnrolled = enrollments?.some(e => e.courseId === id);

  const getCourseImage = (courseId: number) => {
    if (courseId % 3 === 1) return course1Img;
    if (courseId % 3 === 2) return course2Img;
    return course3Img;
  };

  const handleEnroll = () => {
    if (isEnrolled) return;
    
    createEnrollment.mutate(
      { data: { courseId: id, userId: "user-1" } },
      {
        onSuccess: () => {
          toast({
            title: "Successfully enrolled!",
            description: "You can now start learning.",
          });
          refetchEnrollments();
        },
        onError: () => {
          toast({
            title: "Enrollment failed",
            description: "Please try again later or check your subscription.",
            variant: "destructive"
          });
        }
      }
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Skeleton className="h-[40vh] w-full" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-20 relative z-10">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Skeleton className="h-64 w-full rounded-2xl" />
              <Skeleton className="h-96 w-full rounded-2xl" />
            </div>
            <div className="lg:col-span-1">
              <Skeleton className="h-96 w-full rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background">
        <BookOpen className="w-16 h-16 text-muted-foreground mb-4 opacity-20" />
        <h1 className="text-2xl font-bold mb-2">Course not found</h1>
        <p className="text-muted-foreground mb-6">The course you're looking for doesn't exist.</p>
        <Link href="/courses">
          <Button>Back to Courses</Button>
        </Link>
      </div>
    );
  }

  const getLessonIcon = (type: string) => {
    switch (type) {
      case "video": return <Video className="w-5 h-5 text-primary" />;
      case "reading": return <FileText className="w-5 h-5 text-secondary" />;
      case "quiz": return <CheckSquare className="w-5 h-5 text-destructive" />;
      default: return <PlayCircle className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Hero Section */}
      <div className="relative h-[40vh] min-h-[400px] w-full bg-slate-900 overflow-hidden">
        <img 
          src={course.imageUrl || getCourseImage(course.id)} 
          alt={course.title}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        
        <div className="absolute inset-0 pt-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/courses">
              <Button variant="ghost" className="text-white hover:bg-white/20 hover:text-white -ml-4 mb-8">
                <ChevronLeft className="w-4 h-4 mr-2" /> Back to Catalog
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex gap-2 mb-4">
                <span className="bg-primary/20 text-primary backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {course.category}
                </span>
                <span className="bg-background/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm border border-border/50">
                  {course.level}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 drop-shadow-sm leading-tight">
                {course.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {course.description}
              </p>
            </div>

            <Card className="border-border/50 shadow-sm overflow-hidden bg-card">
              <div className="bg-muted/30 px-6 py-4 border-b">
                <h2 className="text-xl font-bold font-serif flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" /> Course Content
                </h2>
              </div>
              <CardContent className="p-0">
                <div className="divide-y">
                  {course.lessons?.map((lesson, index) => (
                    <div key={lesson.id} className="p-4 sm:p-6 hover:bg-muted/30 transition-colors flex items-start gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center font-bold text-sm text-muted-foreground border">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-1">
                          <h3 className="font-semibold text-base leading-snug flex items-center gap-2">
                            {lesson.title}
                            {lesson.isFree && <span className="bg-secondary/20 text-secondary-foreground text-[10px] px-2 py-0.5 rounded uppercase font-bold tracking-wider">Free Preview</span>}
                          </h3>
                          <span className="flex items-center text-sm text-muted-foreground flex-shrink-0">
                            <Clock className="w-3 h-3 mr-1" /> {lesson.durationMinutes}m
                          </span>
                        </div>
                        {lesson.description && (
                          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{lesson.description}</p>
                        )}
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground capitalize">
                            {getLessonIcon(lesson.type)}
                            {lesson.type}
                          </div>
                          
                          {isEnrolled || lesson.isFree ? (
                            <Link href={`/lessons/${lesson.id}`}>
                              <Button variant="link" size="sm" className="h-auto p-0 text-primary hover:text-primary/80 font-semibold">
                                Start Lesson <ArrowRight className="w-3 h-3 ml-1" />
                              </Button>
                            </Link>
                          ) : (
                            <span className="text-xs font-medium text-muted-foreground/50">Requires Enrollment</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {(!course.lessons || course.lessons.length === 0) && (
                    <div className="p-8 text-center text-muted-foreground">
                      No lessons available yet. Check back soon.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 border-primary/20 shadow-xl overflow-hidden">
              <div className="p-1 bg-gradient-to-r from-primary to-secondary"></div>
              <CardContent className="p-6 md:p-8">
                <div className="space-y-6">
                  {/* Action Button */}
                  <div>
                    {isEnrolled ? (
                      <div className="space-y-3">
                        <div className="bg-primary/10 text-primary font-medium p-3 rounded-lg flex items-center justify-center gap-2 border border-primary/20">
                          <CheckCircle2 className="w-5 h-5" /> You are enrolled
                        </div>
                        {course.lessons && course.lessons.length > 0 && (
                          <Link href={`/lessons/${course.lessons[0].id}`}>
                            <Button className="w-full h-14 text-lg" size="lg">
                              Continue Learning
                            </Button>
                          </Link>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Button 
                          className="w-full h-14 text-lg" 
                          size="lg"
                          onClick={handleEnroll}
                          disabled={createEnrollment.isPending}
                        >
                          {createEnrollment.isPending ? "Enrolling..." : "Enroll Now"}
                        </Button>
                        {!course.isFree && (
                          <p className="text-xs text-center text-muted-foreground">Requires an active subscription</p>
                        )}
                      </div>
                    )}
                  </div>

                  <hr />

                  {/* Meta Stats */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Duration</div>
                        <div className="font-semibold">{Math.floor(course.durationMinutes / 60)}h {course.durationMinutes % 60}m</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <PlayCircle className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Lessons</div>
                        <div className="font-semibold">{course.totalLessons} lessons</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Level</div>
                        <div className="font-semibold capitalize">{course.level}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Students Enrolled</div>
                        <div className="font-semibold">{course.studentsCount?.toLocaleString() || "New!"}</div>
                      </div>
                    </div>
                  </div>

                  <hr />

                  {/* Instructor */}
                  <div>
                    <h4 className="font-semibold mb-3">Taught by</h4>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-muted border-2 border-background shadow-sm flex items-center justify-center font-bold text-muted-foreground text-lg">
                        {course.instructor?.charAt(0) || "T"}
                      </div>
                      <div>
                        <div className="font-medium leading-none">{course.instructor || "Expert Tutor"}</div>
                        <div className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                          <Star className="w-3 h-3 text-secondary fill-secondary" />
                          <span>4.9 Instructor Rating</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}