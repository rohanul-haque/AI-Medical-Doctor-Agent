import { useQuery } from "@tanstack/react-query";

import { getReports } from "@/api/api";
import type { Report } from "@/types/type";

export const useReport = () => {
  const {
    data: reports,
    isLoading: isReportLoading,
    isError,
    error,
  } = useQuery<Report[]>({
    queryKey: ["reports"],
    queryFn: getReports,
    retry: false,
  });

  return {
    reports: reports ?? [],
    isReportLoading,
    isError,
    error,
  };
};
