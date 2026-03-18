import { Button } from "./ui/button";
import { Heart, ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 bg-teal-600 px-4">
      <div className="max-w-4xl mx-auto text-center text-white">
        <Heart className="size-16 mx-auto mb-6 fill-white" />
        <h2 className="text-4xl lg:text-5xl mb-6">
          You don't have to face this alone
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Join thousands who have found comfort in community support. Start building your network today—it's free to get started.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-6 text-lg">
            Start Your Network <ArrowRight className="ml-2 size-5" />
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-teal-700 px-8 py-6 text-lg">
            Talk to Our Team
          </Button>
        </div>
        
        <p className="mt-8 text-sm opacity-75">
          No credit card required • Free forever for individuals
        </p>
      </div>
    </section>
  );
}