import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { mockAlerts } from "@/data/mockData";
import AlertCard from "@/components/shared/AlertCard";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

export default function StudentAlerts() {
  const { currentUser } = useAuth();
  const [severityFilter, setSeverityFilter] = useState("all");

  const alerts = mockAlerts.filter(a => a.studentId === currentUser?.id).filter(a => {
    if (severityFilter === "all") return true;
    return a.severity === severityFilter;
  });

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-end">
        <Select value={severityFilter} onValueChange={setSeverityFilter}>
          <SelectTrigger className="w-48" data-testid="select-filter-severity">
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
        <CardContent className="p-6">
          <div className="space-y-2">
            {alerts.length > 0 ? (
              alerts.map(alert => (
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
              <div className="text-center text-muted-foreground py-12">
                No alerts found matching your criteria.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}