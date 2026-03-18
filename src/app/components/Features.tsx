import { Users, ClipboardList, BookOpen, Shield, Bell, Calendar } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Build Your Support Network",
    description: "Easily invite friends, family, and community members to join your circle of support with a simple link.",
    color: "bg-teal-100 text-teal-600"
  },
  {
    icon: ClipboardList,
    title: "Delegate Tasks Seamlessly",
    description: "From grocery runs to laundry, create and assign tasks to willing helpers. Everything is organized in one place.",
    color: "bg-purple-100 text-purple-600"
  },
  {
    icon: BookOpen,
    title: "Crisis Guides & Resources",
    description: "Access expert-curated guides for navigating difficult situations like grief, mental health crises, and medical emergencies.",
    color: "bg-green-100 text-green-600"
  },
  {
    icon: Calendar,
    title: "Coordinate Schedules",
    description: "Sync calendars and schedule support shifts so help arrives exactly when you need it most.",
    color: "bg-orange-100 text-orange-600"
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    description: "Stay informed without feeling overwhelmed. Get updates on task completions and new offers of help.",
    color: "bg-pink-100 text-pink-600"
  },
  {
    icon: Shield,
    title: "Privacy & Security First",
    description: "Your data is encrypted and secure. You control who sees what and can adjust privacy settings anytime.",
    color: "bg-indigo-100 text-indigo-600"
  }
];

export function Features() {
  return (
    <section className="py-24 bg-white px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl mb-6">
            Everything you need to receive support
          </h2>
          <p className="text-xl text-gray-600">
            SLB provides all the tools to organize help, communicate needs, and find guidance when life gets overwhelming.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-8 rounded-xl border border-gray-200 hover:border-teal-300 hover:shadow-lg transition-all">
              <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                <feature.icon className="size-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}