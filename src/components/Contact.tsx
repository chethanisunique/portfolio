import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, Newspaper } from "lucide-react";

const Contact = () => {
  const contactLinks = [
    { 
      icon: Mail, 
      label: "Email", 
      value: "chaitanyaam100@gmail.com",
      href: "mailto:chaitanyaam100@gmail.com",
      isExternal: true
    },
    { 
      icon: Linkedin, 
      label: "LinkedIn", 
      value: "Chaitanya A M",
      href: "https://www.linkedin.com/in/chaitanya-a-m-963237213/",
      isExternal: true
    },
    { 
      icon: Github, 
      label: "GitHub", 
      value: "@chethanisunique",
      href: "https://github.com/chethanisunique",
      isExternal: true
    },
    { 
      icon: Newspaper, 
      label: "Hashnode", 
      value: "@cheths",
      href: "https://cheths.hashnode.dev/",
      isExternal: true
    },
  ];

  return (
    <section id="contact" className="section-container">
      <h2 className="section-title">Get In Touch</h2>
      <Card className="p-8 md:p-12 max-w-3xl mx-auto">
        <p className="text-center text-muted-foreground mb-8 text-lg">
          I'm currently looking for opportunities in Machine Learning and Data Science.
          Whether you have a question or just want to say hi, I'll get back to you as soon as possible!
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.isExternal ? "_blank" : "_self"}
              rel={link.isExternal ? "noopener noreferrer" : ""}
              className="no-underline"
            >
              <Button
                variant="outline"
                className="w-full justify-start h-auto py-4 hover:bg-accent/50 transition-colors"
              >
                <link.icon className="h-5 w-5 mr-3 text-primary" />
                <div className="text-left">
                  <div className="font-medium">{link.label}</div>
                  <div className="text-xs text-muted-foreground">
                    {link.value}
                  </div>
                </div>
              </Button>
            </a>
          ))}
        </div>
      </Card>
    </section>
  );
};

export default Contact;
