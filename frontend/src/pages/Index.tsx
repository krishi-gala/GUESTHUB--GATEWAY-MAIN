import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Hotel, Users, Calendar, Mail, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import heroBanner from "@/assets/hero-banner.jpg";
import roomManagement from "@/assets/room-management.jpg";
import staffAdmin from "@/assets/staff-admin.jpg";
import guestBooking from "@/assets/guest-booking.jpg";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";
import guesthub_logo from '@/assets/guesthub_logo.png';

const Index = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent!",
      description: "We'll get back to you soon.",
    });
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section
 
  id="home"
  className="relative min-h-[600px] flex items-center justify-center overflow-hidden"
  style={{
    background: `linear-gradient(135deg, rgba(245, 236, 220, 0.88), rgba(64, 90, 178, 0.82)), url(${heroBanner})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  
  }}
>
  <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
    {/* Logo */}
    <img
      src={guesthub_logo}
      alt="GuestHub Logo"
      className="mx-auto mb-6 w-24 h-24 object-cover rounded-full border-2 shadow-lg"
/>
    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#2c2a29] mb-6 animate-fade-in">
      Welcome to GuestHub
    </h1>
    <p className="text-xl sm:text-2xl text-[#3c3a37] mb-8 max-w-2xl mx-auto">
      Your Smart Hotel Management System
    </p>
    <Link to="/login">
      <Button
        size="lg"
        variant="secondary"
        className="shadow-lg hover:shadow-xl transition-all text-lg px-8 py-6 bg-[#b89b7b] text-white hover:bg-[#9d8367]"
      >
        Get Started
      </Button>
    </Link>
  </div>
</section>


      {/* About Section */}
<section
  id="about"
  className="py-20"
  style={{
    background: "linear-gradient(135deg, rgba(247, 219, 171, 0.9), rgba(53, 72, 194, 0.8))",
    color: "#2c2a29",
  }}
>
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="max-w-3xl mx-auto text-center">
      <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-[#2c2a29]">
        About GuestHub
      </h2>
      <p className="text-lg leading-relaxed text-[#3c3a37]">
        GuestHub helps hotels manage guests, staff, and bookings seamlessly with a unified dashboard. 
        Our platform streamlines operations, enhances guest experiences, and empowers your team to 
        deliver exceptional hospitality services with ease.
      </p>
    </div>
  </div>
</section>


  {/* Features Section */}
<section
  id="features"
  className="py-20"
  style={{
    background: "linear-gradient(130deg, rgba(220, 187, 155, 0.9), rgba(162, 207, 246, 0.85))",
    color: "#2c2a29",
  }}
>
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-[#2c2a29]">
      Our Features
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <Card className="group hover:shadow-xl transition-all duration-300 border-none bg-[rgba(255,255,255,0.85)] backdrop-blur-sm overflow-hidden rounded-2xl">
        <div className="relative h-48 overflow-hidden">
          <img
            src={roomManagement}
            alt="Luxury hotel room with modern amenities"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 p-4 bg-[rgba(200,180,160,0.2)] rounded-full w-fit group-hover:bg-[rgba(200,180,160,0.3)] transition-colors">
            <Hotel className="h-12 w-12 text-[#7b5e3b]" />
          </div>
          <CardTitle className="text-xl text-[#2c2a29]">Room Management</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-center text-base text-[#3c3a37]">
            Efficiently manage room inventory, availability, and housekeeping schedules with our intuitive dashboard.
          </CardDescription>
        </CardContent>
      </Card>

      <Card className="group hover:shadow-xl transition-all duration-300 border-none bg-[rgba(255,255,255,0.85)] backdrop-blur-sm overflow-hidden rounded-2xl">
        <div className="relative h-48 overflow-hidden">
          <img
            src={staffAdmin}
            alt="Professional hotel staff team"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 p-4 bg-[rgba(200,180,160,0.2)] rounded-full w-fit group-hover:bg-[rgba(200,180,160,0.3)] transition-colors">
            <Users className="h-12 w-12 text-[#7b5e3b]" />
          </div>
          <CardTitle className="text-xl text-[#2c2a29]">Staff Administration</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-center text-base text-[#3c3a37]">
            Coordinate your team effortlessly with staff scheduling, task assignments, and performance tracking.
          </CardDescription>
        </CardContent>
      </Card>

      <Card className="group hover:shadow-xl transition-all duration-300 border-none bg-[rgba(255,255,255,0.85)] backdrop-blur-sm overflow-hidden rounded-2xl">
        <div className="relative h-48 overflow-hidden">
          <img
            src={guestBooking}
            alt="Guest checking into hotel with digital tablet"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 p-4 bg-[rgba(200,180,160,0.2)] rounded-full w-fit group-hover:bg-[rgba(200,180,160,0.3)] transition-colors">
            <Calendar className="h-12 w-12 text-[#7b5e3b]" />
          </div>
          <CardTitle className="text-xl text-[#2c2a29]">Guest Booking & History</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-center text-base text-[#3c3a37]">
            Track reservations, guest preferences, and booking history to provide personalized service every time.
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  </div>
</section>


      {/* Testimonials Section */}
<section
  className="py-20 relative"
  style={{
    background: `linear-gradient(135deg, rgba(249, 218, 166, 0.95), rgba(168, 193, 247, 0.9)), url('/assets/bg-texture.png')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }}
