import React, { useEffect, useRef } from "react";
import * as echarts from "echarts";

interface ChartData {
  enrollmentData: number[];
  enrollmentLabels: string[];
  completionRateData: {
    completed: number;
    inProgress: number;
    notStarted: number;
  };
}

interface StudentDashboardProps {
  chartData: ChartData;
  isLoading: boolean;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({
  chartData,
  isLoading,
}) => {
  const enrollmentChartRef = useRef<HTMLDivElement>(null);
  const completionChartRef = useRef<HTMLDivElement>(null);
  const enrollmentChartInstance = useRef<echarts.ECharts | null>(null);
  const completionChartInstance = useRef<echarts.ECharts | null>(null);

  // Initialize or update enrollment chart
  useEffect(() => {
    if (isLoading) return;

    // Initialize chart if ref exists and no instance exists
    if (enrollmentChartRef.current && !enrollmentChartInstance.current) {
      enrollmentChartInstance.current = echarts.init(enrollmentChartRef.current);
    }

    // Update chart options if instance exists
    if (enrollmentChartInstance.current) {
      const option = {
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          data: chartData.enrollmentLabels,
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
          },
          axisLabel: {
            color: "#666",
            fontSize: 12,
          },
        },
        yAxis: {
          type: "value",
          min: 0,
          max: Math.max(...chartData.enrollmentData) + 20,
          interval: Math.ceil(Math.max(...chartData.enrollmentData) / 5),
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
          },
          axisLabel: {
            color: "#666",
            fontSize: 12,
          },
          splitLine: {
            show: false,
          },
        },
        tooltip: {
          trigger: "axis",
          backgroundColor: "#fff",
          borderColor: "#ccc",
          borderWidth: 1,
          textStyle: {
            color: "#333",
          },
          formatter: function (params: any) {
            const data = params[0];
            return `${data.axisValue}<br/><strong>${data.data}</strong> enrolled`;
          },
        },
        series: [
          {
            data: chartData.enrollmentData,
            type: "line",
            smooth: true,
            lineStyle: {
              color: "#7CB342",
              width: 3,
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(124, 179, 66, 0.3)",
                },
                {
                  offset: 1,
                  color: "rgba(124, 179, 66, 0.1)",
                },
              ]),
            },
            symbol: "none",
          },
        ],
      };

      enrollmentChartInstance.current.setOption(option);
    }

    // Resize handler
    const handleResize = () => {
      enrollmentChartInstance.current?.resize();
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      // Don't dispose here - we'll handle disposal in a separate effect
    };
  }, [chartData, isLoading]);

  // Initialize or update completion chart
  useEffect(() => {
    if (isLoading) return;

    if (completionChartRef.current && !completionChartInstance.current) {
      completionChartInstance.current = echarts.init(completionChartRef.current);
    }

    if (completionChartInstance.current) {
      const option = {
        series: [
          {
            type: "pie",
            radius: ["50%", "80%"],
            center: ["50%", "50%"],
            data: [
              {
                value: chartData.completionRateData.completed,
                name: "Completed",
                itemStyle: {
                  color: "#5AA0F1",
                },
              },
              {
                value: chartData.completionRateData.inProgress,
                name: "In progress",
                itemStyle: {
                  color: "#69E3EF",
                },
              },
              {
                value: chartData.completionRateData.notStarted,
                name: "Not started",
                itemStyle: {
                  color: "#3DE18C",
                },
              },
            ],
            label: {
              show: false,
            },
            tooltip: {
              trigger: "item",
              formatter: "{b}: {c}%",
            },
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: "rgba(0, 0, 0, 0.5)",
              },
            },
          },
        ],
      };

      completionChartInstance.current.setOption(option);
    }

    const handleResize = () => {
      completionChartInstance.current?.resize();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [chartData, isLoading]);

  // Cleanup charts on unmount
  useEffect(() => {
    return () => {
      enrollmentChartInstance.current?.dispose();
      completionChartInstance.current?.dispose();
      enrollmentChartInstance.current = null;
      completionChartInstance.current = null;
    };
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Student Enrollment Chart */}
        <div
          className={`bg-white border rounded-lg p-6 shadow-sm transition-opacity ${
            isLoading ? "opacity-50" : ""
          }`}
        >
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Student enrollment
          </h2>
          {isLoading ? (
            <div className="w-full h-80 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
          ) : (
            <div ref={enrollmentChartRef} className="w-full h-80" />
          )}
        </div>

        {/* Completion Rate Chart */}
        <div
          className={`bg-white border rounded-lg p-6 shadow-sm transition-opacity ${
            isLoading ? "opacity-50" : ""
          }`}
        >
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Completion rate
          </h2>
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
          ) : (
            <div className="flex items-center">
              <div ref={completionChartRef} className="w-64 h-64" />
              <div className="ml-4 space-y-4">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-blue-500 rounded mr-3"></div>
                  <span className="text-gray-700 text-[12px]">
                    Completed:{" "}
                    <span className="font-semibold">
                      {chartData.completionRateData.completed}%
                    </span>
                  </span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-teal-400 rounded mr-3"></div>
                  <span className="text-gray-700 text-[12px]">
                    In progress:{" "}
                    <span className="font-semibold">
                      {chartData.completionRateData.inProgress}%
                    </span>
                  </span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-400 rounded mr-3"></div>
                  <span className="text-gray-700 text-[12px]">
                    Not started:{" "}
                    <span className="font-semibold">
                      {chartData.completionRateData.notStarted}%
                    </span>
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;