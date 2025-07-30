import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, Users, Brain, Heart, Shield } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";

interface SurveyAnswer {
  questionId: string;
  answer: string;
}

interface SurveyData {
  age: string;
  direction: string;
  potential: string;
  futureAnxiety: string;
  socialMedia: string;
  relationships: string;
  support: string;
}

const TOTAL_STEPS = 8;

export default function SurveyPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<SurveyData>({
    age: "",
    direction: "",
    potential: "",
    futureAnxiety: "",
    socialMedia: "",
    relationships: "",
    support: ""
  });
  const [, setLocation] = useLocation();
  const { user } = useAuth();

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      setLocation("/dashboard");
    }
  }, [user, setLocation]);

  const handleAnswer = (questionId: keyof SurveyData, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
    
    // Auto-advance after a short delay
    setTimeout(() => {
      if (currentStep < TOTAL_STEPS) {
        setCurrentStep(currentStep + 1);
      }
    }, 300);
  };

  const goBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      setLocation("/");
    }
  };

  const progress = (currentStep / TOTAL_STEPS) * 100;

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <AgeStep onAnswer={(answer) => handleAnswer("age", answer)} selected={answers.age} />
        );
      case 2:
        return (
          <DirectionStep onAnswer={(answer) => handleAnswer("direction", answer)} selected={answers.direction} />
        );
      case 3:
        return (
          <PotentialStep onAnswer={(answer) => handleAnswer("potential", answer)} selected={answers.potential} />
        );
      case 4:
        return (
          <FutureAnxietyStep onAnswer={(answer) => handleAnswer("futureAnxiety", answer)} selected={answers.futureAnxiety} />
        );
      case 5:
        return (
          <SocialMediaStep onAnswer={(answer) => handleAnswer("socialMedia", answer)} selected={answers.socialMedia} />
        );
      case 6:
        return (
          <RelationshipsStep onAnswer={(answer) => handleAnswer("relationships", answer)} selected={answers.relationships} />
        );
      case 7:
        return (
          <SupportStep onAnswer={(answer) => handleAnswer("support", answer)} selected={answers.support} />
        );
      case 8:
        return (
          <WelcomeStep onContinue={() => setLocation("/auth")} />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex flex-col">
      {/* Header */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={goBack}
            className="text-gray-400 hover:text-white p-2"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <div className="text-sm text-gray-400 font-space">
            {currentStep} / {TOTAL_STEPS}
          </div>
        </div>
        
        <Progress value={progress} className="h-2 bg-gray-700" />
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-6 pb-16">
        <div className="w-full max-w-2xl">
          {renderStep()}
        </div>
      </div>
    </div>
  );
}

// Age Selection Step
function AgeStep({ onAnswer, selected }: { onAnswer: (answer: string) => void; selected: string }) {
  return (
    <div className="text-center space-y-8 fade-in">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 font-space">
          What's your age?
        </h1>
        <p className="text-gray-300 text-lg">
          This helps us personalize your wellness journey
        </p>
      </div>
      
      <div className="space-y-4">
        {["18-29", "30-39", "40-49", "50+"].map((age) => (
          <Button
            key={age}
            onClick={() => onAnswer(age)}
            className={`w-full p-6 text-lg rounded-2xl transition-all duration-200 ${
              selected === age
                ? "bg-sage-500 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700 border-2 border-gray-700 hover:border-gray-600"
            }`}
          >
            {age}
          </Button>
        ))}
      </div>
    </div>
  );
}

// Direction Step
function DirectionStep({ onAnswer, selected }: { onAnswer: (answer: string) => void; selected: string }) {
  return (
    <div className="text-center space-y-8 fade-in">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 font-space">
          How often do you feel a clear sense of direction in your life?
        </h1>
      </div>
      
      <div className="space-y-4">
        {[
          "Always",
          "Most of the time", 
          "Occasionally",
          "Rarely",
          "Never"
        ].map((option) => (
          <Button
            key={option}
            onClick={() => onAnswer(option)}
            className={`w-full p-6 text-lg rounded-2xl transition-all duration-200 ${
              selected === option
                ? "bg-sage-500 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700 border-2 border-gray-700 hover:border-gray-600"
            }`}
          >
            {option}
          </Button>
        ))}
      </div>
    </div>
  );
}

// Potential Step
function PotentialStep({ onAnswer, selected }: { onAnswer: (answer: string) => void; selected: string }) {
  return (
    <div className="text-center space-y-8 fade-in">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 font-space">
          Are you currently living up to your full potential?
        </h1>
      </div>
      
      <div className="space-y-4">
        {[
          "Absolutely, I'm thriving",
          "I'm making good progress",
          "I feel stuck in mediocrity",
          "I feel far from my potential",
          "I'm not sure"
        ].map((option) => (
          <Button
            key={option}
            onClick={() => onAnswer(option)}
            className={`w-full p-6 text-lg rounded-2xl transition-all duration-200 ${
              selected === option
                ? "bg-sage-500 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700 border-2 border-gray-700 hover:border-gray-600"
            }`}
          >
            {option}
          </Button>
        ))}
      </div>
    </div>
  );
}

