import { useAuth } from "@/context/AuthContext";
import DashboardCard from "@/components/shared/DashboardCard";
import PerformanceChart from "@/components/shared/PerformanceChart";
import AttendanceProgress from "@/components/shared/AttendanceProgress";
import AlertCard from "@/components/shared/AlertCard";
import { studentDashboardStats, mockSubjects, mockAlerts } from "@/data/mockData";
import { CalendarDays, GraduationCap, Bell, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StudentDashboard() {
  const { currentUser } = useAuth();
  const recentAlerts = mockAlerts.filter(a => a.studentId === currentUser?.id).slice(0, 3);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard 
          title="Overall Attendance" 
          value={`${studentDashboardStats.attendance}%`} 
          icon={<CalendarDays />} 
          trend="2.5%" 
          trendUp={true} 
        />
        <DashboardCard 
          title="Average Marks" 
          value={`${studentDashboardStats.avgMarks}%`} 
          icon={<GraduationCap />} 
          trend="1.2%" 
          trendUp={true}
        />
        <DashboardCard 
          title="Upcoming Meetings" 
          value={studentDashboardStats.upcomingMeetings} 
          icon={<Activity />} 
        />
        <DashboardCard 
          title="Pending Alerts" 
          value={studentDashboardStats.alerts} 
          icon={<Bell />} 
          trend="1"
          trendUp={false}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PerformanceChart data={mockSubjects} />
        </div>
        
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Subject Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              {mockSubjects.map((sub, i) => (
                <AttendanceProgress 
                  key={i} 
                  subject={sub.subject || sub.type || "Subject"} 
                  percentage={sub.attendance} 
                />
              ))}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Recent Alerts</CardTitle>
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
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}