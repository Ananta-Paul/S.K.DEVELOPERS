import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  MessageSquare,
  User,
  Building2,
  Calendar,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    projectType: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form validation
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.message
    ) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    // Simulate form submission
    toast({
      title: "Message Sent Successfully!",
      description: "We'll get back to you within 24 hours.",
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      projectType: "",
      message: "",
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Our Address",
      details: [
        "123, Construction House",
        "Sector 62, Noida",
        "Uttar Pradesh - 201309",
      ],
    },
    {
      icon: Phone,
      title: "Phone Numbers",
      details: ["+91 75960 36395", "+91 87654 32109", "011-4567-8901"],
    },
    {
      icon: Mail,
      title: "Email Addresses",
      details: [
        "contact.skdevelopers@gmail.com",
        "projects@indianconstruction.com",
        "support@indianconstruction.com",
      ],
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: [
        "Mon - Fri: 9:00 AM - 6:00 PM",
        "Saturday: 9:00 AM - 4:00 PM",
        "Sunday: Emergency Only",
      ],
    },
  ];

  const projectTypes = [
    "Residential Construction",
    "Commercial Construction",
    "Interior Design",
    "Renovation & Remodeling",
    "Consultation",
    "Other",
  ];

  const whyContactUs = [
    {
      icon: CheckCircle,
      title: "Free Consultation",
      description: "Get expert advice on your construction project at no cost.",
    },
    {
      icon: Calendar,
      title: "Quick Response",
      description: "We respond to all inquiries within 24 hours.",
    },
    {
      icon: User,
      title: "Dedicated Support",
      description: "Personal project manager assigned to your project.",
    },
    {
      icon: Building2,
      title: "Site Visit",
      description: "Free site evaluation and feasibility assessment.",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 hero-gradient text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Get In Touch With Us
            </h1>
            <p className="text-xl mb-8 text-gray-200 leading-relaxed">
              Ready to start your construction project? Contact our experts for
              a free consultation and detailed quote. We're here to turn your
              vision into reality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="construction" size="xl">
                <Phone className="w-5 h-5 mr-2" />
                Call: +91 75960 36395
              </Button>
              <Button
                variant="constructionOutline"
                size="xl"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                <Mail className="w-5 h-5 mr-2" />
                Email Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="card-shadow">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <MessageSquare className="w-8 h-8 text-secondary mr-3" />
                    <h2 className="text-2xl font-bold text-primary">
                      Send Us a Message
                    </h2>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Enter your email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="+91 XXXXX XXXXX"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="projectType">Project Type</Label>
                        <select
                          id="projectType"
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleInputChange}
                          className="w-full h-10 px-3 py-2 text-sm border border-input bg-background rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        >
                          <option value="">Select project type</option>
                          {projectTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        placeholder="Brief subject line"
                        value={formData.subject}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Project Details *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        rows={6}
                        placeholder="Please describe your project requirements, timeline, budget range, and any specific details..."
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      variant="construction"
                      size="lg"
                      className="w-full"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <Card key={index} className="card-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 construction-gradient rounded-lg flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-primary mb-2">
                          {info.title}
                        </h3>
                        {info.details.map((detail, idx) => (
                          <p
                            key={idx}
                            className="text-muted-foreground text-sm mb-1"
                          >
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Social Media */}
              <Card className="card-shadow">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-primary mb-4">
                    Follow Us
                  </h3>
                  <div className="flex space-x-4">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center cursor-pointer hover:bg-primary/80 transition-colors">
                      <Facebook className="w-5 h-5 text-white" />
                    </div>
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center cursor-pointer hover:bg-primary/80 transition-colors">
                      <Twitter className="w-5 h-5 text-white" />
                    </div>
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center cursor-pointer hover:bg-primary/80 transition-colors">
                      <Instagram className="w-5 h-5 text-white" />
                    </div>
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center cursor-pointer hover:bg-primary/80 transition-colors">
                      <Linkedin className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Why Contact Us */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Why Contact S.K. DEVELOPERS?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the difference of working with India's most trusted
              construction partner.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyContactUs.map((item, index) => (
              <Card
                key={index}
                className="card-shadow hover:shadow-lg transition-all duration-300 group"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 construction-gradient rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Visit Our Office
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Located in the heart of Noida, our office is easily accessible and
              equipped with modern facilities for client meetings and
              consultations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="card-shadow overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-construction-lightGray to-muted flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                    <p className="text-lg font-medium text-primary">
                      Interactive Map
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Google Maps integration would be here
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="card-shadow">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-primary mb-4">
                    Office Address
                  </h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>S.K. DEVELOPERS</p>
                    <p>123, Construction House</p>
                    <p>Sector 62, Noida</p>
                    <p>Uttar Pradesh - 201309</p>
                    <p>India</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-shadow">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-primary mb-4">
                    Directions
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• 5 min walk from Sector 62 Metro Station</li>
                    <li>• Opposite to Electronics City Mall</li>
                    <li>• Ample parking available</li>
                    <li>• Wheelchair accessible entrance</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 construction-gradient text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need Immediate Assistance?
          </h2>
          <p className="text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
            For urgent construction emergencies or time-sensitive inquiries,
            contact our 24/7 emergency helpline.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="xl">
              <Phone className="w-5 h-5 mr-2" />
              Emergency: +91 99999 88888
            </Button>
            <Button
              variant="constructionOutline"
              size="xl"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              <MessageSquare className="w-5 h-5 mr-2" />
              Live Chat Support
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
