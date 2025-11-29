import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { FileText, ExternalLink } from "lucide-react";

const Publications = () => {
  const publications = [
    {
      title: "Advancements in Neural Network Architectures",
      authors: "Your Name, Co-Author",
      journal: "Journal of Artificial Intelligence Research",
      year: "2024",
      doi: "10.xxxx/xxxxxx",
      link: "#"
    },
    {
      title: "Machine Learning Applications in Healthcare: A Survey",
      authors: "Your Name, Co-Author, Third Author",
      journal: "International Conference on Machine Learning",
      year: "2023",
      doi: "10.xxxx/yyyyyy",
      link: "#"
    },
    {
      title: "Natural Language Processing for Sentiment Analysis",
      authors: "Your Name, Senior Author",
      journal: "Computational Linguistics",
      year: "2023",
      doi: "10.xxxx/zzzzzz",
      link: "#"
    }
  ];

  return (
    <section id="publications" className="section-container">
      <h2 className="section-title">Academic Publications</h2>
      <div className="space-y-6">
        {publications.map((pub, index) => (
          <Card key={index} className="card-hover">
            <CardHeader className="flex flex-row items-start gap-4">
              <div className="p-2 rounded-full bg-primary/10 mt-1">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-1">
                  {pub.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-2">
                  {pub.authors}
                </p>
                <p className="text-sm mb-1">
                  <span className="font-medium">{pub.journal}</span> ({pub.year})
                </p>
                <div className="flex items-center gap-4 mt-2">
                  <a 
                    href={pub.link} 
                    className="text-sm text-primary flex items-center gap-1 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>View Paper</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <span className="text-xs text-muted-foreground">
                    DOI: {pub.doi}
                  </span>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Publications;
