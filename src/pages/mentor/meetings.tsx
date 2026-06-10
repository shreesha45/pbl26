import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { mockMeetings, mockStudents } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export default function MentorMeetings() {
  const { currentUser } = useAuth();
  const { toast } = useToast();
  
  const assignedStudents = mockStudents.filter(s => s.mentorId === currentUser?.id);
  const meetings = mockMeetings.filter(m => m.mentorId === currentUser?.id);
  
  const [studentId, setStudentId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [topic, setTopic] = useState("");
  const [agenda, setAgenda] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId || !date || !time || !topic) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Success",
      description: "Meeting scheduled successfully.",
    });

    // Reset form
    setDate("");
    setTime("");
    setTopic("");
    setAgenda("");
  };

  const getStudentName = (id: string) => {
    const student = mockStudents.find(s => s.id === id);
    return student ? student.name : "Unknown Student";
  };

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

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Schedule New Meeting</CardTitle>
          <CardDescription>
            Set up a counseling or review session with an assigned student
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="student">Student <span className="text-destructive">*</span></Label>
                <Select value={studentId} onValueChange={setStudentId}>
                  <SelectTrigger id="student" data-testid="select-student">
                    <SelectValue placeholder="Select student" />
                  </SelectTrigger>
                  <SelectContent>
                    {assignedStudents.map(student => (
                      <SelectItem key={student.id} value={student.id}>
                        {student.name} ({student.rollNo})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="topic">Topic <span className="text-destructive">*</span></Label>
                <Input 
                  id="topic" 
                  placeholder="e.g. Academic Review" 
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  data-testid="input-topic"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Date <span className="text-destructive">*</span></Label>
                  <Input 
                    id="date" 
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    data-testid="input-date"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Time <span className="text-destructive">*</span></Label>
                  <Input 
                    id="time" 
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    data-testid="input-time"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="agenda">Agenda</Label>
              <Textarea 
                id="agenda" 
                placeholder="What will be discussed?" 
                className="min-h-[80px]"
                value={agenda}
                onChange={(e) => setAgenda(e.target.value)}
                data-testid="textarea-agenda"
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-end border-t pt-6">
            <Button type="submit" data-testid="button-schedule-meeting">
              Schedule Meeting
            </Button>
          </CardFooter>
        </form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Meeting History</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="rounded-md border-0">
            <Table>
              <TableHeader className="bg-slate-50/50 dark:bg-card">
                <TableRow>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Student</TableHead>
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
                      <TableCell className="font-medium">{getStudentName(meeting.studentId)}</TableCell>
                      <TableCell>{meeting.topic}</TableCell>
                      <TableCell className="text-muted-foreground text-sm max-w-[200px] truncate">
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