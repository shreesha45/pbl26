import { useAuth } from "@/context/AuthContext";
import StudentTable from "@/components/shared/StudentTable";
import { mockStudents } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function MentorStudents() {
  const { currentUser } = useAuth();
  const assignedStudents = mockStudents.filter(s => s.mentorId === currentUser?.id);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Assigned Students Directory</CardTitle>
          <CardDescription>
            View and manage all students currently assigned to your mentorship
          </CardDescription>
        </CardHeader>
        <CardContent>
          <StudentTable students={assignedStudents} />
        </CardContent>
      </Card>
    </div>
  );
}