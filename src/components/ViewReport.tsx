import type { Report } from "@/types/type";
import moment from "moment";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

const ViewReport = ({ report }: { report: Report }) => {
  const doctorName =
    report?.report?.agent?.replace("AI", "") || "General Physician";

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="px-0" size="sm" variant="link">
          View Report
        </Button>
      </DialogTrigger>

      {/* Modal */}
      <DialogContent className="max-h-125 overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-gray-800 dark:text-gray-100">
            AI Medical Report
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 text-sm text-gray-700 dark:text-gray-300">
          {/* Session Info */}
          <div>
            <h2 className="border-b-2 border-green-500 pb-1 font-semibold text-gray-800 dark:text-gray-100">
              Session Info
            </h2>
            <div className="mt-2 space-y-1">
              <p>
                <b className="text-gray-900 dark:text-gray-100">Doctor:</b>{" "}
                {doctorName}
              </p>
              <p>
                <b className="text-gray-900 dark:text-gray-100">
                  Consulted on:
                </b>{" "}
                {report?.report?.timestamp
                  ? moment(report.report.timestamp).format(
                      "MMM DD, YYYY hh:mm A",
                    )
                  : "N/A"}
              </p>
            </div>
          </div>

          {/* Patient Problem */}
          <div>
            <h2 className="border-b-2 border-green-500 pb-1 font-semibold text-gray-800 dark:text-gray-100">
              Patient Problem
            </h2>
            <div className="mt-2">
              {report?.report?.chiefComplaint || "Not specified"}
            </div>
          </div>

          {/* Summary */}
          <div>
            <h2 className="border-b-2 border-green-500 pb-1 font-semibold text-gray-800 dark:text-gray-100">
              Summary
            </h2>
            <p className="mt-2 leading-relaxed">
              {report?.report?.summary || "No summary available"}
            </p>
          </div>

          {/* Symptoms */}
          <div>
            <h2 className="border-b-2 border-green-500 pb-1 font-semibold text-gray-800 dark:text-gray-100">
              Symptoms
            </h2>
            <ul className="mt-2 space-y-1">
              {report?.report?.symptoms?.length ? (
                report.report.symptoms.map((symptom: string, i: number) => (
                  <li key={i}>• {symptom}</li>
                ))
              ) : (
                <li>No symptoms listed</li>
              )}
            </ul>
          </div>

          {/* Medications */}
          <div>
            <h2 className="border-b-2 border-green-500 pb-1 font-semibold text-gray-800 dark:text-gray-100">
              Medications
            </h2>
            <ul className="mt-2 space-y-1">
              {report?.report?.medicationsMentioned?.length ? (
                report.report.medicationsMentioned.map(
                  (med: string, i: number) => <li key={i}>• {med}</li>,
                )
              ) : (
                <li>No medications mentioned</li>
              )}
            </ul>
          </div>

          {/* Recommendations */}
          <div>
            <h2 className="border-b-2 border-green-500 pb-1 font-semibold text-gray-800 dark:text-gray-100">
              Recommendations
            </h2>
            <ul className="mt-2 space-y-1">
              {report?.report?.recommendations?.length ? (
                report.report.recommendations.map((rec: string, i: number) => (
                  <li key={i}>• {rec}</li>
                ))
              ) : (
                <li>No recommendations</li>
              )}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ViewReport;
