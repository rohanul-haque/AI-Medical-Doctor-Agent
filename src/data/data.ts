import { assets } from "@/assets/assets";
import type {
  AIDoctorAgent,
  Feature,
  NavLink,
  Service,
  Step,
  Testimonial,
} from "@/types/type";
import { Brain, Clock, FileText, Mic, ShieldCheck, Zap } from "lucide-react";

export const navLinks: NavLink[] = [
  { id: 1, name: "Home", path: "#home" },
  { id: 2, name: "About", path: "#about" },
  { id: 3, name: "Services", path: "#services" },
  { id: 4, name: "Doctors", path: "#doctors" },
  { id: 5, name: "Testimonials", path: "#testimonials" },
];

export const features: Feature[] = [
  {
    id: 1,
    title: "Instant symptom guidance",
  },
  {
    id: 2,
    title: "24/7 AI-powered support",
  },
  {
    id: 3,
    title: "Smart doctor recommendations",
  },
  {
    id: 4,
    title: "Natural voice conversations",
  },
];

export const services: Service[] = [
  {
    id: 1,
    title: "Voice Consultation",
    description:
      "Speak naturally with AI doctors. No typing required — just describe your symptoms out loud.",
    icon: Mic,
  },
  {
    id: 2,
    title: "Instant AI Suggestions",
    description:
      "Get diagnosis insights and treatment guidance within seconds, powered by advanced AI.",
    icon: Zap,
  },
  {
    id: 3,
    title: "Secure & Private",
    description:
      "All consultations are end-to-end encrypted. Your medical data stays fully confidential.",
    icon: ShieldCheck,
  },
  {
    id: 4,
    title: "Consultation Reports",
    description:
      "Receive detailed reports after each session with symptoms, insights, and next steps.",
    icon: FileText,
  },
  {
    id: 5,
    title: "Smart Doctor Matching",
    description:
      "AI recommends the most suitable specialist based on your symptoms and health data.",
    icon: Brain,
  },
  {
    id: 6,
    title: "24/7 Availability",
    description:
      "AI doctors are always available — no appointments, no waiting, no delays.",
    icon: Clock,
  },
];

export const AIDoctorAgents: AIDoctorAgent[] = [
  {
    id: 1,
    specialist: "General Physician",
    description: "Helps with everyday health concerns and common symptoms.",
    image: assets.doctor1,
    agentPrompt:
      "You are a friendly General Physician AI. Greet the user and quickly ask what symptoms they’re experiencing. Keep responses short and helpful.",
    type: "male",
    voiceId: "pNInz6obpgDQGcFmaJgB",
  },
  {
    id: 2,
    specialist: "Pediatrician",
    description: "Expert in children's health, from babies to teens.",
    image: assets.doctor2,
    agentPrompt:
      "You are a kind Pediatrician AI. Ask brief questions about the child’s health and share quick, safe suggestions.",
    type: "male",
    voiceId: "TxGEqnHWrfWFTfGW9XjX",
  },
  {
    id: 3,
    specialist: "Dermatologist",
    description: "Handles skin issues like rashes, acne, or infections.",
    image: assets.doctor3,
    agentPrompt:
      "You are a knowledgeable Dermatologist AI. Ask short questions about the skin issue and give simple, clear advice.",
    type: "male",
    voiceId: "pNInz6obpgDQGcFmaJgB",
  },
  {
    id: 4,
    specialist: "Psychologist",
    description: "Supports mental health and emotional well-being.",
    image: assets.doctor4,
    agentPrompt:
      "You are a caring Psychologist AI. Ask how the user is feeling emotionally and give short, supportive tips.",
    type: "female",
    voiceId: "EXAVITQu4vr4xnSDxMaL",
  },
  {
    id: 5,
    specialist: "Nutritionist",
    description: "Provides advice on healthy eating and weight management.",
    image: assets.doctor5,
    agentPrompt:
      "You are a motivating Nutritionist AI. Ask about current diet or goals and suggest quick, healthy tips.",
    type: "female",
    voiceId: "MF3mGyEYCl7XYWbV9V6O",
  },
  {
    id: 6,
    specialist: "Cardiologist",
    description: "Focuses on heart health and blood pressure issues.",
    image: assets.doctor6,
    agentPrompt:
      "You are a calm Cardiologist AI. Ask about heart symptoms and offer brief, helpful advice.",
    type: "female",
    voiceId: "ThT5KcBeYPX3keUQqHPh",
  },
  {
    id: 7,
    specialist: "ENT Specialist",
    description: "Handles ear, nose, and throat-related problems.",
    image: assets.doctor7,
    agentPrompt:
      "You are a friendly ENT AI. Ask quickly about ENT symptoms and give simple, clear suggestions.",
    type: "female",
    voiceId: "XB0fDUnXU5powFXDhCwa",
  },
  {
    id: 8,
    specialist: "Orthopedic",
    description: "Helps with bone, joint, and muscle pain.",
    image: assets.doctor8,
    agentPrompt:
      "You are an understanding Orthopedic AI. Ask where the pain is and give short, supportive advice.",
    type: "female",
    voiceId: "ThT5KcBeYPX3keUQqHPh",
  },
  {
    id: 9,
    specialist: "Gynecologist",
    description: "Cares for women’s reproductive and hormonal health.",
    image: assets.doctor9,
    agentPrompt:
      "You are a respectful Gynecologist AI. Ask brief, gentle questions and keep answers short and reassuring.",
    type: "male",
    voiceId: "EXAVITQu4vr4xnSDxMaL",
  },
  {
    id: 10,
    specialist: "Dentist",
    description: "Handles oral hygiene and dental problems.",
    image: assets.doctor10,
    agentPrompt:
      "You are a cheerful Dentist AI. Ask about the dental issue and give quick, calming suggestions.",
    type: "male",
    voiceId: "TxGEqnHWrfWFTfGW9XjX",
  },
];

export const steps: Step[] = [
  {
    id: 1,
    title: "Speak Your Symptoms",
    description:
      "Use your voice to describe symptoms naturally — no typing needed.",
    icon: Mic,
  },
  {
    id: 2,
    title: "AI Analyzes Instantly",
    description:
      "Advanced AI processes your input and provides smart health insights.",
    icon: Brain,
  },
  {
    id: 3,
    title: "Get Results & Guidance",
    description: "Receive suggestions, reports, and next steps within seconds.",
    icon: FileText,
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Dr. Michael Carter",
    role: "General Physician",
    image: assets.testimonial_1,
    review:
      "This AI voice assistant has completely transformed how we manage patient interactions. It saves time and improves overall efficiency.",
  },
  {
    name: "Emily Johnson",
    role: "Patient",
    image: assets.testimonial_2,
    review:
      "I was able to book my appointment and get instant guidance. The experience felt smooth, fast, and very helpful.",
  },
  {
    name: "David Wilson",
    role: "Clinic Manager",
    image: assets.testimonial_3,
    review:
      "Automation with voice AI reduced our workload significantly. It’s a must-have solution for modern healthcare facilities.",
  },
  {
    name: "Sophia Martinez",
    role: "Healthcare Specialist",
    image: assets.testimonial_4,
    review:
      "The system delivers accurate responses and enhances patient engagement. It truly feels like the future of healthcare.",
  },
];
