import {
  Image,
  Video,
  Sparkles,
  Palette,
} from "lucide-react";

const services = [
  {
    icon: <Image size={40} />,
    title: "Photo Editing",
    desc: "Retouching, color grading and enhancements."
  },
  {
    icon: <Video size={40} />,
    title: "Video Editing",
    desc: "Professional videos for YouTube and social media."
  },
  {
    icon: <Sparkles size={40} />,
    title: "AI Content",
    desc: "AI generated creatives and marketing assets."
  },
  {
    icon: <Palette size={40} />,
    title: "Branding",
    desc: "Visual identity and marketing materials."
  }
];

const Services = () => {
  return (
    <section
      id="services"
      className="py-24 px-8 max-w-7xl mx-auto"
    >
      <h2 className="text-5xl font-bold text-center mb-16">
        Our Services
      </h2>

      <div className="grid md:grid-cols-4 gap-8">

        {services.map((service, index) => (
          <div
            key={index}
            className="bg-[#111827] p-8 rounded-2xl"
          >
            <div className="text-blue-500 mb-4">
              {service.icon}
            </div>

            <h3 className="text-xl font-semibold mb-3">
              {service.title}
            </h3>

            <p className="text-gray-400">
              {service.desc}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Services;