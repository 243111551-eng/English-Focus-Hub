import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";

export default function CheckoutSuccess() {
  return (
    <div className="min-h-[80vh] bg-background flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <Card className="max-w-md w-full shadow-2xl border-primary/20 overflow-hidden">
        <div className="bg-primary h-2 w-full"></div>
        <CardContent className="p-8 md:p-10 text-center">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          
          <h1 className="text-3xl font-serif font-bold mb-4">Payment Successful!</h1>
          
          <div className="inline-flex items-center gap-2 bg-secondary/20 text-secondary-foreground px-4 py-2 rounded-full font-bold text-sm mb-6">
            <Sparkles className="w-4 h-4" /> You are now a Pro Member
          </div>
          
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            Welcome to EnglishPro. Your account has been upgraded successfully and you now have unlimited access to our entire premium catalog.
          </p>
          
          <div className="space-y-4">
            <Link href="/courses">
              <Button className="w-full h-14 text-lg" size="lg">
                Explore Courses <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" className="w-full h-14 text-lg">
                Go to Dashboard
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}