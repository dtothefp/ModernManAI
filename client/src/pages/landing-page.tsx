import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { useEffect } from "react";

export default function LandingPage() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (user) {
      setLocation("/dashboard");
    }
  }, [user, setLocation]);

  const handleGetStarted = () => {
    setLocation("/survey");
  };

  const handleSignIn = () => {
    setLocation("/auth");
  };

  return (
    <div className="min-h-screen bg-nature-1 bg-cover bg-center bg-fixed flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <header className="flex justify-between items-center mb-16 fade-in">
          <div className="font-space text-2xl font-bold tracking-wider">
            Modern<span className="text-sage-400">Man</span>.ai
          </div>
          <button 
            onClick={handleSignIn}
            className="glass-effect px-6 py-2 rounded-full text-sm font-medium hover:bg-white/10 transition-all-smooth"
          >
            Sign In
          </button>
        </header>
        
        {/* Hero Content */}
        <div className="text-center space-y-8 fade-in">
          <h1 className="font-space text-6xl md:text-8xl font-bold tracking-tight leading-tight">
            Your Journey<br/>
            <span className="text-sage-400">To Wellness</span><br/>
            <span className="text-amber-400">Begins Here</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
            A holistic approach to men's mental wellness. Track your progress, build resilience, and connect with your authentic self.
          </p>
          <button 
            onClick={handleGetStarted}
            className="btn-organic px-10 py-4 rounded-full text-lg font-semibold"
          >
            Begin Your Journey
          </button>
        </div>
      </div>
    </div>
  );
}
