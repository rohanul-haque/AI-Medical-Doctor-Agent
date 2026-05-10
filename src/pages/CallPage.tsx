import { axiosInstance } from "@/api/axiosInstance";
import DashboardHeader from "@/components/DashboardHeader";
import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import type { AIDoctorAgent, SessionResponse } from "@/types/type";
import { useMutation, useQuery } from "@tanstack/react-query";
import VapiModule from "@vapi-ai/web";
import { PhoneCall, PhoneOff } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";

type Message = {
  role: string;
  text: string;
};

const CallPage = () => {
  const [sessionDetail, setSessionDetail] = useState<AIDoctorAgent>({
    id: 0,
    specialist: "",
    description: "",
    image: "",
    agentPrompt: "",
    type: "male",
    voiceId: "",
  });

  const [callStarted, setCallStarted] = useState(false);
  const [currentRole, setCurrentRole] = useState("");
  const [liveTranscript, setLiveTranscript] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  // ⏱️ Timer state
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef<null | any>(null);

  const vapiRef = useRef<any>(null);
  const { id } = useParams() as { id: string };
  // @ts-ignore
  const Vapi = VapiModule.default;

  // fetch session
  useQuery({
    queryKey: ["call", id],
    queryFn: async () => {
      const { data } = await axiosInstance.get<SessionResponse>(
        `/session-chat/${id}`,
      );
      setSessionDetail(data?.sessionDetails?.selectedDoctor);
      return data;
    },
    retry: false,
  });

  // ⏱️ Timer Logic
  useEffect(() => {
    if (callStarted) {
      timerRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [callStarted]);

  const formatTime = (sec: number) => {
    const min = Math.floor(sec / 60)
      .toString()
      .padStart(2, "0");
    const secRemain = (sec % 60).toString().padStart(2, "0");
    return `${min}:${secRemain}`;
  };

  // generate report
  const { mutate: generateReport, isPending: isGenerating } = useMutation({
    mutationFn: async ({
      id,
      messages,
      selectedDoctor,
    }: {
      id: string;
      messages: Message[];
      selectedDoctor: AIDoctorAgent;
    }) => {
      if (!messages?.length) throw new Error("Messages are empty");

      const { data } = await axiosInstance.patch(
        `/session-chat/create-report/${id}`,
        {
          messages,
          selectedDoctor,
        },
      );

      return data;
    },

    onSuccess: () => {
      toast.success("Report generated successfully");
    },

    onError: (error: any) => {
      console.error("❌ Report Error:", error?.response?.data || error.message);
      toast.error("Report generation failed");
    },
  });

  // START CALL
  const startCall = () => {
    if (!sessionDetail) return;

    if (vapiRef.current) {
      vapiRef.current.stop();
    }

    const vapi = new Vapi(import.meta.env.VITE_VAPI_VOICE_API_KEY);
    vapiRef.current = vapi;

    const vapConfig = {
      name: "AI Medical Doctor Voice Assistant",
      firstMessage:
        "Hello! I'm your AI doctor, here to support you with your health concerns. Please feel free to tell me what you're experiencing. Before we begin, may I know your name and age so I can assist you better?",
      transcriber: {
        provider: "assembly-ai",
        language: "en",
      },
      voice: {
        provider: "11labs",
        voiceId: sessionDetail.voiceId || "21m00Tcm4TlvDq8ikWAM",
      },
      model: {
        provider: "google",
        model: "gemini-3-flash-preview",
        messages: [
          {
            role: "system",
            content:
              sessionDetail.agentPrompt ||
              "You are a helpful AI medical assistant.",
          },
        ],
      },
    };

    vapi.start(vapConfig);

    vapi.on("call-start", () => {
      setCallStarted(true);
      setSeconds(0);
    });

    vapi.on("call-end", () => {
      setCallStarted(false);
    });

    vapi.on("speech-start", () => {
      setCurrentRole("assistant");
    });

    vapi.on("speech-end", () => {
      setCurrentRole("user");
    });

    vapi.on("message", (message: any) => {
      if (message.type === "transcript") {
        const { role, transcriptType, transcript } = message;

        if (transcriptType === "partial") {
          setLiveTranscript(transcript);
          setCurrentRole(role);
        }

        if (transcriptType === "final") {
          setMessages((prev) => [...prev, { role, text: transcript }]);
          setLiveTranscript("");
        }
      }
    });

    vapi.on("error", (err: any) => {
      console.error("Vapi Error:", err);
    });
  };

  // STOP CALL + report
  const stopCall = () => {
    if (!vapiRef.current || isGenerating) return;

    const finalMessages = [...messages];

    vapiRef.current.stop();
    vapiRef.current = null;
    setCallStarted(false);

    if (!finalMessages.length) {
      toast.error("No conversation found");
      return;
    }

    generateReport({
      id,
      messages: finalMessages,
      selectedDoctor: sessionDetail,
    });
  };

  useEffect(() => {
    return () => {
      if (vapiRef.current) {
        vapiRef.current.stop();
        vapiRef.current = null;
      }
    };
  }, []);

  return (
    <>
      <DashboardHeader />

      <div className="mx-auto flex max-w-7xl px-5">
        <Sidebar />

        <div className="flex-1 border-l p-4">
          <div className="rounded-lg border bg-gray-100/50 p-10 dark:bg-gray-900/50">
            {/* HEADER */}
            <div className="flex items-center justify-between">
              {callStarted ? (
                <div className="mb-6 inline-flex items-center gap-2 rounded-md bg-green-100 px-4 py-1.5 text-sm font-medium text-green-700">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-700 opacity-75"></span>
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500"></span>
                  </span>
                  <span>Connected</span>
                </div>
              ) : (
                <div className="mb-6 inline-flex items-center gap-2 rounded-md bg-green-100 px-4 py-1.5 text-sm font-medium text-green-700">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-red-500"></span>
                  <span>Not Connected</span>
                </div>
              )}

              {/* ⏱️ TIMER */}
              <span className="text-sm font-semibold text-gray-600">
                {formatTime(seconds)}
              </span>
            </div>

            {/* DOCTOR */}
            <div className="my-20 flex flex-col items-center">
              <img
                className="h-24 w-24 rounded-md border-4 border-green-500 object-cover"
                src={sessionDetail?.image}
                alt="doctor"
              />
              <h2 className="mt-4 text-lg font-semibold">
                {sessionDetail?.specialist}
              </h2>
              <p className="text-sm text-gray-500">
                {sessionDetail?.description}
              </p>
            </div>

            {/* MESSAGES */}
            <div className="mx-auto max-w-2xl space-y-4">
              {messages.slice(-2).map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.role === "assistant" ? "justify-start" : "justify-end"
                  }`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 text-sm shadow ${
                      msg.role === "assistant"
                        ? "rounded-2xl rounded-bl-none bg-green-200 text-gray-700"
                        : "rounded-2xl rounded-br-none bg-green-500 text-white"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {liveTranscript && (
                <div
                  className={`flex ${
                    currentRole === "assistant"
                      ? "justify-start"
                      : "justify-end"
                  }`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 text-sm shadow ${
                      currentRole === "assistant"
                        ? "rounded-2xl rounded-bl-none bg-green-200 text-gray-700"
                        : "rounded-2xl rounded-br-none bg-green-500 text-white"
                    }`}
                  >
                    {liveTranscript}
                  </div>
                </div>
              )}
            </div>

            {/* BUTTON */}
            <div className="mt-20 flex justify-center">
              {!callStarted ? (
                <Button
                  onClick={startCall}
                  className="cursor-pointer bg-green-500 px-8 py-5 text-white hover:bg-green-600"
                >
                  <PhoneCall /> Start Call
                </Button>
              ) : (
                <Button
                  onClick={stopCall}
                  disabled={isGenerating}
                  className="cursor-pointer bg-red-500 px-8 py-5 text-white hover:bg-red-600 disabled:opacity-50"
                >
                  {isGenerating ? (
                    "Generating Report..."
                  ) : (
                    <>
                      <PhoneOff /> Stop Call
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CallPage;
