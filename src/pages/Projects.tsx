import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Filter,
  MapPin,
  Calendar,
  Square,
  ArrowRight,
  Eye,
  ExternalLink
} from "lucide-react";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Residential", "Commercial", "Interior", "Renovation"];

  const projects = [
    {
      id: 1,
      title: "Luxury Villa - Sector 50, Gurgaon",
      category: "Residential",
      location: "Gurgaon, Haryana",
      area: "3,500 sq ft",
      completedDate: "March 2024",
      cost: "₹85 Lakhs",
      description: "Modern luxury villa with contemporary design featuring 4 bedrooms, modular kitchen, and landscaped garden.",
      features: ["4 Bedrooms", "3 Bathrooms", "Modular Kitchen", "Garden", "Parking"],
      image: "/placeholder.svg",
      status: "Completed"
    },
    {
      id: 2,
      title: "Tech Office Complex - Sector 62, Noida",
      category: "Commercial",
      location: "Noida, UP",
      area: "50,000 sq ft",
      completedDate: "January 2024",
      cost: "₹12 Crores",
      description: "State-of-the-art office complex with modern amenities and energy-efficient design for IT companies.",
      features: ["A/C Offices", "Conference Rooms", "Cafeteria", "Parking", "Security"],
      image: "/placeholder.svg",
      status: "Completed"
    },
    {
      id: 3,
      title: "Premium Apartments - Dwarka, Delhi",
      category: "Residential",
      location: "Delhi",
      area: "120,000 sq ft",
      completedDate: "December 2023",
      cost: "₹45 Crores",
      description: "200-unit premium apartment complex with world-class amenities and security features.",
      features: ["200 Units", "Gym", "Swimming Pool", "Playground", "Security"],
      image: "/placeholder.svg",
      status: "Completed"
    },
    {
      id: 4,
      title: "Corporate Office Interior - Cyber City",
      category: "Interior",
      location: "Gurgaon, Haryana",
      area: "15,000 sq ft",
      completedDate: "February 2024",
      cost: "₹1.2 Crores",
      description: "Modern corporate office interior design with open workspace concept and collaborative areas.",
      features: ["Open Workspace", "Meeting Rooms", "Break Areas", "Reception", "Storage"],
      image: "/placeholder.svg",
      status: "Completed"
    },
    {
      id: 5,
      title: "Heritage Home Renovation - Rajouri Garden",
      category: "Renovation",
      location: "Delhi",
      area: "2,800 sq ft",
      completedDate: "November 2023",
      cost: "₹35 Lakhs",
      description: "Complete renovation of heritage home while preserving architectural elements and adding modern amenities.",
      features: ["Heritage Preservation", "Modern Amenities", "Structural Upgrade", "Interior Design"],
      image: "/placeholder.svg",
      status: "Completed"
    },
    {
      id: 6,
      title: "Shopping Mall - Greater Noida",
      category: "Commercial",
      location: "Greater Noida, UP",
      area: "80,000 sq ft",
      completedDate: "In Progress",
      cost: "₹20 Crores",
      description: "Multi-level shopping mall with retail stores, food court, and entertainment zone.",
      features: ["Retail Stores", "Food Court", "Entertainment", "Parking", "Central A/C"],
      image: "/placeholder.svg",
      status: "In Progress"
    }
  ];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 hero-gradient text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Projects Portfolio
            </h1>
            <p className="text-xl mb-8 text-gray-200 leading-relaxed">
              Explore our diverse portfolio of successfully completed construction projects 
              across residential, commercial, and interior design sectors.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">500+</div>
                <div className="text-sm text-gray-300">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">200+</div>
                <div className="text-sm text-gray-300">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">₹100Cr+</div>
                <div className="text-sm text-gray-300">Project Value</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">15+</div>
                <div className="text-sm text-gray-300">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Filter className="w-5 h-5" />
              <span className="font-medium">Filter by:</span>
            </div>
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "construction" : "outline"}
                size="sm"
                onClick={() => setActiveFilter(filter)}
                className="transition-all duration-300"
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Card key={project.id} className="card-shadow overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="relative">
                  <div className="aspect-video bg-gradient-to-br from-construction-lightGray to-muted"></div>
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === 'Completed' 
                        ? 'bg-success text-success-foreground' 
                        : 'bg-secondary text-secondary-foreground'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-primary text-primary-foreground rounded-full text-xs font-medium">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex space-x-2">
                      <Button variant="secondary" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-primary mb-2 group-hover:text-secondary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-muted-foreground">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <Square className="w-4 h-4 mr-1" />
                        <span>{project.area}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-muted-foreground">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span>{project.completedDate}</span>
                      </div>
                      <div className="font-semibold text-secondary">
                        {project.cost}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.features.slice(0, 3).map((feature, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded"
                      >
                        {feature}
                      </span>
                    ))}
                    {project.features.length > 3 && (
                      <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                        +{project.features.length - 3} more
                      </span>
                    )}
                  </div>
                  
                  <Button variant="constructionOutline" className="w-full group-hover:variant-construction transition-all">
                    View Project Details
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 construction-gradient text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Want to See Your Project Here?
          </h2>
          <p className="text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
            Let's discuss your vision and create something extraordinary together. 
            Contact us for a free consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="xl">
              Start Your Project
            </Button>
            <Button 
              variant="constructionOutline" 
              size="xl"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              Schedule Site Visit
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;