import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Table from "../../../../components/table";
import { AnalyticsData } from "../../../../components/types";

interface UserTableProps {
  data: AnalyticsData[];
  selectedStatus?: string;
  handleStatusChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}

const CourseTable: React.FC<UserTableProps> = ({ data, selectedStatus }) => {
  const navigate = useNavigate();
  const [filteredData, setFilteredData] = useState<AnalyticsData[]>([]);

  const columns = [
    { header: "Lesson", accessor: "lesson" },
    { header: "Views", accessor: "views" },
    { header: "Avg.time", accessor: "avg" },
    { header: "Completion", accessor: "completion" },
    { header: "Rating", accessor: "rating" },
  ];

  const handleUserClick = (id: string) => {
    navigate(`/campaign/${id}`);
  };

  useEffect(() => {
    const filtered = data?.filter((market) => {});
    setFilteredData(filtered);
  }, [data, selectedStatus]);

  const combinedData = data?.map((course) => ({
    ...course,
  }));

  return (
    <div className="py-3 bg-white rounded-[6px] border border-[#E2E8F0] mt-10 pt-5">
      <div className="md:flex justify-between px-5">
        <p className="text-base font-semibold">Content Performance</p>
      </div>

      {combinedData?.length > 0 ? (
        <Table
          columns={columns}
          data={combinedData}
          selectedUserId={null}
          onUserClick={handleUserClick}
        />
      ) : (
        <div className="opacity-80 mt-10 font-bold  text-center mx-auto">
          No Data found
        </div>
      )}
    </div>
  );
};

export default CourseTable;
