import { Card, CardHeader } from "@/components/ui/card";
import { Trophy, Award, Star, Zap } from "lucide-react";

const Achievements = () => {
  const achievements = [
    {
      title: "1st Place - TechFest Hackathon 2024",
      description: "Developed an AI-powered productivity tool that automates task prioritization using natural language processing.",
      date: "March 2024",
      icon: <Trophy className="h-5 w-5 text-amber-500" />,
      category: "Hackathon"
    },
    {
      title: "Best Project Award - University",
      description: "Awarded for outstanding final year project on machine learning applications in healthcare diagnostics.",
      date: "May 2023",
      icon: <Award className="h-5 w-5 text-blue-500" />,
      category: "Academic"
    },
    {
      title: "Top 10 - National Coding Competition",
      description: "Ranked in top 10 among 1000+ participants in a national-level competitive programming contest.",
      date: "November 2023",
      icon: <Zap className="h-5 w-5 text-purple-500" />,
      category: "Competition"
    },
    {
      title: "Open Source Contributor - 100+ PRs",
      description: "Active contributor to various open-source projects with over 100 merged pull requests.",
      date: "Ongoing",
      icon: <Star className="h-5 w-5 text-green-500" />,
      category: "Open Source"
    }
  ];

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'Hackathon': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300';
      case 'Academic': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'Competition': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300';
      case 'Open Source': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  return (
    <section id="achievements" className="section-container">
      <h2 className="section-title">Achievements</h2>
      <div className="space-y-6">
        {achievements.map((achievement, index) => (
          <Card key={index} className="card-hover overflow-hidden">
            <CardHeader className="flex flex-row items-start gap-4 p-6">
              <div className="p-2.5 rounded-lg bg-primary/10">
                {achievement.icon}
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold">
                    {achievement.title}
                  </h3>
                  <span className={`text-xs px-3 py-1 rounded-full ${getCategoryColor(achievement.category)}`}>
                    {achievement.category}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1.5">
                  {achievement.description}
                </p>
                <div className="flex items-center mt-3 text-sm text-muted-foreground">
                  <span>{achievement.date}</span>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Achievements;