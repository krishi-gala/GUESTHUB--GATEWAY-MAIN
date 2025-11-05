import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authService } from "@/services/api";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import logo from "@/assets/guesthub_logo.png"; // 🌸 Import your logo

const Register = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "guest",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const navigate = useNavigate();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Passwords do not match!",
        });
      return;
    }
    
    try {
      // Remove confirmPassword before sending to API
      const { confirmPassword, ...registerData } = formData;
      const response = await authService.register(registerData);
      console.log("Registration successful:", response);
        toast({
          title: "Registration Successful!",
          description: "You can now login with your credentials.",
          className: "bg-green-500 text-white",
        });
      // Redirect to login page after successful registration
      navigate("/login");
    } catch (error) {
      console.error("Registration failed:", error);
        toast({
          variant: "destructive",
          title: "Registration Failed",
          description: "Please try again. " + (error instanceof Error ? error.message : "Unknown error occurred."),
        });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f8f3ec] via-[#f4e7d5] to-[#f0d9b5] px-4">
      <Card className="w-full max-w-md shadow-lg border border-[#e0cbb3] bg-[#fffaf5]">
        <CardHeader className="space-y-3 text-center">
          {/* 🌸 Logo Section */}
          <div className="flex justify-center">
            <div className="p-3 bg-[#f1e2cc] rounded-full shadow-sm">
              <img
                src={logo}
                alt="GuestHub Logo"
                className="h-12 w-12 object-contain rounded-full"
              />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-[#5c4430]">
            Create Account
          </CardTitle>
          <CardDescription className="text-[#7c6753]">
            Join GuestHub and start your journey
          </CardDescription>
        </CardHeader>

        {/* 🌿 Registration Form */}
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-[#5c4430]">
                Full Name
              </Label>
              <Input
                id="name"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                className="border-[#d8c3a5] focus:border-[#b08968]"
                required
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-[#5c4430]">
                Phone Number
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
                className="border-[#d8c3a5] focus:border-[#b08968]"
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#5c4430]">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                className="border-[#d8c3a5] focus:border-[#b08968]"
                required
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-[#5c4430]">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="border-[#d8c3a5] focus:border-[#b08968]"
                required
              />
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-[#5c4430]">
                Confirm Password
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="border-[#d8c3a5] focus:border-[#b08968]"
                required
              />
            </div>

            {/* Role */}
            <div className="space-y-2">
              <Label htmlFor="role" className="text-[#5c4430]">Role</Label>
              <Select value={formData.role} onValueChange={(val) => setFormData({ ...formData, role: val })}>
                <SelectTrigger className="bg-[#fffaf5] border-border">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="staff">Staff</SelectItem>
                  <SelectItem value="guest">Guest</SelectItem>
                </SelectContent>
              </Select>
            </div>

           
          </CardContent>

          {/* 🌸 Footer */}
          <CardFooter className="flex flex-col space-y-4">
            <Button
              type="submit"
              className="w-full shadow-sm hover:shadow-md transition-all bg-[#c7a97e] hover:bg-[#b08968] text-white"
            >
              Register
            </Button>
            <p className="text-sm text-[#7c6753] text-center">
              Already have an account?{" "}
              <Link to="/login" className="text-[#b08968] hover:underline font-medium">
                Login here
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default Register;
