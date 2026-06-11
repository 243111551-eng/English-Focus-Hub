import { useState, useRef, useEffect } from "react";
import { useRoute, Link, useLocation } from "wouter";
import { 
  useGetLesson, 
  useGetCourse, 
  useGetLessonProgress, 
  useMarkProgress 
} from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { 
  ChevronLeft, CheckCircle, Circle, Play, Pause, 
  Volume2, Maximize, SkipBack, SkipForward, ArrowRight,
  List, X,
  FileText
} from "lucide-react";

export default function Lesson() {
  const [, params] = useRoute("/lessons/:id");
  const [, setLocation] = useLocation();
  const id = params?.id ? parseInt(params.id) : 0;
  const { toast } = useToast();
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const videoRef = useRef<HTMLDivElement>(null);

  const { data: lesson, isLoading: lessonLoading } = useGetLesson(id);
  const courseId = lesson?.courseId || 0;
  const { data: course, isLoading: courseLoading } = useGetCourse(courseId, { query: { enabled: !!courseId, queryKey: ['course', courseId] }});
  
  const { data: progress, refetch: refetchProgress } = useGetLessonProgress(id, { query: { enabled: !!id, queryKey: ['progress', id] }});
  const markProgress = useMarkProgress();

  const isCompleted = progress?.completed || false;

  const handleMarkComplete = () => {
    markProgress.mutate(
      { data: { lessonId: id, userId: "user-1", completed: !isCompleted } },
      {
        onSuccess: () => {
          toast({
            title: !isCompleted ? "Lesson completed!" : "Lesson marked incomplete",
            description: !isCompleted ? "Great job! Keep up the momentum." : "Progress updated.",
          });
          refetchProgress();
        }
      }
    );
  };

  const nextLesson = course?.lessons?.find(l => l.order > (lesson?.order || 0));
  const prevLesson = course?.lessons?.find(l => l.order < (lesson?.order || 0));

  if (lessonLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col">
        <div className="h-16 border-b border-white/10 flex items-center px-4">
          <Skeleton className="h-8 w-8 rounded-full bg-white/10 mr-4" />
          <Skeleton className="h-6 w-48 bg-white/10" />
        </div>
        <div className="flex-1 flex">
          <div className="flex-1 p-8">
            <Skeleton className="h-[60vh] w-full bg-white/5 rounded-2xl mb-8" />
            <Skeleton className="h-8 w-1/3 bg-white/10 mb-4" />
            <Skeleton className="h-4 w-2/3 bg-white/10 mb-2" />
            <Skeleton className="h-4 w-1/2 bg-white/10" />
          </div>
          <div className="w-80 border-l border-white/10 p-6 hidden lg:block">
            <Skeleton className="h-6 w-32 bg-white/10 mb-8" />
            <Skeleton className="h-12 w-full bg-white/5 mb-4" />
            <Skeleton className="h-12 w-full bg-white/5 mb-4" />
            <Skeleton className="h-12 w-full bg-white/5" />
          </div>
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background">
        <h1 className="text-2xl font-bold mb-4">Lesson not found</h1>
        <Button onClick={() => setLocation('/courses')}>Browse Courses</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="h-16 border-b border-white/10 bg-slate-950/80 backdrop-blur-md flex items-center justify-between px-4 sm:px-6 sticky top-0 z-50">
        <div className="flex items-center gap-4 min-w-0">
          <Link href={`/courses/${courseId}`}>
            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white hover:bg-white/10 shrink-0">
              <ChevronLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-0.5 truncate">
              {course?.title || "Course"}
            </div>
            <h1 className="font-medium text-sm sm:text-base truncate">
              {lesson.order}. {lesson.title}
            </h1>
          </div>
        </div>
        
        <div className="flex items-center gap-3 shrink-0">
          <Button 
            variant="outline" 
            size="sm"
            className={`border-white/20 hidden sm:flex ${isCompleted ? 'bg-primary/20 text-primary border-primary/30 hover:bg-primary/30' : 'bg-transparent text-slate-300 hover:text-white hover:bg-white/10'}`}
            onClick={handleMarkComplete}
            disabled={markProgress.isPending}
          >
            {isCompleted ? <CheckCircle className="w-4 h-4 mr-2" /> : <Circle className="w-4 h-4 mr-2" />}
            {isCompleted ? 'Completed' : 'Mark Complete'}
          </Button>
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-slate-400 hover:text-white hover:bg-white/10 lg:hidden"
            onClick={() => setShowSidebar(!showSidebar)}
          >
            {showSidebar ? <X className="w-5 h-5" /> : <List className="w-5 h-5" />}
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Content Area */}
        <main className={`flex-1 overflow-y-auto ${showSidebar ? 'hidden lg:block' : 'block'}`}>
          <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
            
            {/* Video Player Mockup */}
            <div className="w-full bg-black aspect-video rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl relative group mb-8 ring-1 ring-white/10">
              {lesson.type === 'video' ? (
                <>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div 
                      className="w-20 h-20 bg-primary/90 text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-primary transition-all hover:scale-105 shadow-[0_0_30px_rgba(var(--primary),0.3)] backdrop-blur-sm"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-2" />}
                    </div>
                  </div>
                  
                  {/* Fake Controls */}
                  <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-full bg-white/20 h-1.5 rounded-full mb-4 cursor-pointer overflow-hidden relative">
                      <div className="absolute inset-y-0 left-0 bg-primary w-1/3"></div>
                    </div>
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center gap-4">
                        <button className="hover:text-primary transition-colors"><Play className="w-5 h-5" /></button>
                        <button className="hover:text-primary transition-colors"><SkipBack className="w-5 h-5" /></button>
                        <button className="hover:text-primary transition-colors"><SkipForward className="w-5 h-5" /></button>
                        <button className="hover:text-primary transition-colors"><Volume2 className="w-5 h-5" /></button>
                        <span className="text-xs font-medium text-white/70">04:20 / {lesson.durationMinutes}:00</span>
                      </div>
                      <div>
                        <button className="hover:text-primary transition-colors"><Maximize className="w-5 h-5" /></button>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-4 text-slate-400">
                    <FileText className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Reading Assignment</h3>
                  <p className="text-slate-400 max-w-md">Read the content below to complete this lesson.</p>
                </div>
              )}
            </div>

            {/* Lesson Content */}
            <div className="prose prose-invert prose-slate max-w-none mb-12">
              <h2 className="text-3xl font-serif font-bold text-white mb-6 tracking-tight">{lesson.title}</h2>
              {lesson.content ? (
                <div dangerouslySetInnerHTML={{ __html: lesson.content }} />
              ) : (
                <div className="text-slate-300 leading-relaxed text-lg">
                  <p className="mb-6">{lesson.description || "In this lesson, we will cover important concepts to advance your English fluency."}</p>
                  <p className="mb-6">Listen carefully to the pronunciation and try to repeat the phrases out loud. Shadowing is one of the most effective techniques for improving your accent and rhythm.</p>
                  
                  <div className="bg-white/5 p-6 rounded-xl border border-white/10 my-8">
                    <h4 className="text-primary font-bold mb-4 uppercase tracking-wider text-sm">Key Vocabulary</h4>
                    <ul className="space-y-3 m-0 p-0 list-none text-base">
                      <li className="flex items-baseline gap-3"><span className="text-white font-semibold min-w-[120px]">Leverage</span> <span>To use something to maximum advantage.</span></li>
                      <li className="flex items-baseline gap-3"><span className="text-white font-semibold min-w-[120px]">Synergy</span> <span>The interaction of elements that when combined produce a total effect.</span></li>
                      <li className="flex items-baseline gap-3"><span className="text-white font-semibold min-w-[120px]">Bandwidth</span> <span>The capacity to deal with a situation.</span></li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Mark Complete */}
            <div className="sm:hidden mb-12 flex justify-center">
              <Button 
                size="lg"
                className={`w-full ${isCompleted ? 'bg-primary/20 text-primary hover:bg-primary/30' : ''}`}
                onClick={handleMarkComplete}
                disabled={markProgress.isPending}
              >
                {isCompleted ? <CheckCircle className="w-5 h-5 mr-2" /> : <Circle className="w-5 h-5 mr-2" />}
                {isCompleted ? 'Completed' : 'Mark as Complete'}
              </Button>
            </div>

            {/* Next/Prev Navigation */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
              {prevLesson ? (
                <Link href={`/lessons/${prevLesson.id}`} className="w-full sm:w-auto">
                  <Button variant="outline" className="w-full bg-transparent border-white/20 text-slate-300 hover:text-white hover:bg-white/5">
                    <ChevronLeft className="w-4 h-4 mr-2" /> Previous Lesson
                  </Button>
                </Link>
              ) : <div className="hidden sm:block"></div>}
              
              {nextLesson ? (
                <Link href={`/lessons/${nextLesson.id}`} className="w-full sm:w-auto">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Next Lesson <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              ) : (
                <Link href={`/courses/${courseId}`} className="w-full sm:w-auto">
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/10">
                    Finish Course
                  </Button>
                </Link>
              )}
            </div>
            
          </div>
        </main>

        {/* Course Syllabus Sidebar */}
        <aside className={`w-full lg:w-80 xl:w-96 border-l border-white/10 bg-slate-950/50 flex flex-col absolute lg:relative inset-y-0 right-0 z-40 transform transition-transform duration-300 ${showSidebar ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}`}>
          <div className="p-4 border-b border-white/10 bg-slate-900/50">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-400">Course Syllabus</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {course?.lessons?.map((l) => {
              const isActive = l.id === lesson.id;
              // we don't have progress for all lessons in this view easily without a separate query, 
              // so we'll just check if the current one is active
              return (
                <Link key={l.id} href={`/lessons/${l.id}`}>
                  <div className={`p-3 rounded-xl flex gap-3 cursor-pointer transition-colors ${isActive ? 'bg-primary/15 border border-primary/30' : 'hover:bg-white/5 border border-transparent'}`}>
                    <div className="mt-0.5">
                      {isActive && isCompleted ? (
                        <CheckCircle className="w-5 h-5 text-primary" />
                      ) : isActive ? (
                        <Play className="w-5 h-5 text-primary fill-primary/20" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-600" />
                      )}
                    </div>
                    <div>
                      <div className={`font-medium text-sm leading-tight mb-1 ${isActive ? 'text-primary' : 'text-slate-200'}`}>
                        {l.order}. {l.title}
                      </div>
                      <div className="text-xs text-slate-500 font-medium">{l.durationMinutes} min</div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}