import { useAuth } from "@/context/AuthContext";
import { mockMentors } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, Building, Hash, GraduationCap, Calendar } from "lucide-react";

export default function StudentProfile() {
  const { currentUser } = useAuth();
  
  if (!currentUser) return null;

  const mentor = mockMentors.find(m => m.id === currentUser.mentorId);

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <Card className="overflow-hidden border-0 shadow-lg">
        <div className="h-32 bg-primary/10 relative">
          <div className="absolute -bottom-12 left-6">
            <Avatar className="h-24 w-24 border-4 border-card bg-card shadow-sm">
              <AvatarFallback className="text-2xl font-bold bg-primary/20 text-primary">
                {currentUser.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
        
        <CardContent className="pt-16 pb-8 px-6 sm:px-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">{currentUser.name}</h2>
              <p className="text-muted-foreground">{currentUser.department}</p>
            </div>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-primary/5 text-primary text-sm px-3 py-1">
                GPA: {currentUser.gpa}
              </Badge>
              <Badge variant={currentUser.status === "good" ? "default" : "secondary"} className="text-sm px-3 py-1 capitalize">
                {currentUser.status} Standing
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground border-b pb-2">Academic Details</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Hash className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground w-20">Roll No</span>
                  <span className="font-medium">{currentUser.rollNo}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground w-20">Semester</span>
                  <span className="font-medium">{currentUser.semester}</span>
                </div>
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground w-20">Mentor</span>
                  <span className="font-medium text-primary">{mentor?.name || "Unassigned"}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground border-b pb-2">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground w-20">Email</span>
                  <span className="font-medium">{currentUser.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground w-20">Phone</span>
                  <span className="font-medium">{currentUser.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground w-20">Dept</span>
                  <span className="font-medium">{currentUser.department}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}