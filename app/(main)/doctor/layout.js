import { PageHeader } from "@/components/ui/page-header";
import { Stethoscope } from "lucide-react";


export const metadata = {
   title: "MediDoc — Doctor appointment app",
  description: "Connect with doctors anywhere, anytime",
};

export default async function DoctorDashboardLayout({ children }) {
  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader icon={<Stethoscope />} title="Doctor Dashboard" />

      {children}
    </div>
  );
}