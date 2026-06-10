import { useAuth } from "@/context/AuthContext";
import { mockMeetings, mockMentors } from "@/data/mockData";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function StudentMeetings() {
  const { currentUser } = useAuth();
  
  const meetings = mockMeetings.filter(m => m.studentId === currentUser?.id);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500 hover:bg-green-600">Completed</Badge>;
      case "scheduled":
        return <Badge variant="secondary" className="bg-blue-500 text-white hover:bg-blue-600">Scheduled</Badge>;
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getMentorName = (id: string) => {
    const mentor = mockMentors.find(m => m.id === id);
    return mentor ? mentor.name : "Unknown Mentor";
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <Card>
        <CardContent className="p-0">
          <div className="rounded-md border-0">
            <Table>
              <TableHeader className="bg-slate-50/50 dark:bg-card">
                <TableRow>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Mentor</TableHead>
                  <TableHead>Topic</TableHead>
                  <TableHead>Agenda</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {meetings.length > 0 ? (
                  meetings.map((meeting) => (
                    <TableRow key={meeting.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/50">
                      <TableCell className="whitespace-nowrap">
                        <div className="font-medium">{meeting.date}</div>
                        <div className="text-xs text-muted-foreground">{meeting.time}</div>
                      </TableCell>
                      <TableCell>{getMentorName(meeting.mentorId)}</TableCell>
                      <TableCell className="font-medium">{meeting.topic}</TableCell>
                      <TableCell className="text-muted-foreground text-sm max-w-xs truncate">
                        {meeting.agenda}
                      </TableCell>
                      <TableCell>{getStatusBadge(meeting.status)}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                      No meetings found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}