import AddNewSession from "@/components/AddNewSession";
import DashboardHeader from "@/components/DashboardHeader";
import DoctorCard from "@/components/DoctorCard";
import Sidebar from "@/components/Sidebar";
import { AIDoctorAgents } from "@/data/data";

const AIDoctorPage = () => {
  return (
    <>
      <DashboardHeader />

      <div className="mx-auto flex max-w-7xl flex-col px-5 md:flex-row">
        <Sidebar />

        <div className="flex-1 border-t pt-3 lg:border-l lg:p-6">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
                AI Doctors List
              </h2>
            </div>

            <AddNewSession />
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {AIDoctorAgents.map((doc) => (
              <DoctorCard key={doc.id} doc={doc} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default AIDoctorPage;
