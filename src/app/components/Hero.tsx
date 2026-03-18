import { Button } from "./ui/button";
import { Heart } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-teal-50 to-white px-4">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center py-20">
        {/* Left Content */}
        <div className="space-y-8">
          <div className="flex items-center gap-2">
            <Heart className="size-8 text-teal-600 fill-teal-600" />
            <span className="font-semibold text-xl text-teal-600">Sending Love Better</span>
          </div>
          
          <h1 className="text-5xl lg:text-6xl leading-tight">
            Turn crisis into{" "}
            <span className="text-teal-600">community support</span>
          </h1>
          
          <p className="text-xl text-gray-600 leading-relaxed">
            When life gets hard, let your community help. SLB makes it simple to create a support network, 
            delegate tasks, and find guidance during life's most challenging moments.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-6 text-lg">
              Get Started Free
            </Button>
            <Button size="lg" variant="outline" className="px-8 py-6 text-lg border-gray-300">
              Watch Demo
            </Button>
          </div>
          
          <div className="flex items-center gap-8 pt-4">
            <div>
              <div className="font-semibold text-2xl">10,000+</div>
              <div className="text-gray-600 text-sm">Support networks created</div>
            </div>
            <div className="h-12 w-px bg-gray-300"></div>
            <div>
              <div className="font-semibold text-2xl">50,000+</div>
              <div className="text-gray-600 text-sm">Tasks completed</div>
            </div>
          </div>
        </div>
        
        {/* Right Image */}
        <div className="relative">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1671581084275-82416d389bf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXBwb3J0aXZlJTIwaGFuZHMlMjB0b2dldGhlciUyMHRlYW13b3JrfGVufDF8fHx8MTc3Mzc5NDQ2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Community support" 
              className="w-full h-[600px] object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-3 rounded-full">
                <Heart className="size-6 text-green-600 fill-green-600" />
              </div>
              <div>
                <div className="font-semibold">125 helpers</div>
                <div className="text-sm text-gray-600">ready to support you</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}