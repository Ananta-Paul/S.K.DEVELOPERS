import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Building2,
  Users,
  Award,
  Clock,
  Home as HomeIcon,
  Building,
  Paintbrush,
  Wrench,
  ArrowRight,
  Phone,
  Mail,
  CheckCircle,
} from "lucide-react";
import heroImage from "@/assets/hero-construction.jpg";
import residentialImage from "@/assets/residential-construction.jpg";
import commercialImage from "@/assets/commercial-construction.jpg";
import interiorImage from "@/assets/interior-design.jpg";

const Home = () => {
  const services = [
    {
      icon: HomeIcon,
      title: "Residential Construction",
      description:
        "Custom homes, apartments, and residential complexes built to perfection.",
      features: ["Custom Design", "Quality Materials", "Timely Delivery"],
    },
    {
      icon: Building,
      title: "Commercial Construction",
      description: "Office buildings, retail spaces, and commercial complexes.",
      features: ["Modern Architecture", "Efficient Layouts", "Cost Effective"],
    },
    {
      icon: Paintbrush,
      title: "Interior Design",
      description: "Complete interior design and decoration services.",
      features: ["3D Visualization", "Modern Designs", "Budget Friendly"],
    },
    {
      icon: Wrench,
      title: "Renovation & Remodeling",
      description:
        "Transform your existing spaces with our renovation expertise.",
      features: ["Minimal Disruption", "Quick Turnaround", "Quality Finish"],
    },
  ];

  const stats = [
    { icon: Building2, number: "500+", text: "Projects Completed" },
    { icon: Users, number: "200+", text: "Happy Clients" },
    { icon: Award, number: "15+", text: "Years Experience" },
    { icon: Clock, number: "24/7", text: "Support Available" },
  ];

  const projects = [
    {
      title: "Luxury Villa - Gurgaon",
      category: "Residential",
      image: residentialImage,
      description: "3500 sq ft luxury villa with modern amenities",
    },
    {
      title: "Tech Office Complex - Noida",
      category: "Commercial",
      image: commercialImage,
      description: "50,000 sq ft modern office space",
    },
    {
      title: "Premium Interior Design - Delhi",
      category: "Interior Design",
      image: interiorImage,
      description: "Complete interior transformation of family home",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 mt-16 overflow-hidden">
        {/* Hero Background */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Professional construction services in India"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-gradient opacity-90"></div>
        </div>

        {/* Hero Content */}
        <div className="relative container mx-auto px-4 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Building Dreams into
              <span className="text-secondary block">Reality</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
              India's trusted construction partner with 15+ years of excellence
              in residential and commercial projects across the nation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                variant="construction"
                size="xl"
                className="w-full sm:w-auto"
              >
                <Phone className="w-5 h-5 mr-2" />
                Get Free Quote
              </Button>
              <Button
                variant="constructionOutline"
                size="xl"
                className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary"
              >
                <Mail className="w-5 h-5 mr-2" />
                Contact Us
              </Button>
            </div>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-2">
                    <stat.icon className="w-8 h-8 text-secondary" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-300">{stat.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Our Construction Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We offer comprehensive construction solutions tailored to meet
              your specific needs with the highest standards of quality and
              professionalism.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="card-shadow hover:shadow-lg transition-all duration-300 group"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 construction-gradient rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-2 text-sm">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center justify-center"
                      >
                        <CheckCircle className="w-4 h-4 text-success mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button variant="construction" size="lg">
                View All Services
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our portfolio of successfully completed projects that
              showcase our commitment to quality and innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="card-shadow overflow-hidden group">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-secondary px-3 py-1 bg-secondary/10 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground">{project.description}</p>
                  <Button
                    variant="ghost"
                    className="mt-4 p-0 h-auto font-medium text-primary"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/projects">
              <Button variant="constructionOutline" size="lg">
                View All Projects
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="construction-gradient text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Construction Project?
          </h2>
          <p className="text-xl mb-8 text-gray-100 max-w-2xl mx-auto">
            Get a free consultation and quote for your dream project. Our
            experts are here to bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="xl">
              <Phone className="w-5 h-5 mr-2" />
              Call: +91 75960 36395
            </Button>
            <Link to="/contact">
              <Button
                variant="constructionOutline"
                size="xl"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                Get Free Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
