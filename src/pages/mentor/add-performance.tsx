import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { mockStudents } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function MentorAddPerformance() {
  const { currentUser } = useAuth();
  const { toast } = useToast();
  
  const assignedStudents = mockStudents.filter(s => s.mentorId === currentUser?.id);
  
  const [studentId, setStudentId] = useState("");
  const [subject, setSubject] = useState("");
  const [marks, setMarks] = useState("");
  const [maxMarks, setMaxMarks] = useState("100");
  const [semester, setSemester] = useState("");
  const [remarks, setRemarks] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId || !subject || !marks || !maxMarks || !semester) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Success",
      description: "Performance record added successfully.",
    });

    // Reset form
    setSubject("");
    setMarks("");
    setRemarks("");
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Add Performance Record</CardTitle>
          <CardDescription>
            Enter marks and remarks for your assigned students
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
                <Label htmlFor="semester">Semester <span className="text-destructive">*</span></Label>
                <Select value={semester} onValueChange={setSemester}>
                  <SelectTrigger id="semester" data-testid="select-semester">
                    <SelectValue placeholder="Select semester" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Semester 1</SelectItem>
                    <SelectItem value="2">Semester 2</SelectItem>
                    <SelectItem value="3">Semester 3</SelectItem>
                    <SelectItem value="4">Semester 4</SelectItem>
                    <SelectItem value="5">Semester 5</SelectItem>
                    <SelectItem value="6">Semester 6</SelectItem>
                    <SelectItem value="7">Semester 7</SelectItem>
                    <SelectItem value="8">Semester 8</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject Name <span className="text-destructive">*</span></Label>
                <Input 
                  id="subject" 
                  placeholder="e.g. Data Structures" 
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  data-testid="input-subject"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="marks">Marks Obtained <span className="text-destructive">*</span></Label>
                  <Input 
                    id="marks" 
                    type="number" 
                    placeholder="0"
                    value={marks}
                    onChange={(e) => setMarks(e.target.value)}
                    data-testid="input-marks"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxMarks">Max Marks <span className="text-destructive">*</span></Label>
                  <Input 
                    id="maxMarks" 
                    type="number"
                    value={maxMarks}
                    onChange={(e) => setMaxMarks(e.target.value)}
                    data-testid="input-max-marks"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="remarks">Mentor Remarks</Label>
              <Textarea 
                id="remarks" 
                placeholder="Enter feedback or observations regarding performance..." 
                className="min-h-[100px]"
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                data-testid="textarea-remarks"
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-end border-t pt-6">
            <Button type="submit" data-testid="button-submit-performance">
              Save Record
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}