// Future Anxiety Step
function FutureAnxietyStep({ onAnswer, selected }: { onAnswer: (answer: string) => void; selected: string }) {
  return (
    <div className="text-center space-y-8 fade-in">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 font-space">
          Do you feel anxious about the future?
        </h1>
      </div>
      
      <div className="space-y-4">
        {[
          "Constantly",
          "Frequently",
          "Sometimes",
          "Rarely",
          "Almost never"
        ].map((option) => (
          <Button
            key={option}
            onClick={() => onAnswer(option)}
            className={`w-full p-6 text-lg rounded-2xl transition-all duration-200 ${
              selected === option
                ? "bg-sage-500 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700 border-2 border-gray-700 hover:border-gray-600"
            }`}
          >
            {option}
          </Button>
        ))}
      </div>
    </div>
  );
}

// Social Media Step
function SocialMediaStep({ onAnswer, selected }: { onAnswer: (answer: string) => void; selected: string }) {
  return (
    <div className="text-center space-y-8 fade-in">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 font-space">
          How does content about men on social media make you feel?
        </h1>
      </div>
      
      <div className="space-y-4">
        {[
          "Motivated and inspired",
          "Sometimes good, sometimes bad",
          "Confused about expectations",
          "Frustrated or inadequate",
          "I avoid that content"
        ].map((option) => (
          <Button
            key={option}
            onClick={() => onAnswer(option)}
            className={`w-full p-6 text-lg rounded-2xl transition-all duration-200 ${
              selected === option
                ? "bg-sage-500 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700 border-2 border-gray-700 hover:border-gray-600"
            }`}
          >
            {option}
          </Button>
        ))}
      </div>
    </div>
  );
}

// Relationships Step
function RelationshipsStep({ onAnswer, selected }: { onAnswer: (answer: string) => void; selected: string }) {
  return (
    <div className="text-center space-y-8 fade-in">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 font-space">
          How happy are you with your romantic relationships?
        </h1>
      </div>
      
      <div className="space-y-4">
        {[
          "Very satisfied",
          "Generally happy",
          "It's complicated",
          "Not satisfied",
          "Currently single"
        ].map((option) => (
          <Button
            key={option}
            onClick={() => onAnswer(option)}
            className={`w-full p-6 text-lg rounded-2xl transition-all duration-200 ${
              selected === option
                ? "bg-sage-500 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700 border-2 border-gray-700 hover:border-gray-600"
            }`}
          >
            {option}
          </Button>
        ))}
      </div>
    </div>
  );
}

// Support Step
function SupportStep({ onAnswer, selected }: { onAnswer: (answer: string) => void; selected: string }) {
  return (
    <div className="text-center space-y-8 fade-in">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 font-space">
          Do you have strong support systems in your life?
        </h1>
      </div>
      
      <div className="space-y-4">
        {[
          "Yes, I have great support",
          "Some support, could be better",
          "Limited support",
          "I mostly handle things alone",
          "I feel isolated"
        ].map((option) => (
          <Button
            key={option}
            onClick={() => onAnswer(option)}
            className={`w-full p-6 text-lg rounded-2xl transition-all duration-200 ${
              selected === option
                ? "bg-sage-500 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700 border-2 border-gray-700 hover:border-gray-600"
            }`}
          >
            {option}
          </Button>
        ))}
      </div>
    </div>
  );
}

// Welcome Step
function WelcomeStep({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="text-center space-y-8 fade-in">
      <div className="w-20 h-20 bg-sage-500 rounded-full flex items-center justify-center mx-auto mb-8">
        <Brain className="w-10 h-10 text-white" />
      </div>
      
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 font-space">
          Ready to join the ModernMan community?
        </h1>
        <p className="text-gray-300 text-lg mb-8">
          You're not alone in this journey. Join thousands of men who are building better mental wellness and authentic lives.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        <div className="text-center">
          <div className="w-12 h-12 bg-sage-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <Users className="w-6 h-6 text-sage-400" />
          </div>
          <p className="text-sm text-gray-400">Community</p>
        </div>
        <div className="text-center">
          <div className="w-12 h-12 bg-sage-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <Brain className="w-6 h-6 text-sage-400" />
          </div>
          <p className="text-sm text-gray-400">Growth</p>
        </div>
        <div className="text-center">
          <div className="w-12 h-12 bg-sage-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <Heart className="w-6 h-6 text-sage-400" />
          </div>
          <p className="text-sm text-gray-400">Wellness</p>
        </div>
        <div className="text-center">
          <div className="w-12 h-12 bg-sage-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <Shield className="w-6 h-6 text-sage-400" />
          </div>
          <p className="text-sm text-gray-400">Support</p>
        </div>
      </div>
      
      <Button
        onClick={onContinue}
        className="w-full bg-sage-500 hover:bg-sage-600 text-white py-4 px-8 rounded-2xl text-lg font-semibold transition-all duration-200"
      >
        Begin Your Journey
      </Button>
    </div>
  );
}