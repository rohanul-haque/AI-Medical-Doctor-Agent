import { AIDoctorAgents } from "@/data/data";
import AppLayout from "@/layout/AppLayout";
import DoctorCard from "./DoctorCard";
import SectionTitle from "./SectionTitle";

const Doctors = () => {
  return (
    <section id="doctors" className="bg-gray-100/50 py-20 dark:bg-gray-900/50">
      <AppLayout>
        {/* Heading */}
        <SectionTitle
          badge="Our Doctors"
          heading="Meet Our AI Specialists"
          description="Highly trained AI-powered doctors ready to assist you 24/7 with smart and instant healthcare support."
        />

        {/* Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {AIDoctorAgents.map((doc) => (
            <DoctorCard key={doc.id} doc={doc} />
          ))}
        </div>
      </AppLayout>
    </section>
  );
};

export default Doctors;
