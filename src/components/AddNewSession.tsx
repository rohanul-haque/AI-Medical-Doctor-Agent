import { axiosInstance } from "@/api/axiosInstance";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { AIDoctorAgent, SuggestedDoctorResponse } from "@/types/type";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Textarea } from "./ui/textarea";

const AddNewSession = () => {
  const [notes, setNotes] = useState("");
  const [suggestedDoctors, setSuggestedDoctors] = useState<AIDoctorAgent[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<AIDoctorAgent | null>(
    null,
  );

  const navigate = useNavigate();

  const { mutate: suggestDoctors, isPending: isSuggesting } = useMutation({
    mutationFn: async (notes: string) => {
      const { data } = await axiosInstance.post<SuggestedDoctorResponse>(
        "/suggest/doctors",
        { notes },
      );
      return data;
    },
    onSuccess: (data) => {
      setSuggestedDoctors(data.doctors);
    },
  });

  const { mutate: startConsultation, isPending: isConsulting } = useMutation({
    mutationFn: async ({
      notes,
      doctor,
    }: {
      notes: string;
      doctor: AIDoctorAgent;
    }) => {
      const { data } = await axiosInstance.post("session-chat/create", {
        notes,
        selectedDoctor: doctor,
      });
      return data;
    },
    retry: false,
    onSuccess: (data) => {
      navigate(`/dashboard/call/${data?.sessionChat.sessionId}`);
    },
  });

  const handleNext = () => {
    if (!notes.trim()) return;
    suggestDoctors(notes);
  };

  const handleSubmit = () => {
    if (!selectedDoctor) return;
    startConsultation({ notes, doctor: selectedDoctor });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-green-500 py-4 text-white hover:bg-green-600">
          + Start a consultation
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Basic Details</DialogTitle>
        </DialogHeader>

        {suggestedDoctors.length === 0 ? (
          <>
            <DialogDescription>
              Add your symptoms to help find a doctor
            </DialogDescription>

            <Textarea
              placeholder="e.g. I have had a fever..."
              className="h-32"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3">
              {suggestedDoctors.map((doctor) => (
                <div
                  key={doctor.id}
                  onClick={() => setSelectedDoctor(doctor)}
                  className={`cursor-pointer rounded-lg border p-3 text-center transition-all hover:scale-[1.03] ${
                    selectedDoctor?.id === doctor.id
                      ? "border-green-500 ring-1 ring-green-500"
                      : ""
                  }`}
                >
                  <img
                    src={doctor.image}
                    alt={doctor.specialist}
                    className="mx-auto h-12 w-12 rounded-full object-cover"
                  />

                  <h4 className="mt-2 text-sm font-medium">
                    {doctor.specialist}
                  </h4>

                  <p className="line-clamp-2 text-xs text-gray-500">
                    {doctor.description}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>

          {suggestedDoctors.length === 0 ? (
            <Button
              onClick={handleNext}
              disabled={isSuggesting}
              className="bg-green-500 hover:bg-green-600"
            >
              {isSuggesting ? (
                "Loading..."
              ) : (
                <>
                  Next <ArrowRight />
                </>
              )}
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!selectedDoctor || isConsulting}
              className="bg-green-500 hover:bg-green-600"
            >
              {isConsulting ? "Starting..." : "Submit"}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddNewSession;
