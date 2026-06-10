import PerformanceChart from "@/components/shared/PerformanceChart";
import { mockSubjects } from "@/data/mockData";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";

export default function StudentPerformance() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="h-80">
        <PerformanceChart 
          data={mockSubjects} 
          title="Subject-wise Performance Overview" 
          description="Detailed view of your marks across all enrolled subjects" 
        />
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="rounded-md border-0">
            <Table>
              <TableHeader className="bg-slate-50/50 dark:bg-card">
                <TableRow>
                  <TableHead>Subject Name</TableHead>
                  <TableHead className="text-right">Marks Obtained</TableHead>
                  <TableHead className="text-right">Max Marks</TableHead>
                  <TableHead className="text-right">Percentage</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockSubjects.map((subject, index) => {
                  const name = subject.subject || subject.type || "Subject";
                  const percentage = Math.round((subject.marks / subject.maxMarks) * 100);
                  
                  return (
                    <TableRow key={index} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/50">
                      <TableCell className="font-medium">{name}</TableCell>
                      <TableCell className="text-right">{subject.marks}</TableCell>
                      <TableCell className="text-right">{subject.maxMarks}</TableCell>
                      <TableCell className="text-right font-medium text-primary">
                        {percentage}%
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}