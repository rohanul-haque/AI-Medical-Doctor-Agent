import type { Report } from "@/types/type";
import moment from "moment";
import { TableCell, TableRow } from "./ui/table";
import ViewReport from "./ViewReport";

const ReportTable = ({ report }: { report: Report }) => {
  return (
    <TableRow>
      <TableCell className="font-medium">
        {report?.report?.agent
          ? report.report.agent.replace("AI", "")
          : "General Physician"}
      </TableCell>

      <TableCell>
        {report?.notes ? `${report.notes.slice(0, 50)}...` : "No description"}
      </TableCell>

      <TableCell>
        {report?.createdAt ? moment(report.createdAt).fromNow() : "N/A"}
      </TableCell>

      <TableCell className="text-right">
        <ViewReport report={report} />
      </TableCell>
    </TableRow>
  );
};

export default ReportTable;
