import AddNewSession from "@/components/AddNewSession";
import DashboardHeader from "@/components/DashboardHeader";
import ReportTable from "@/components/ReportTable";
import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useReport } from "@/hooks/useReport";
import { Activity, Stethoscope, UserRound } from "lucide-react";

const Dashboard = () => {
  const { reports } = useReport();

  return (
    <>
      <DashboardHeader />

      <div className="mx-auto flex max-w-7xl flex-col px-5 md:flex-row">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="h-screen flex-1 border-t pt-3 lg:border-l lg:p-6">
          {/* Header */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
                Dashboard
              </h2>

              <p className="text-sm text-gray-500 dark:text-gray-400">
                Welcome to your dashboard
              </p>
            </div>

            <div className="w-full sm:w-auto">
              <AddNewSession />
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {/* Reports */}
            <Card className="rounded-md">
              <CardContent className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-purple-100 dark:bg-purple-900/20">
                  <Activity className="text-purple-600 dark:text-purple-400" />
                </div>

                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Total Reports
                  </p>

                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
                    {reports?.length || 0}
                  </h3>
                </div>
              </CardContent>
            </Card>

            {/* Consultations */}
            <Card className="rounded-md">
              <CardContent className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-green-100 dark:bg-green-900/20">
                  <Stethoscope className="text-green-600 dark:text-green-400" />
                </div>

                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Total Consultation
                  </p>

                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
                    {reports?.length || 0}
                  </h3>
                </div>
              </CardContent>
            </Card>

            {/* Doctors */}
            <Card className="rounded-md sm:col-span-2 xl:col-span-1">
              <CardContent className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-blue-100 dark:bg-blue-900/20">
                  <UserRound className="text-blue-600 dark:text-blue-400" />
                </div>

                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Total Doctor Available
                  </p>

                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
                    10
                  </h3>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Latest Reports */}
          <div className="mt-10 w-full">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
                Recent Reports
              </h2>

              <Button className="w-full px-4 py-2 sm:w-auto" variant="outline">
                See All Reports
              </Button>
            </div>

            {/* Responsive Table */}
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-[180px]">
                      Doctor Specialist
                    </TableHead>

                    <TableHead className="min-w-[250px]">Description</TableHead>

                    <TableHead className="min-w-[180px]">Date</TableHead>

                    <TableHead className="min-w-[120px] text-right">
                      Action
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {reports?.length > 0 ? (
                    reports
                      .slice(0, 5)
                      .map((report) => (
                        <ReportTable key={report._id} report={report} />
                      ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={4}
                        className="py-6 text-center text-gray-500 dark:text-gray-400"
                      >
                        No reports found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
