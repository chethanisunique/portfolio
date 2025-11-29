import { Card } from "@/components/ui/card";
import { Code, Coffee } from "lucide-react";

const Languages = () => {
  const languages = [
    { name: "Python", icon: <Code className="h-8 w-8 text-primary" /> },
    { name: "Java", icon: <Coffee className="h-8 w-8 text-primary" /> },
    { name: "C", icon: <Code className="h-8 w-8 text-primary" /> },
  ];

  return (
    <section id="languages" className="section-container">
      <h2 className="section-title">Programming Languages</h2>
      <div className="flex justify-center">
        <div className="grid grid-cols-3 gap-4 md:gap-6">
          {languages.map((lang) => (
            <Card
              key={lang.name}
              className="p-6 flex flex-col items-center justify-center gap-3 card-hover cursor-pointer w-32 h-32 md:w-36 md:h-36"
            >
              {lang.icon}
              <span className="font-medium text-sm">{lang.name}</span>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Languages;
