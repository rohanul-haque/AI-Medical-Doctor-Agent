import AddNewSession from "@/components/AddNewSession";
import DashboardHeader from "@/components/DashboardHeader";
import ReportTable from "@/components/ReportTable";
import Sidebar from "@/components/Sidebar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useReport } from "@/hooks/useReport";

const ReportsPage = () => {
  const { reports } = useReport();
  return (
    <>
      <DashboardHeader />
      <div className="mx-auto flex max-w-7xl flex-col px-5 md:flex-row">
        <Sidebar />
        <div className="h-screen flex-1 pt-3 lg:border-l lg:p-6">
          {/* Header */}
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
              All Reports
            </h2>

            <AddNewSession />
          </div>

          {/* latest reports */}
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="max-w-50">Doctor Specialist</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {reports?.length > 0 ? (
                reports.map((report) => (
                  <ReportTable key={report._id} report={report} />
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="py-6 text-center text-gray-500"
                  >
                    No reports found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
};

export default ReportsPage;
