import type { LucideIcon } from "lucide-react";

// navLinks type
export type NavLink = {
  id: number;
  name: string;
  path: string;
};

/// testimonial type
export type Testimonial = {
  name: string;
  role: string;
  image: string;
  review: string;
};

// features type
export type Feature = {
  id: number;
  title: string;
};

// services type
export type Service = {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
};

// ai doctor type
export type AIDoctorAgent = {
  id: number;
  specialist: string;
  description: string;
  image: string;
  agentPrompt: string;
  type: "male" | "female";
  voiceId: string;
};

// steps type
export type Step = {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
};

// login response type
export type LoginRespose = {
  success: boolean;
  message: string;
};

// signup response type
export type SignupRespose = {
  success: boolean;
  message: string;
};

// logout response type
export type LogoutRespose = {
  success: boolean;
  message: string;
};

export type User = {
  _id: string;
  name: string;
  email: string;
  avatar: string;
  createdAt: string;
  updatedAt: string;
};

export type GetUserResponse = {
  success: boolean;
  user: User;
};

export type SuggestedDoctorResponse = {
  success: boolean;
  doctors: AIDoctorAgent[];
};

export type SessionDetails = {
  _id: string;
  sessionId: string;
  notes: string;
  selectedDoctor: AIDoctorAgent;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
};

export type SessionResponse = {
  success: boolean;
  sessionDetails: SessionDetails;
};

export type ReportResponse = {
  success: boolean;
  reports: Report[];
};

export type Report = {
  _id: string;
  sessionId: string;
  notes: string;
  selectedDoctor: AIDoctorAgent;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  conversation?: Conversation[];
  report?: MedicalReport;
};

export type Conversation = {
  role: "assistant" | "user";
  text: string;
};

export type MedicalReport = {
  sessionId: string;
  agent: string;
  user: string;
  timestamp: string;
  chiefComplaint: string;
  summary: string;
  symptoms: string[];
  duration: string;
  severity: string;
  medicationsMentioned: string[];
  recommendations: string[];
};
