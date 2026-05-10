import { createSessionChat } from "@/api/api";
import { useAuthUser } from "@/hooks/useAuthUser";
import type { AIDoctorAgent } from "@/types/type";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "./ui/button";

const DoctorCard = ({ doc }: { doc: AIDoctorAgent }) => {
  const navigate = useNavigate();
  const { authUser } = useAuthUser();

  // Start consultation mutation
  const { mutate: startConsultation, isSuccess: isConsulting } = useMutation({
    mutationFn: createSessionChat,

    retry: false,

    onSuccess: (data) => {
      const sessionId = data?.sessionChat?.sessionId;

      if (!sessionId) {
        console.error("Session ID missing");
        return;
      }

      navigate(`/dashboard/call/${sessionId}`);
    },

    onError: (error) => {
      console.error("Consultation Error:", error);
      toast.error("Consultation failed");
    },
  });

  // Start consultation handler
  const handleSubmit = (selectedDoctor: AIDoctorAgent) => {
    if (!authUser) {
      toast.warning("Please login to start a consultation.");
      navigate("/login");
      return;
    }

    const notes = selectedDoctor.description;

    startConsultation({
      notes,
      doctor: selectedDoctor,
    });
  };

  return (
    <div
      key={doc.id}
      className="group cursor-pointer overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:scale-105 hover:border-green-500 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-green-500"
    >
      {/* Image */}
      <div className="relative h-56 w-full overflow-hidden">
        <img
          src={doc.image}
          alt={doc.specialist}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {doc.specialist}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
          {doc.description}
        </p>

        {/* CTA */}
        <Button
          onClick={() => handleSubmit(doc)}
          disabled={isConsulting}
          className="mt-3 w-full cursor-pointer bg-green-500 hover:bg-green-600 disabled:opacity-50"
          size={"lg"}
        >
          {isConsulting ? "Starting..." : "Start a Consultation"}
          <ArrowRight />
        </Button>
      </div>
    </div>
  );
};

export default DoctorCard;
