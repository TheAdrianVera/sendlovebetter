import { BookOpen, Brain, HeartPulse, Baby, HomeIcon, HandHeart } from "lucide-react";

const resources = [
  {
    icon: HeartPulse,
    title: "Grief & Loss",
    description: "Navigating the loss of a loved one"
  },
  {
    icon: Brain,
    title: "Mental Health Crisis",
    description: "Support during depression, anxiety, and other mental health challenges"
  },
  {
    icon: Baby,
    title: "New Baby Support",
    description: "Postpartum care and new parent assistance"
  },
  {
    icon: HomeIcon,
    title: "Medical Recovery",
    description: "Post-surgery and chronic illness support"
  },
  {
    icon: HandHeart,
    title: "Caregiving",
    description: "Resources for those caring for aging parents or family members"
  },
  {
    icon: BookOpen,
    title: "General Crisis",
    description: "Life transitions and unexpected challenges"
  }
];

export function CrisisResources() {
  return (
    <section className="py-24 bg-white px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Image */}
          <div className="order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1773227059522-acc3ae46abdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBoZWxwaW5nJTIwZWxkZXJseSUyMGNhcmV8ZW58MXx8fHwxNzczNzk0NDY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Person receiving care and support" 
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>
          
          {/* Right side - Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl lg:text-5xl mb-6">
              Expert guides for every crisis
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Access curated resources and step-by-step guides created by professionals who understand what you're going through.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {resources.map((resource, index) => (
                <div key={index} className="p-4 rounded-lg border border-gray-200 hover:border-teal-300 hover:bg-teal-50 transition-all cursor-pointer">
                  <resource.icon className="size-6 text-teal-600 mb-2" />
                  <h4 className="font-semibold mb-1">{resource.title}</h4>
                  <p className="text-sm text-gray-600">{resource.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}