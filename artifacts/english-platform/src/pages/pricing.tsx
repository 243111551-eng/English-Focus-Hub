import { useState } from "react";
import { useListPlans, useCreateCheckout, useGetSubscription } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle2, Star, Shield, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);
  const { toast } = useToast();
  
  const { data: plans, isLoading: plansLoading } = useListPlans();
  const { data: subscription } = useGetSubscription();
  const createCheckout = useCreateCheckout();

  const handleSubscribe = (priceId: string) => {
    createCheckout.mutate(
      { data: { priceId, userId: "user-1" } },
      {
        onSuccess: (data) => {
          if (data.url) {
            window.location.href = data.url;
          }
        },
        onError: () => {
          toast({
            title: "Checkout error",
            description: "Failed to initiate checkout. Please try again.",
            variant: "destructive"
          });
        }
      }
    );
  };

  const getPriceForInterval = (plan: any, interval: string) => {
    return plan.prices.find((p: any) => p.interval === interval);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-muted/30 py-20 border-b text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Invest in your English. <span className="text-primary italic">Advance your career.</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-10">
            Get unlimited access to our entire library of premium courses. No hidden fees. Cancel anytime.
          </p>
          
          <div className="inline-flex items-center bg-card border rounded-full p-1 shadow-sm">
            <button 
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${!isAnnual ? 'bg-primary text-primary-foreground shadow-md' : 'text-muted-foreground hover:text-foreground'}`}
              onClick={() => setIsAnnual(false)}
            >
              Monthly
            </button>
            <button 
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${isAnnual ? 'bg-primary text-primary-foreground shadow-md' : 'text-muted-foreground hover:text-foreground'}`}
              onClick={() => setIsAnnual(true)}
            >
              Annually <span className={`${isAnnual ? 'bg-secondary/90' : 'bg-secondary/20 text-secondary'} text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider`}>Save 20%</span>
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {subscription?.active && (
          <div className="max-w-3xl mx-auto mb-12 bg-primary/10 border border-primary/20 rounded-xl p-6 text-center">
            <Shield className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="text-xl font-bold text-primary mb-2">You are a Pro Member</h3>
            <p className="text-muted-foreground">Your subscription is active until {subscription.currentPeriodEnd}. Thank you for learning with us!</p>
          </div>
        )}

        {plansLoading ? (
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Skeleton className="h-[500px] w-full rounded-2xl" />
            <Skeleton className="h-[500px] w-full rounded-2xl" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {plans?.map((plan) => {
              const currentPrice = getPriceForInterval(plan, isAnnual ? 'year' : 'month');
              if (!currentPrice) return null;
              
              const isPro = plan.name.toLowerCase().includes('pro');
              const isCheckoutPending = createCheckout.isPending;

              return (
                <Card 
                  key={plan.id} 
                  className={`relative overflow-hidden flex flex-col ${isPro ? 'border-primary shadow-xl scale-100 md:scale-105 z-10' : 'border-border/50 shadow-md'}`}
                >
                  {isPro && (
                    <div className="bg-primary text-primary-foreground text-center py-1.5 text-xs font-bold uppercase tracking-widest">
                      Most Popular
                    </div>
                  )}
                  
                  <CardHeader className="p-8 text-center border-b border-border/50 bg-muted/20">
                    <h3 className="text-2xl font-serif font-bold mb-2">{plan.name}</h3>
                    <p className="text-muted-foreground text-sm mb-6 h-10">{plan.description}</p>
                    
                    <div className="flex items-end justify-center gap-1 mb-2">
                      <span className="text-5xl font-bold tracking-tighter">${currentPrice.unitAmount / 100}</span>
                      <span className="text-muted-foreground font-medium mb-1">/{isAnnual ? 'year' : 'mo'}</span>
                    </div>
                    
                    {isAnnual && isPro && (
                      <p className="text-sm text-secondary font-medium mt-2">Works out to ${(currentPrice.unitAmount / 100 / 12).toFixed(2)}/mo</p>
                    )}
                  </CardHeader>
                  
                  <CardContent className="p-8 flex-1 flex flex-col">
                    <ul className="space-y-4 mb-8 flex-1">
                      {plan.features?.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className={`w-5 h-5 shrink-0 ${isPro ? 'text-primary' : 'text-muted-foreground'}`} />
                          <span className="text-sm font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      size="lg" 
                      className={`w-full h-14 text-lg ${isPro ? '' : 'bg-slate-900 hover:bg-slate-800'}`}
                      variant={isPro ? "default" : "outline"}
                      onClick={() => handleSubscribe(currentPrice.id)}
                      disabled={isCheckoutPending || subscription?.active}
                    >
                      {isCheckoutPending ? "Processing..." : subscription?.active ? "Current Plan" : "Choose Plan"}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* FAQ Teaser */}
        <div className="mt-24 text-center max-w-2xl mx-auto">
          <Zap className="w-8 h-8 text-secondary mx-auto mb-4" />
          <h2 className="text-2xl font-serif font-bold mb-4">Questions?</h2>
          <p className="text-muted-foreground mb-8">
            You can cancel your subscription at any time from your dashboard. If you cancel, you'll retain access until the end of your billing period. We use Stripe for secure payments.
          </p>
        </div>
      </div>
    </div>
  );
}