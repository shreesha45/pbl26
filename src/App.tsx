import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import DashboardLayout from "@/components/layout/DashboardLayout";

// Shared
import Login from "@/pages/login";
import Register from "@/pages/register";
import NotFound from "@/pages/not-found";

// Student
import StudentDashboard from "@/pages/student/dashboard";
import StudentPerformance from "@/pages/student/performance";
import StudentMeetings from "@/pages/student/meetings";
import StudentAlerts from "@/pages/student/alerts";
import StudentProfile from "@/pages/student/profile";

// Mentor
import MentorDashboard from "@/pages/mentor/dashboard";
import MentorStudents from "@/pages/mentor/students";
import MentorAddPerformance from "@/pages/mentor/add-performance";
import MentorMeetings from "@/pages/mentor/meetings";
import MentorAlerts from "@/pages/mentor/alerts";

const queryClient = new QueryClient();

function ProtectedRoute({ component: Component, allowedRole, ...rest }: any) {
  const { currentRole } = useAuth();
  
  if (!currentRole) {
    return <Redirect to="/login" />;
  }
  
  if (allowedRole && currentRole !== allowedRole) {
    return <Redirect to={`/${currentRole}/dashboard`} />;
  }

  return (
    <DashboardLayout>
      <Component {...rest} />
    </DashboardLayout>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/">
        <Redirect to="/login" />
      </Route>
      
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />

      {/* Student Routes */}
      <Route path="/student/dashboard">
        {() => <ProtectedRoute component={StudentDashboard} allowedRole="student" />}
      </Route>
      <Route path="/student/performance">
        {() => <ProtectedRoute component={StudentPerformance} allowedRole="student" />}
      </Route>
      <Route path="/student/meetings">
        {() => <ProtectedRoute component={StudentMeetings} allowedRole="student" />}
      </Route>
      <Route path="/student/alerts">
        {() => <ProtectedRoute component={StudentAlerts} allowedRole="student" />}
      </Route>
      <Route path="/student/profile">
        {() => <ProtectedRoute component={StudentProfile} allowedRole="student" />}
      </Route>

      {/* Mentor Routes */}
      <Route path="/mentor/dashboard">
        {() => <ProtectedRoute component={MentorDashboard} allowedRole="mentor" />}
      </Route>
      <Route path="/mentor/students">
        {() => <ProtectedRoute component={MentorStudents} allowedRole="mentor" />}
      </Route>
      <Route path="/mentor/add-performance">
        {() => <ProtectedRoute component={MentorAddPerformance} allowedRole="mentor" />}
      </Route>
      <Route path="/mentor/meetings">
        {() => <ProtectedRoute component={MentorMeetings} allowedRole="mentor" />}
      </Route>
      <Route path="/mentor/alerts">
        {() => <ProtectedRoute component={MentorAlerts} allowedRole="mentor" />}
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;