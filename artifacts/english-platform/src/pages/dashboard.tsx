import { Link } from "wouter";
import { useGetDashboard } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Flame, BookOpen, GraduationCap, Clock, Award, 
  ChevronRight, PlayCircle, Trophy, Sparkles
} from "lucide-react";
import course1Img from "@/assets/course-1.png";
import course2Img from "@/assets/course-2.png";
import course3Img from "@/assets/course-3.png";

export default function Dashboard() {
  const { data: dashboard, isLoading } = useGetDashboard();

  const getCourseImage = (id: number) => {
    if (id % 3 === 1) return course1Img;
    if (id % 3 === 2) return course2Img;
    return course3Img;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-muted/20 py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Skeleton className="h-12 w-64" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 w-full rounded-xl" />)}
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-64 w-full rounded-xl" />
              <Skeleton className="h-64 w-full rounded-xl" />
            </div>
            <Skeleton className="h-96 w-full rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/20 pb-24">
      <div className="bg-primary text-primary-foreground py-12 md:py-16 pb-24 md:pb-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">Welcome back, Student!</h1>
              <p className="text-primary-foreground/80 text-lg">You're making great progress. Keep it up!</p>
            </div>
            {dashboard?.subscriptionStatus === 'active' ? (
              <div className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 shadow-lg">
                <Sparkles className="w-4 h-4" /> Pro Member
              </div>
            ) : (
              <Link href="/pricing">
                <Button variant="secondary" className="font-bold shadow-lg">
                  Upgrade to Pro
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-12 md:-mt-16">
        {/* Top Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="shadow-md border-0">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-3">
                <Flame className="w-6 h-6" />
              </div>
              <div className="text-2xl font-bold font-serif">{dashboard?.currentStreak || 0}</div>
              <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mt-1">Day Streak</div>
            </CardContent>
          </Card>
          
          <Card className="shadow-md border-0">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="text-2xl font-bold font-serif">{dashboard?.enrolledCourses || 0}</div>
              <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mt-1">Enrolled</div>
            </CardContent>
          </Card>

          <Card className="shadow-md border-0">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3">
                <PlayCircle className="w-6 h-6" />
              </div>
              <div className="text-2xl font-bold font-serif">{dashboard?.totalLessonsCompleted || 0}</div>
              <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mt-1">Lessons</div>
            </CardContent>
          </Card>

          <Card className="shadow-md border-0">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center mb-3">
                <Award className="w-6 h-6" />
              </div>
              <div className="text-2xl font-bold font-serif">{dashboard?.completedCourses || 0}</div>
              <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mt-1">Certificates</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content: Current Courses */}
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-2xl font-serif font-bold">Your Learning Path</h2>
            
            {dashboard?.enrollments && dashboard.enrollments.length > 0 ? (
              <div className="space-y-4">
                {dashboard.enrollments.map((enrollment) => {
                  const course = enrollment.course;
                  if (!course) return null;
                  
                  const percentComplete = enrollment.totalLessons > 0 
                    ? Math.round((enrollment.completedLessons / enrollment.totalLessons) * 100) 
                    : 0;

                  return (
                    <Card key={enrollment.id} className="overflow-hidden hover:shadow-md transition-shadow border-border/50">
                      <div className="flex flex-col sm:flex-row">
                        <div className="sm:w-48 h-32 sm:h-auto relative shrink-0">
                          <img 
                            src={course.imageUrl || getCourseImage(course.id)} 
                            alt={course.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-6 flex-1 flex flex-col">
                          <div className="flex justify-between items-start mb-2 gap-4">
                            <h3 className="font-bold font-serif text-lg leading-tight group-hover:text-primary transition-colors">
                              {course.title}
                            </h3>
                            {percentComplete === 100 ? (
                              <div className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded flex items-center gap-1 shrink-0">
                                <Trophy className="w-3 h-3" /> Done
                              </div>
                            ) : null}
                          </div>
                          
                          <div className="flex items-center text-sm text-muted-foreground mb-6">
                            <GraduationCap className="w-4 h-4 mr-1" /> {course.level} 
                            <span className="mx-2">•</span>
                            <Clock className="w-4 h-4 mr-1" /> {enrollment.completedLessons}/{enrollment.totalLessons} lessons
                          </div>
                          
                          <div className="mt-auto">
                            <div className="flex justify-between text-xs font-medium mb-2">
                              <span>{percentComplete}% Complete</span>
                            </div>
                            <Progress value={percentComplete} className="h-2 mb-4" />
                            
                            <div className="flex justify-end">
                              <Link href={`/courses/${course.id}`}>
                                <Button variant={percentComplete === 100 ? "outline" : "default"} size="sm">
                                  {percentComplete === 100 ? "Review Course" : "Continue Learning"} <ChevronRight className="w-4 h-4 ml-1" />
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <Card className="border-dashed bg-transparent shadow-none">
                <CardContent className="p-12 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                    <BookOpen className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Start your journey</h3>
                  <p className="text-muted-foreground mb-6 max-w-sm">You haven't enrolled in any courses yet. Explore our catalog to find the right course for you.</p>
                  <Link href="/courses">
                    <Button>Browse Catalog</Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar: Activity & Status */}
          <div className="lg:col-span-1 space-y-8">
            <Card className="shadow-sm border-border/50">
              <CardHeader>
                <CardTitle className="font-serif">Recent Activity</CardTitle>
                <CardDescription>Your latest learning milestones</CardDescription>
              </CardHeader>
              <CardContent>
                {dashboard?.recentActivity && dashboard.recentActivity.length > 0 ? (
                  <div className="space-y-6">
                    {dashboard.recentActivity.map((activity, i) => (
                      <div key={i} className="flex gap-4 relative">
                        {i !== dashboard.recentActivity.length - 1 && (
                          <div className="absolute left-[11px] top-8 bottom-[-24px] w-px bg-border/60"></div>
                        )}
                        <div className="relative z-10 shrink-0">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center ring-4 ring-card ${
                            activity.type === 'lesson_completed' ? 'bg-primary/20 text-primary' : 
                            activity.type === 'course_enrolled' ? 'bg-blue-100 text-blue-600' :
                            'bg-yellow-100 text-yellow-600'
                          }`}>
                            {activity.type === 'lesson_completed' ? <PlayCircle className="w-3 h-3" /> : 
                             activity.type === 'course_enrolled' ? <BookOpen className="w-3 h-3" /> :
                             <Award className="w-3 h-3" />}
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{activity.description}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{activity.date}</p>
                          {activity.courseTitle && (
                            <p className="text-xs text-primary font-medium mt-1">{activity.courseTitle}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 text-sm text-muted-foreground">
                    No recent activity. Time to start learning!
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="bg-slate-900 text-white shadow-xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                <GraduationCap className="w-32 h-32 transform rotate-12" />
              </div>
              <CardContent className="p-6 relative z-10">
                <h3 className="font-bold text-lg mb-2">¿Cuál es tu nivel?</h3>
                <p className="text-slate-400 text-sm mb-6">Haz el test de nivelación gratuito y te asignamos el libro Pearson correcto.</p>
                <Link href="/placement">
                  <Button variant="secondary" className="w-full font-bold">
                    Hacer test de nivelación
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}