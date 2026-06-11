import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useListCourses } from "@workspace/api-client-react";
import { Search, PlayCircle, Filter, BookOpen, Clock } from "lucide-react";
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

  const filteredCourses = courses?.filter(c => 
    searchQuery === "" || c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-muted/30 py-16 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Course Catalog</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Explore our comprehensive library of premium English courses designed for your professional success.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-12 items-center justify-between p-4 bg-card border rounded-2xl shadow-sm">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Search courses..." 
              className="pl-10 h-12 bg-background border-muted"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex w-full md:w-auto gap-4">
            <div className="w-full md:w-48">
              <Select value={level} onValueChange={setLevel}>
                <SelectTrigger className="h-12 bg-background">
                  <SelectValue placeholder="All Levels" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="h-12 bg-background">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Business">Business</SelectItem>
                  <SelectItem value="Grammar">Grammar</SelectItem>
                  <SelectItem value="Conversation">Conversation</SelectItem>
                  <SelectItem value="General">General</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Course Grid */}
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
            <h3 className="text-xl font-bold mb-2">No courses found</h3>
            <p className="text-muted-foreground">Try adjusting your filters or search query to find what you're looking for.</p>
            <Button variant="outline" className="mt-6" onClick={() => { setLevel("all"); setCategory("all"); setSearchQuery(""); }}>
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses?.map((course, i) => (
              <Link key={course.id} href={`/courses/${course.id}`}>
                <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-1 cursor-pointer border-border/50 group bg-card flex flex-col"
                      style={{ animationDelay: `${i * 100}ms` }}>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img 
                      src={course.imageUrl || getCourseImage(course.id)} 
                      alt={course.title} 
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <div className="bg-background/90 backdrop-blur text-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
                        {course.level}
                      </div>
                      {course.isFree && (
                        <div className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
                          Free
                        </div>
                      )}
                    </div>
                  </div>
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xs font-bold text-primary tracking-wider uppercase bg-primary/10 px-2 py-1 rounded-md">{course.category}</span>
                      <div className="flex items-center text-sm text-muted-foreground font-medium">
                        <Clock className="w-4 h-4 mr-1.5" />
                        {Math.floor(course.durationMinutes / 60)}h {course.durationMinutes % 60}m
                      </div>
                    </div>
                    <h3 className="font-serif font-bold text-xl mb-3 line-clamp-2 group-hover:text-primary transition-colors">{course.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1">
                      {course.description}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t mt-auto">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground">
                          {course.instructor?.charAt(0) || "T"}
                        </div>
                        <span className="text-sm font-medium">{course.instructor || "Expert Tutor"}</span>
                      </div>
                      <div className="flex items-center text-sm font-medium text-muted-foreground">
                        <PlayCircle className="w-4 h-4 mr-1.5" />
                        {course.totalLessons}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}