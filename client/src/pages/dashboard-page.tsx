import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Check, Brain, Users, Rocket, Mail, Share } from "lucide-react";

export default function DashboardPage() {
  const { user, logoutMutation } = useAuth();

  const handleLogout = async () => {
    await logoutMutation.mutateAsync();
  };

  const handleCheckEmail = () => {
    // Open default email client
    window.location.href = "mailto:";
  };

  const handleShareWithFriends = () => {
    if (navigator.share) {
      navigator.share({
        title: "ModernMan.ai - Men's Mental Wellness",
        text: "Join me on a journey to better mental wellness",
        url: window.location.origin
      });
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.origin);
    }
  };

  return (
    <div className="min-h-screen bg-nature-dashboard bg-cover bg-center bg-fixed">
      {/* Navigation */}
      <nav className="glass-effect border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-space text-xl font-bold">
              Modern<span className="text-sage-400">Man</span>.ai
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-300">
                Welcome back, {user?.firstName || user?.email?.split('@')[0]}
              </span>
              <Button
                onClick={handleLogout}
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white"
                disabled={logoutMutation.isPending}
              >
                {logoutMutation.isPending ? "Signing Out..." : "Sign Out"}
              </Button>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Dashboard Content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="space-y-8 fade-in">
          {/* Success Message */}
          <div className="glass-effect organic-shadow rounded-3xl p-8 text-center">
            <div className="w-16 h-16 bg-sage-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-space text-4xl font-bold mb-4">Welcome to Your Journey</h1>
            <p className="text-xl text-gray-200 mb-6">
              You've successfully joined the ModernMan.ai community. Your wellness journey starts now.
            </p>
          </div>
          
          {/* Newsletter Confirmation */}
          <div className="glass-effect organic-shadow rounded-3xl p-8">
            <h2 className="font-space text-2xl font-bold mb-4 text-center">Stay Connected</h2>
            <p className="text-gray-200 mb-6 text-center">
              You've been subscribed to our newsletter and will receive updates about:
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-sage-500/20 rounded-full flex items-center justify-center mx-auto">
                  <Brain className="w-6 h-6 text-sage-400" />
                </div>
                <h3 className="font-semibold">Mental Wellness Tools</h3>
                <p className="text-sm text-gray-300">Evidence-based techniques and resources</p>
              </div>
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-sage-500/20 rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-6 h-6 text-sage-400" />
                </div>
                <h3 className="font-semibold">Community Updates</h3>
                <p className="text-sm text-gray-300">Connect with like-minded individuals</p>
              </div>
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-sage-500/20 rounded-full flex items-center justify-center mx-auto">
                  <Rocket className="w-6 h-6 text-sage-400" />
                </div>
                <h3 className="font-semibold">Product Launches</h3>
                <p className="text-sm text-gray-300">Early access to new features</p>
              </div>
            </div>
          </div>
          
          {/* Next Steps */}
          <div className="glass-effect organic-shadow rounded-3xl p-8">
            <h2 className="font-space text-2xl font-bold mb-4 text-center">What's Next?</h2>
            <p className="text-gray-200 mb-6 text-center">
              Our full platform is launching soon. In the meantime, check your email for exclusive content and early access opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handleCheckEmail}
                className="btn-organic px-6 py-3 rounded-2xl font-semibold"
              >
                <Mail className="w-4 h-4 mr-2" />
                Check Your Email
              </Button>
              <Button 
                onClick={handleShareWithFriends}
                variant="outline"
                className="bg-white/10 border border-white/20 px-6 py-3 rounded-2xl font-semibold hover:bg-white/20 transition-all-smooth text-white"
              >
                <Share className="w-4 h-4 mr-2" />
                Share with Friends
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
