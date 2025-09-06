import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Users,
  Award,
  Target,
  Eye,
  CheckCircle,
  Building2,
  Calendar,
  TrendingUp,
  Shield,
  Heart,
  Lightbulb,
} from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Shield,
      title: "Quality Assurance",
      description:
        "We never compromise on quality. Every project undergoes rigorous quality checks.",
    },
    {
      icon: Heart,
      title: "Customer First",
      description:
        "Our clients' satisfaction is our top priority. We build lasting relationships.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "We embrace new technologies and methods to deliver cutting-edge solutions.",
    },
    {
      icon: CheckCircle,
      title: "Reliability",
      description:
        "Timely delivery and transparent communication are our core commitments.",
    },
  ];

  const achievements = [
    { icon: Building2, number: "500+", text: "Projects Completed" },
    { icon: Users, number: "200+", text: "Satisfied Clients" },
    { icon: Award, number: "25+", text: "Awards Won" },
    { icon: Calendar, number: "15+", text: "Years in Business" },
  ];

  const team = [
    {
      name: "Rajesh Kumar",
      position: "Founder & CEO",
      experience: "20+ years",
      expertise: "Project Management & Strategy",
    },
    {
      name: "Priya Sharma",
      position: "Chief Architect",
      experience: "15+ years",
      expertise: "Architectural Design & Planning",
    },
    {
      name: "Amit Singh",
      position: "Engineering Head",
      experience: "18+ years",
      expertise: "Structural Engineering",
    },
    {
      name: "Sunita Patel",
      position: "Interior Design Lead",
      experience: "12+ years",
      expertise: "Interior Design & Decoration",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About S.K. DEVELOPERS
            </h1>
            <p className="text-xl mb-8 text-gray-200 leading-relaxed">
              Building India's future with excellence, integrity, and innovation
              since 2009. We are committed to creating structures that stand the
              test of time.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                Our Journey
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p className="leading-relaxed">
                  Founded in 2009 by visionary entrepreneur Rajesh Kumar, S.K.
                  DEVELOPERS began as a small residential construction firm in
                  Noida with a simple mission: to build quality homes that
                  families could be proud of.
                </p>
                <p className="leading-relaxed">
                  Over the years, we have grown into one of North India's most
                  trusted construction companies, expanding our services to
                  include commercial buildings, interior design, and large-scale
                  infrastructure projects.
                </p>
                <p className="leading-relaxed">
                  Today, with over 500 completed projects and 200+ satisfied
                  clients, we continue to set new benchmarks in the construction
                  industry while staying true to our core values of quality,
                  integrity, and customer satisfaction.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 mt-8">
                <Button variant="construction" size="lg">
                  View Our Projects
                </Button>
                <Button variant="constructionOutline" size="lg">
                  Get in Touch
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-construction-lightGray to-muted rounded-2xl"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 construction-gradient rounded-2xl opacity-80"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card className="card-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 construction-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">
                  Our Mission
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  To deliver exceptional construction services that exceed
                  client expectations while contributing to India's
                  infrastructure development through innovative solutions,
                  sustainable practices, and unwavering commitment to quality.
                </p>
              </CardContent>
            </Card>

            <Card className="card-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 construction-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">
                  Our Vision
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  To become India's most trusted and innovative construction
                  company, known for transforming communities through
                  world-class infrastructure and creating sustainable built
                  environments for future generations.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These fundamental principles guide every decision we make and
              every project we undertake.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="card-shadow hover:shadow-lg transition-all duration-300 group"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 construction-gradient rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 construction-gradient text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Numbers that reflect our commitment to excellence and client
              satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <achievement.icon className="w-12 h-12 text-secondary" />
                </div>
                <div className="text-3xl md:text-4xl font-bold mb-2">
                  {achievement.number}
                </div>
                <div className="text-gray-200">{achievement.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Our Leadership Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Meet the experienced professionals who lead our company with
              vision and expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="card-shadow overflow-hidden">
                <div className="aspect-square bg-gradient-to-br from-construction-lightGray to-muted"></div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-primary mb-1">
                    {member.name}
                  </h3>
                  <p className="text-secondary font-medium mb-2">
                    {member.position}
                  </p>
                  <p className="text-sm text-muted-foreground mb-2">
                    {member.experience}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {member.expertise}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Ready to Work With Us?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss how we can bring your construction vision to life with
            our expertise and commitment to excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="construction" size="lg">
              Start Your Project
            </Button>
            <Button variant="constructionOutline" size="lg">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
