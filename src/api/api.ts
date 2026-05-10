import type {
  AIDoctorAgent,
  GetUserResponse,
  LoginRespose,
  ReportResponse,
  SignupRespose,
} from "@/types/type";
import { axiosInstance } from "./axiosInstance";

// signup
export const signup = async ({
  avatar,
  name,
  email,
  password,
}: {
  avatar: File | null;
  name: string;
  email: string;
  password: string;
}) => {
  if (!avatar || !name || !email || !password) {
    throw new Error("All fields are required");
  }

  const formData = new FormData();
  formData.append("avatar", avatar);
  formData.append("name", name);
  formData.append("email", email);
  formData.append("password", password);

  const { data } = await axiosInstance.post<SignupRespose>(
    "/auth/signup",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return data;
};

// login
export const login = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  if (!email || !password) {
    throw new Error("All fields are required");
  }

  const { data } = await axiosInstance.post<LoginRespose>("/auth/login", {
    email,
    password,
  });

  return data;
};

// get auth user
export const getAuthUser = async (): Promise<GetUserResponse> => {
  const { data } = await axiosInstance.get<GetUserResponse>("/auth/me");

  console.log(data);

  return data;
};

// create session chat
export const createSessionChat = async ({
  notes,
  doctor,
}: {
  notes: string;
  doctor: AIDoctorAgent;
}) => {
  const payload = {
    notes: notes || "",
    selectedDoctor: {
      id: doctor.id,
      specialist: doctor.specialist,
      description: doctor.description,
      image: doctor.image,
      agentPrompt: doctor.agentPrompt,
      voiceId: doctor.voiceId,
      type: doctor.type,
    },
  };

  const { data } = await axiosInstance.post("session-chat/create", payload);

  return data;
};

// get reports
export const getReports = async () => {
  const { data } = await axiosInstance.get<ReportResponse>("/report/list");

  return data.reports;
};
