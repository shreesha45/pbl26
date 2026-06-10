import { useAuth } from "@/context/AuthContext";
import DashboardCard from "@/components/shared/DashboardCard";
import StudentTable from "@/components/shared/StudentTable";
import AlertCard from "@/components/shared/AlertCard";
import { mentorDashboardStats, mockStudents, mockAlerts } from "@/data/mockData";
import { Users, AlertTriangle, CalendarDays, LineChart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function MentorDashboard() {
  const { currentUser } = useAuth();
  
  const assignedStudents = mockStudents.filter(s => s.mentorId === currentUser?.id);
  const studentIds = assignedStudents.map(s => s.id);
  
  const recentAlerts = mockAlerts
    .filter(a => studentIds.includes(a.studentId))
    .slice(0, 3);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard 
          title="Total Students" 
          value={mentorDashboardStats.totalStudents} 
          icon={<Users />} 
        />
        <DashboardCard 
          title="Low Attendance" 
          value={mentorDashboardStats.lowAttendance} 
          icon={<AlertTriangle />} 
          className="border-amber-200 dark:border-amber-900/50 bg-amber-50/30 dark:bg-amber-950/10"
        />
        <DashboardCard 
          title="Recent Meetings" 
          value={mentorDashboardStats.recentMeetings} 
          icon={<CalendarDays />} 
        />
        <DashboardCard 
          title="Pending Alerts" 
          value={mentorDashboardStats.pendingAlerts} 
          icon={<LineChart />} 
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <Link href="/mentor/add-performance" className="w-full sm:w-auto">
          <Button className="w-full" data-testid="button-quick-add-marks">Add Marks</Button>
        </Link>
        <Link href="/mentor/meetings" className="w-full sm:w-auto">
          <Button variant="outline" className="w-full" data-testid="button-quick-schedule">Schedule Meeting</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">My Assigned Students</CardTitle>
            </CardHeader>
            <CardContent>
              <StudentTable students={assignedStudents} />
            </CardContent>
          </Card>
        </div>
        
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Recent Student Alerts</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              {recentAlerts.length > 0 ? (
                recentAlerts.map(alert => (
                  <AlertCard 
                    key={alert.id}
                    type={alert.type}
                    severity={alert.severity as "low"|"medium"|"high"}
                    message={alert.message}
                    date={alert.date}
                    isRead={alert.isRead}
                  />
                ))
              ) : (
                <div className="text-center text-sm text-muted-foreground py-4">
                  No recent alerts.
                </div>
              )}
              
              {recentAlerts.length > 0 && (
                <Link href="/mentor/alerts">
                  <Button variant="ghost" className="w-full text-primary mt-2 text-sm">View All Alerts</Button>
                </Link>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}