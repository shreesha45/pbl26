import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { mockMentors, mockStudents } from "../data/mockData";

type Role = "student" | "mentor" | null;

interface AuthContextType {
  currentRole: Role;
  currentUser: any;
  login: (role: Role, id?: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentRole, setCurrentRole] = useState<Role>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const role = localStorage.getItem("portal_role") as Role;
    const userId = localStorage.getItem("portal_user_id");
    if (role && userId) {
      setCurrentRole(role);
      if (role === "student") {
        setCurrentUser(mockStudents.find(s => s.id === userId) || mockStudents[0]);
      } else if (role === "mentor") {
        setCurrentUser(mockMentors.find(m => m.id === userId) || mockMentors[0]);
      }
    }
  }, []);

  const login = (role: Role, id?: string) => {
    setCurrentRole(role);
    localStorage.setItem("portal_role", role || "");
    
    let user = null;
    if (role === "student") {
      user = id ? mockStudents.find(s => s.id === id) : mockStudents[0];
    } else if (role === "mentor") {
      user = id ? mockMentors.find(m => m.id === id) : mockMentors[0];
    }
    
    if (user) {
      setCurrentUser(user);
      localStorage.setItem("portal_user_id", user.id);
    }
  };

  const logout = () => {
    setCurrentRole(null);
    setCurrentUser(null);
    localStorage.removeItem("portal_role");
    localStorage.removeItem("portal_user_id");
  };

  return (
    <AuthContext.Provider value={{ currentRole, currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}