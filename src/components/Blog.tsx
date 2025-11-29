import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Blog = () => {
  const posts = [
    {
      title: "Building a Practical Plant Disease Detection System",
      date: "November 29, 2025",
      summary: "A tomato leaf disease detection system using a custom CNN. It features Grad-CAM heatmaps for explainability, role-based outputs for different users, and a chatbot for actionable guidance, creating a practical diagnostic assistant.",
      link: "https://cheths.hashnode.dev/explainable-plant-disease-detection",
    },
    // Add more blog posts here in the future
  ];

  return (
    <section id="blog" className="section-container">
      <h2 className="section-title">Blog & Articles</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post, i) => (
          <a href={post.link} target="_blank" rel="noopener noreferrer" key={i} className="card-hover flex flex-col no-underline">
            <Card className="flex flex-col h-full">
              <CardHeader>
                <div className="text-sm text-muted-foreground mb-2">{post.date}</div>
                <h3 className="text-xl font-semibold">{post.title}</h3>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-muted-foreground mb-4">
                  {post.summary}
                </p>
                <Button variant="link" className="p-0 h-auto">
                  Read more <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Blog;
