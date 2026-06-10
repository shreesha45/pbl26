import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, User, Users } from "lucide-react";

export default function Login() {
  const [, setLocation] = useLocation();
  const { login } = useAuth();
  const [role, setRole] = useState<"student" | "mentor" | null>(null);

  const handleLogin = () => {
    if (role) {
      login(role);
      setLocation(`/${role}/dashboard`);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-background p-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-500/5 blur-3xl" />
      </div>

      <Card className="w-full max-w-md z-10 shadow-xl border-border/60">
        <CardHeader className="space-y-1 text-center pb-6">
          <div className="mx-auto w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center mb-4 shadow-sm">
            <GraduationCap className="h-7 w-7" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">EduPortal</CardTitle>
          <CardDescription className="text-base">
            Academic Monitoring System
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-medium text-center text-muted-foreground">Select your role to continue</p>
            <div className="grid grid-cols-2 gap-4">
              <Button
                variant={role === "student" ? "default" : "outline"}
                className="h-24 flex flex-col gap-2 transition-all hover:border-primary/50"
                onClick={() => setRole("student")}
                data-testid="button-role-student"
              >
                <User className="h-6 w-6" />
                <span>Student</span>
              </Button>
              <Button
                variant={role === "mentor" ? "default" : "outline"}
                className="h-24 flex flex-col gap-2 transition-all hover:border-primary/50"
                onClick={() => setRole("mentor")}
                data-testid="button-role-mentor"
              >
                <Users className="h-6 w-6" />
                <span>Mentor</span>
              </Button>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button 
            className="w-full h-11 text-base shadow-sm" 
            disabled={!role} 
            onClick={handleLogin}
            data-testid="button-login-submit"
          >
            Sign In
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}