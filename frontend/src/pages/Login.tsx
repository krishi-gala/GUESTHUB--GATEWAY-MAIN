import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authService } from "@/services/api";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Hotel } from "lucide-react";
import logo from "@/assets/guesthub_logo.png";


const Login = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("guest");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await authService.login({ email, password, role });
      console.log("Login successful:", response);

      // If backend returned an ApiResponse (success=false), treat as error
      const serverRole = response && response.role ? response.role : null;

      toast({
        title: "Welcome back!",
        description: "Login successful.",
        className: "bg-green-500 text-white",
      });

      // Use server role to navigate if available, otherwise fallback to selected role
      const finalRole = serverRole || role;
      if (finalRole === "admin") navigate("/admin-dashboard");
      else if (finalRole === "staff") navigate("/staff-dashboard");
      else navigate("/guest-dashboard");
    } catch (error: any) {
      console.error("Login failed:", error);
      const serverMsg = error?.response?.data?.message || error?.message || "Invalid email or password. Please try again.";
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: serverMsg,
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F5EBD0] via-[#F7F2E7] to-[#F5EBD0] px-4">
      <Card className="w-full max-w-md shadow-xl border-border bg-[#FFF9F1]">
        <CardHeader className="space-y-3 text-center">
          <div className="flex justify-center">
  <div className="p-3 bg-primary/10 rounded-full">
    <img
      src={logo}
      alt="GuestHub Logo"
      className="h-10 w-10 object-contain rounded-full"
    />
  </div>
</div>

          <CardTitle className="text-2xl font-bold text-foreground">Welcome Back</CardTitle>
          <CardDescription className="text-muted-foreground">
            Sign in to your GuestHub account
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-[#FFFDF8] border-border"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-[#FFFDF8] border-border"
              />
            </div>

            <div className="space-y-2">
              <Label>Role</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger className="bg-[#FFFDF8] border-border">
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="staff">Staff</SelectItem>
                  <SelectItem value="guest">Guest</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>

          <CardFooter className="flex flex-col space-y-4">
            <Button
              type="submit"
              className="w-full bg-[#E6C9A8] hover:bg-[#d8b896] text-foreground font-semibold shadow-sm hover:shadow-md transition-all"
            >
              Login
            </Button>
            <p className="text-sm text-muted-foreground text-center">
              Don't have an account?{" "}
              <Link to="/register" className="text-primary hover:underline font-medium">
                Register here
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default Login;
