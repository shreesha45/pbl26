export const mockStudents = [
  { id: "S001", name: "Alice Johnson", rollNo: "CS21001", semester: 6, department: "Computer Science", email: "alice@uni.edu", phone: "555-0101", attendance: 85, avgMarks: 82, gpa: 3.8, mentorId: "M001", status: "good" },
  { id: "S002", name: "Bob Smith", rollNo: "CS21002", semester: 6, department: "Computer Science", email: "bob@uni.edu", phone: "555-0102", attendance: 72, avgMarks: 65, gpa: 2.9, mentorId: "M001", status: "warning" },
  { id: "S003", name: "Charlie Davis", rollNo: "CS21003", semester: 6, department: "Computer Science", email: "charlie@uni.edu", phone: "555-0103", attendance: 58, avgMarks: 50, gpa: 2.1, mentorId: "M001", status: "danger" },
  { id: "S004", name: "Diana Prince", rollNo: "CS21004", semester: 6, department: "Computer Science", email: "diana@uni.edu", phone: "555-0104", attendance: 92, avgMarks: 90, gpa: 3.9, mentorId: "M001", status: "good" },
  { id: "S005", name: "Evan Wright", rollNo: "EE21001", semester: 4, department: "Electrical Eng", email: "evan@uni.edu", phone: "555-0105", attendance: 88, avgMarks: 78, gpa: 3.5, mentorId: "M002", status: "good" },
  { id: "S006", name: "Fiona Gallagher", rollNo: "EE21002", semester: 4, department: "Electrical Eng", email: "fiona@uni.edu", phone: "555-0106", attendance: 65, avgMarks: 70, gpa: 3.0, mentorId: "M002", status: "warning" },
  { id: "S007", name: "George Martin", rollNo: "EE21003", semester: 4, department: "Electrical Eng", email: "george@uni.edu", phone: "555-0107", attendance: 95, avgMarks: 85, gpa: 3.7, mentorId: "M002", status: "good" },
  { id: "S008", name: "Hannah Abbott", rollNo: "EE21004", semester: 4, department: "Electrical Eng", email: "hannah@uni.edu", phone: "555-0108", attendance: 45, avgMarks: 40, gpa: 1.8, mentorId: "M002", status: "danger" },
];

export const mockMentors = [
  { id: "M001", name: "Dr. Sarah Connor", email: "sarah@uni.edu", department: "Computer Science", assignedStudents: ["S001", "S002", "S003", "S004"] },
  { id: "M002", name: "Prof. Alan Grant", email: "alan@uni.edu", department: "Electrical Eng", assignedStudents: ["S005", "S006", "S007", "S008"] },
];

export const mockSubjects = [
  { subject: "Data Structures", marks: 85, maxMarks: 100, attendance: 90 },
  { subject: "Operating Systems", marks: 78, maxMarks: 100, attendance: 85 },
  { subject: "Computer Networks", marks: 82, maxMarks: 100, attendance: 80 },
  { type: "Database Systems", marks: 90, maxMarks: 100, attendance: 95 },
  { type: "Software Engineering", marks: 75, maxMarks: 100, attendance: 75 },
  { type: "Web Technologies", marks: 88, maxMarks: 100, attendance: 88 },
];

export const mockMeetings = [
  { id: "ME001", studentId: "S001", mentorId: "M001", date: "2025-05-10", time: "10:00 AM", topic: "Project Review", agenda: "Discuss final year project progress", status: "completed" },
  { id: "ME002", studentId: "S002", mentorId: "M001", date: "2025-05-12", time: "11:30 AM", topic: "Attendance Warning", agenda: "Discuss low attendance in core subjects", status: "scheduled" },
  { id: "ME003", studentId: "S003", mentorId: "M001", date: "2025-05-15", time: "02:00 PM", topic: "Academic Counseling", agenda: "Action plan for improving grades", status: "scheduled" },
  { id: "ME004", studentId: "S004", mentorId: "M001", date: "2025-05-01", time: "09:00 AM", topic: "Career Guidance", agenda: "Placement preparation", status: "cancelled" },
];

export const mockAlerts = [
  { id: "A001", studentId: "S003", type: "low_attendance", severity: "high", message: "Attendance dropped below 60%", date: "2025-05-08", isRead: false },
  { id: "A002", studentId: "S002", type: "poor_performance", severity: "medium", message: "Failed internal assessment in OS", date: "2025-05-09", isRead: false },
  { id: "A003", studentId: "S001", type: "missed_assignment", severity: "low", message: "Missed deadline for Web Tech lab", date: "2025-05-10", isRead: true },
  { id: "A004", studentId: "S008", type: "low_attendance", severity: "high", message: "Consecutive absence for 2 weeks", date: "2025-05-05", isRead: true },
];

export const studentDashboardStats = {
  attendance: 85,
  avgMarks: 82,
  upcomingMeetings: 2,
  alerts: 1,
};

export const mentorDashboardStats = {
  totalStudents: 4,
  lowAttendance: 1,
  recentMeetings: 3,
  pendingAlerts: 2,
};