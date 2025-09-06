import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Home as HomeIcon,
  Building,
  Paintbrush,
  Wrench,
  HardHat,
  Hammer,
  CheckCircle,
  ArrowRight,
  Phone,
  Calendar,
  Users,
  Clock,
  Award,
} from "lucide-react";

const Services = () => {
  const mainServices = [
    {
      icon: HomeIcon,
      title: "Residential Construction",
      description:
        "Complete residential construction services from foundation to finishing",
      features: [
        "Custom Home Design",
        "Apartment Complexes",
        "Villa Construction",
        "Residential Towers",
        "Plot Development",
      ],
      startingPrice: "₹1,500/sq ft",
      duration: "6-12 months",
      image: "/placeholder.svg",
    },
    {
      icon: Building,
      title: "Commercial Construction",
      description:
        "Modern commercial spaces designed for productivity and growth",
      features: [
        "Office Buildings",
        "Retail Complexes",
        "Warehouses",
        "Industrial Units",
        "Shopping Malls",
      ],
      startingPrice: "₹2,000/sq ft",
      duration: "8-18 months",
      image: "/placeholder.svg",
    },
    {
      icon: Paintbrush,
      title: "Interior Design",
      description:
        "Transform your spaces with our creative interior design solutions",
      features: [
        "Space Planning",
        "3D Visualization",
        "Furniture Selection",
        "Lighting Design",
        "Color Consultation",
      ],
      startingPrice: "₹800/sq ft",
      duration: "2-4 months",
      image: "/placeholder.svg",
    },
    {
      icon: Wrench,
      title: "Renovation & Remodeling",
      description:
        "Upgrade and modernize your existing spaces with minimal disruption",
      features: [
        "Kitchen Renovation",
        "Bathroom Remodeling",
        "Office Renovation",
        "Structural Changes",
        "Facade Upgrades",
      ],
      startingPrice: "₹600/sq ft",
      duration: "1-3 months",
      image: "/placeholder.svg",
    },
  ];

  const additionalServices = [
    {
      icon: HardHat,
      title: "Project Management",
      description:
        "End-to-end project management ensuring timely completion and quality delivery.",
    },
    {
      icon: Hammer,
      title: "Maintenance Services",
      description:
        "Post-construction maintenance and support services for all our projects.",
    },
    {
      icon: Users,
      title: "Consultation Services",
      description:
        "Expert consultation for planning, design, and construction strategies.",
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description:
        "Comprehensive quality checks and certifications for all construction work.",
    },
  ];

  const whyChooseUs = [
    {
      title: "15+ Years Experience",
      description:
        "Proven track record in the construction industry with hundreds of successful projects.",
    },
    {
      title: "Licensed & Insured",
      description:
        "Fully licensed contractors with comprehensive insurance coverage for your peace of mind.",
    },
    {
      title: "Quality Materials",
      description:
        "We use only premium quality materials from trusted suppliers and manufacturers.",
    },
    {
      title: "Timely Delivery",
      description:
        "Committed to completing projects on time without compromising on quality standards.",
    },
    {
      title: "Transparent Pricing",
      description:
        "No hidden costs or surprise charges. Clear, upfront pricing for all our services.",
    },
    {
      title: "Post-Construction Support",
      description:
        "Comprehensive warranty and ongoing support even after project completion.",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 hero-gradient text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Construction Services
            </h1>
            <p className="text-xl mb-8 text-gray-200 leading-relaxed">
              Comprehensive construction solutions tailored to meet your unique
              requirements with the highest standards of quality and
              professionalism.
            </p>
            <Button variant="construction" size="xl">
              <Phone className="w-5 h-5 mr-2" />
              Get Free Quote
            </Button>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Our Core Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From residential homes to commercial complexes, we deliver
              excellence in every project.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {mainServices.map((service, index) => (
              <Card key={index} className="card-shadow overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="aspect-square bg-gradient-to-br from-construction-lightGray to-muted"></div>
                  <CardContent className="p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 construction-gradient rounded-lg flex items-center justify-center mr-4">
                          <service.icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-primary">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-muted-foreground mb-4">
                        {service.description}
                      </p>
                      <ul className="space-y-2 mb-4">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm">
                            <CheckCircle className="w-4 h-4 text-success mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          Starting from:
                        </span>
                        <span className="font-semibold text-secondary">
                          {service.startingPrice}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Duration:</span>
                        <span className="font-semibold">
                          {service.duration}
                        </span>
                      </div>
                      <Button variant="constructionOutline" className="w-full">
                        Get Quote
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Additional Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive support services to ensure your project's success
              from start to finish.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalServices.map((service, index) => (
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
                  <p className="text-muted-foreground text-sm">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Why Choose S.K.DEVELOPERS?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Here's what sets us apart from other construction companies in the
              industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-6 h-6 construction-gradient rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 construction-gradient text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Construction Process
            </h2>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              A streamlined approach ensuring quality, transparency, and timely
              delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Consultation",
                desc: "Initial meeting to understand your requirements",
              },
              {
                step: "02",
                title: "Planning",
                desc: "Detailed planning and design development",
              },
              {
                step: "03",
                title: "Execution",
                desc: "Construction with regular quality checks",
              },
              {
                step: "04",
                title: "Handover",
                desc: "Final inspection and project handover",
              },
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">
                    {process.step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2">{process.title}</h3>
                <p className="text-gray-200 text-sm">{process.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and detailed quote for your
            construction project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="construction" size="xl">
              <Calendar className="w-5 h-5 mr-2" />
              Schedule Consultation
            </Button>
            <Button variant="constructionOutline" size="xl">
              <Phone className="w-5 h-5 mr-2" />
              Call: +91 75960 36395
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
