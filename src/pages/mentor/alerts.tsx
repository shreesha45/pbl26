import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { mockAlerts, mockStudents } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";

export default function MentorAlerts() {
  const { currentUser } = useAuth();
  
  const assignedStudents = mockStudents.filter(s => s.mentorId === currentUser?.id);
  const studentIds = assignedStudents.map(s => s.id);
  
  const allAlerts = mockAlerts.filter(a => studentIds.includes(a.studentId));

  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("all");

  const filteredAlerts = allAlerts.filter(alert => {
    const student = mockStudents.find(s => s.id === alert.studentId);
    const matchesSearch = student?.name.toLowerCase().includes(search.toLowerCase());
    const matchesSeverity = severityFilter === "all" || alert.severity === severityFilter;
    
    return matchesSearch && matchesSeverity;
  });

  const getStudentName = (id: string) => {
    const student = mockStudents.find(s => s.id === id);
    return student ? student.name : "Unknown Student";
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "high":
        return <Badge variant="destructive">High</Badge>;
      case "medium":
        return <Badge className="bg-amber-500 hover:bg-amber-600 text-white">Medium</Badge>;
      case "low":
        return <Badge className="bg-blue-500 hover:bg-blue-600 text-white">Low</Badge>;
      default:
        return <Badge variant="outline">{severity}</Badge>;
    }
  };

  const formatType = (type: string) => {
    return type.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search alerts by student name..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-testid="input-search-alerts"
          />
        </div>
        <Select value={severityFilter} onValueChange={setSeverityFilter}>
          <SelectTrigger className="w-full sm:w-48" data-testid="select-filter-severity">
            <SelectValue placeholder="Filter Severity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Severities</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader className="pb-3 border-b border-border mb-4">
          <CardTitle className="text-lg">Student Alerts Directory</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="rounded-md border-0">
            <Table>
              <TableHeader className="bg-slate-50/50 dark:bg-card">
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Message</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAlerts.length > 0 ? (
                  filteredAlerts.map((alert) => (
                    <TableRow key={alert.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/50">
                      <TableCell className="whitespace-nowrap font-medium">{alert.date}</TableCell>
                      <TableCell className="font-medium">{getStudentName(alert.studentId)}</TableCell>
                      <TableCell>{formatType(alert.type)}</TableCell>
                      <TableCell className="text-muted-foreground max-w-xs truncate">{alert.message}</TableCell>
                      <TableCell>{getSeverityBadge(alert.severity)}</TableCell>
                      <TableCell>
                        {alert.isRead ? (
                          <Badge variant="outline" className="text-muted-foreground border-muted">Acknowledged</Badge>
                        ) : (
                          <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">New</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                      No alerts found matching your filters.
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