>
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-center mb-12">
      What Our Users Say
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
      <Card className="border-border bg-white/80 backdrop-blur-md shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="flex flex-row items-center gap-4">
          <img
            src={testimonial1}
            alt="Sarah Johnson"
            className="w-16 h-16 rounded-full object-cover border-2 border-[#d4b996]"
          />
          <div>
            <CardTitle className="text-lg text-[#3b2f2f]">Sarah Johnson</CardTitle>
            <CardDescription>Hotel Manager, Grand Plaza</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground italic">
            "Best hotel management app ever! GuestHub has transformed how we operate.
            Our efficiency has improved by 40% since implementing this system."
          </p>
        </CardContent>
      </Card>

      <Card className="border-border bg-white/80 backdrop-blur-md shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="flex flex-row items-center gap-4">
          <img
            src={testimonial2}
            alt="Michael Chen"
            className="w-16 h-16 rounded-full object-cover border-2 border-[#d4b996]"
          />
          <div>
            <CardTitle className="text-lg text-[#3b2f2f]">Michael Chen</CardTitle>
            <CardDescription>Owner, Boutique Suites</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground italic">
            "The unified dashboard makes it so easy to oversee all operations.
            I can manage everything from anywhere, and my staff loves the intuitive interface."
          </p>
        </CardContent>
      </Card>

      <Card className="border-border bg-white/80 backdrop-blur-md shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="flex flex-row items-center gap-4">
          <img
            src={testimonial3}
            alt="Emily Rodriguez"
            className="w-16 h-16 rounded-full object-cover border-2 border-[#d4b996]"
          />
          <div>
            <CardTitle className="text-lg text-[#3b2f2f]">Emily Rodriguez</CardTitle>
            <CardDescription>Director of Operations, City Hotel</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground italic">
            "Exceptional software with amazing support. GuestHub has streamlined our
            booking process and improved guest satisfaction significantly."
          </p>
        </CardContent>
      </Card>
    </div>
  </div>
</section>


      {/* Contact Section */}
<section
  id="contact"
  className="py-20 relative"
  style={{
    background: `linear-gradient(135deg, rgba(245, 236, 220, 0.95), rgba(221, 204, 187, 0.9)), url('/assets/bg-texture.png')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }}
>
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-center mb-12">
      Get In Touch
    </h2>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
      {/* Contact Info */}
      <div className="space-y-6">
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-white/50 rounded-full shadow-md backdrop-blur-sm">
            <Mail className="h-6 w-6 text-[#c2a26d]" />
          </div>
          <div>
            <h3 className="font-semibold text-[#3b2f2f] mb-1">Email</h3>
            <a
              href="mailto:info@guesthub.com"
              className="text-muted-foreground hover:text-[#b08b52] transition-colors"
            >
              info@guesthub.com
            </a>
          </div>
        </div>
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-white/50 rounded-full shadow-md backdrop-blur-sm">
            <Phone className="h-6 w-6 text-[#c2a26d]" />
          </div>
          <div>
            <h3 className="font-semibold text-[#3b2f2f] mb-1">Phone</h3>
            <a
              href="tel:+919876543210"
              className="text-muted-foreground hover:text-[#b08b52] transition-colors"
            >
              +91 98765 43210
            </a>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <Card className="border-border bg-white/80 backdrop-blur-md shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader>
          <CardTitle className="text-[#3b2f2f]">Send us a message</CardTitle>
          <CardDescription className="text-muted-foreground">
            We'll get back to you as soon as possible
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="focus:border-[#b08b52] focus:ring-[#b08b52]/40"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-email">Email</Label>
              <Input
                id="contact-email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="focus:border-[#b08b52] focus:ring-[#b08b52]/40"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Your message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                required
                className="focus:border-[#b08b52] focus:ring-[#b08b52]/40"
              />
            </div>
            <Button
              type="submit"
              className="w-full shadow-md bg-[#c2a26d] hover:bg-[#b08b52] text-white transition-all"
            >
              Send Message
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  </div>
</section>


      <Footer />
    </div>
  );
};

export default Index;
