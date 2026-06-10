import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface Student {
  id: string;
  name: string;
  rollNo: string;
  semester: number;
  department: string;
  attendance: number;
  avgMarks: number;
  status: string;
}

interface StudentTableProps {
  students: Student[];
}

export default function StudentTable({ students }: StudentTableProps) {
  const [search, setSearch] = useState("");
  const [semesterFilter, setSemesterFilter] = useState("all");

  const filteredStudents = students.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || 
                          s.rollNo.toLowerCase().includes(search.toLowerCase());
    const matchesSemester = semesterFilter === "all" || s.semester.toString() === semesterFilter;
    return matchesSearch && matchesSemester;
  });

  const getStatusBadge = (status: string, attendance: number) => {
    if (attendance >= 75) return <Badge className="bg-green-500 hover:bg-green-600">Good</Badge>;
    if (attendance >= 60) return <Badge variant="secondary" className="bg-amber-500 text-white hover:bg-amber-600">Warning</Badge>;
    return <Badge variant="destructive">Danger</Badge>;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or ID..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-testid="input-search-students"
          />
        </div>
        <Select value={semesterFilter} onValueChange={setSemesterFilter}>
          <SelectTrigger className="w-full sm:w-40" data-testid="select-filter-semester">
            <SelectValue placeholder="Filter Semester" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Semesters</SelectItem>
            <SelectItem value="4">Semester 4</SelectItem>
            <SelectItem value="6">Semester 6</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-md border bg-card overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50/50 dark:bg-card">
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>ID / Roll No</TableHead>
              <TableHead>Sem</TableHead>
              <TableHead>Attendance</TableHead>
              <TableHead>Avg Marks</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <TableRow key={student.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/50">
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell className="text-muted-foreground">{student.rollNo}</TableCell>
                  <TableCell>{student.semester}</TableCell>
                  <TableCell>
                    <span className="font-medium">{student.attendance}%</span>
                  </TableCell>
                  <TableCell>{student.avgMarks}%</TableCell>
                  <TableCell>{getStatusBadge(student.status, student.attendance)}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No students found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}