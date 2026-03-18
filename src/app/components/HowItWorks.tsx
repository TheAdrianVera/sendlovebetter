import { UserPlus, ListChecks, Heart } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Create Your Network",
    description: "Sign up and invite your support circle with a simple shareable link. They'll be ready to help in minutes.",
    step: "1"
  },
  {
    icon: ListChecks,
    title: "Share Your Needs",
    description: "Post tasks or needs as they arise. From meal prep to emotional support, your network can see how to help.",
    step: "2"
  },
  {
    icon: Heart,
    title: "Receive Support",
    description: "Helpers claim tasks they can assist with. You get the help you need while maintaining your dignity and autonomy.",
    step: "3"
  }
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-gradient-to-b from-teal-50 to-white px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl mb-6">
            How it works
          </h2>
          <p className="text-xl text-gray-600">
            Get the support you deserve in three simple steps
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-16 left-0 right-0 h-0.5 bg-teal-200" style={{ width: '66%', left: '16.5%' }}></div>
          
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="bg-teal-600 text-white w-32 h-32 rounded-full flex items-center justify-center shadow-lg relative z-10">
                    <step.icon className="size-12" />
                  </div>
                  <div className="absolute -top-2 -right-2 bg-white text-teal-600 font-bold text-xl w-10 h-10 rounded-full flex items-center justify-center border-2 border-teal-600 z-20">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
                <p className="text-gray-600 text-lg">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}