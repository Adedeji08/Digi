import React from "react";
import Table from "../../../../components/table";
import { useNavigate } from "react-router-dom";

// Update this interface to match what you're actually receiving
interface TableData {
  _id?: string;
  lesson: string;
  views?: string;
  avg: number;
  completion: string;
  rating: string;
}

interface CourseTableProps {
  data: TableData[];
  isLoading: boolean;
}

const CourseTable: React.FC<CourseTableProps> = ({ data, isLoading }) => {

  // Format the data to include the formatted average time
  const formattedData = data?.map((item) => ({
    ...item,
    formattedAvg: item.avg.toFixed(2),
  }));

  const columns = [
    { header: "Lesson", accessor: "lesson" },
    { header: "Views", accessor: "views" },
    { header: "Avg.time", accessor: "formattedAvg" },
    { header: "Completion", accessor: "completion" },
    { header: "Rating", accessor: "rating" },
  ];

  if (isLoading) {
    return (
      <div className="py-3 bg-white rounded-[6px] border border-[#E2E8F0] mt-10 pt-5 min-h-[300px] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="py-3 bg-white rounded-[6px] border border-[#E2E8F0] mt-10 pt-5">
      <div className="md:flex justify-between px-5">
        <p className="text-base font-semibold">Content Performance</p>
      </div>

      {formattedData?.length > 0 ? (
        <Table columns={columns} data={formattedData} selectedUserId={null} />
      ) : (
        <div className="opacity-80 mt-10 font-bold text-center mx-auto">
          No data found
        </div>
      )}
    </div>
  );
};

export default CourseTable;
