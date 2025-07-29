import React, { useEffect, useRef } from "react";
import * as echarts from "echarts";

const StudentDashboard: React.FC = () => {
  const enrollmentChartRef = useRef<HTMLDivElement>(null);
  const completionChartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Student Enrollment Chart
    if (enrollmentChartRef.current) {
      const enrollmentChart = echarts.init(enrollmentChartRef.current);

      const enrollmentOption = {
        tooltip: {
          trigger: "axis",
          axisPointer: {
            type: "shadow",
          },
          formatter: (params: any) => {
            return `<div style="font-weight:bold">${params[0].axisValue}</div>
                    <div>Students: ${params[0].data}</div>`;
          },
        },
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          data: [
            "June 1",
            "Jan 6",
            "June 15",
            "June 29",
            "July 5",
            "July 17",
            "July 20",
            "July 28",
          ],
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
          max: 75,
          interval: 15,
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
        series: [
          {
            data: [400, 800, 300, 100, 600, 1240, 2650, 25712],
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

      enrollmentChart.setOption(enrollmentOption);

      // Resize handler
      const handleResize = () => {
        enrollmentChart.resize();
      };
      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
        enrollmentChart.dispose();
      };
    }
  }, []);

  useEffect(() => {
    // Completion Rate Chart
    if (completionChartRef.current) {
      const completionChart = echarts.init(completionChartRef.current);

      // Data that matches the metrics
      const totalStudents = 25712;
      const expertInstructors = 508;
      const courses = 1217;
      const allStudents = 117602;

      const completionOption = {
        tooltip: {
          trigger: "item",
          formatter: (params: any) => {
            const percentage = (
              (params.value /
                (totalStudents + expertInstructors + courses + allStudents)) *
              100
            ).toFixed(1);
            return `${params.name}<br/>
                    Count: ${params.value}<br/>
                    Percentage: ${percentage}%`;
          },
        },
        series: [
          {
            type: "pie",
            radius: ["50%", "80%"],
            center: ["50%", "50%"],
            data: [
              {
                value: totalStudents,
                name: "Students",
                itemStyle: {
                  color: "#5AA0F1",
                },
              },
              {
                value: expertInstructors,
                name: "Expert Instructors",
                itemStyle: {
                  color: "#69E3EF",
                },
              },
              {
                value: courses,
                name: "All Courses",
                itemStyle: {
                  color: "#3DE18C",
                },
              },
              {
                value: allStudents,
                name: "All",
                itemStyle: {
                  color: "#3DE18C",
                },
              },
            ],
            label: {
              show: false,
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

      completionChart.setOption(completionOption);

      // Resize handler
      const handleResize = () => {
        completionChart.resize();
      };
      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
        completionChart.dispose();
      };
    }
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Student Enrollment Chart */}
        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Student enrollment
          </h2>
          <div ref={enrollmentChartRef} className="w-full h-80" />
        </div>

        {/* Completion Rate Chart */}
        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Completion rate
          </h2>
          <div className="flex items-center">
            <div ref={completionChartRef} className="w-64 h-64" />
            <div className="ml-4 space-y-4">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-blue-500 rounded mr-3"></div>
                <span className="text-gray-700 text-[12px]">
                  Students: <span className="font-semibold">25,712</span>
                </span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-teal-400 rounded mr-3"></div>
                <span className="text-gray-700 text-[12px]">
                  Expert Instructors: <span className="font-semibold">508</span>
                </span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-green-400 rounded mr-3"></div>
                <span className="text-gray-700 text-[12px]">
                  All courses: <span className="font-semibold">1217</span>
                </span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-red-400 rounded mr-3"></div>
                <span className="text-gray-700 text-[12px]">
                  All: <span className="font-semibold">117602</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
