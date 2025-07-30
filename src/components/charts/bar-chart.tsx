import React, { useEffect, useRef } from "react";
import * as echarts from "echarts";

interface StudentActivityData {
  date: string;
  students: number;
}

const StudentActivityChart: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);

  const data: StudentActivityData[] = [
    { date: "1 June", students: 400 },
    { date: "6 June", students: 800 },
    { date: "15 June", students: 300 },
    { date: "22 June", students: 100 },
    { date: "5 July", students: 600 },
    { date: "17 July", students: 1047 },
    { date: "20 July", students: 1240 },
    { date: "28 July", students: 1240 },
  ];

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = echarts.init(chartRef.current);

    const option = {
      title: {
        text: "Student activity",
        left: 0,
        top: 0,
        textStyle: {
          fontSize: 18,
          fontWeight: 600,
          color: "#374151",
          fontFamily: "system-ui, -apple-system, sans-serif",
        },
      },
      grid: {
        left: "8%",
        right: "4%",
        bottom: "15%",
        top: "20%",
        containLabel: true,
      },
      xAxis: {
        type: "category",
        data: data.map((item) => item.date),
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          color: "#6B7280",
          fontSize: 12,
          fontFamily: "system-ui, -apple-system, sans-serif",
        },
      },
      yAxis: {
        type: "value",
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          color: "#6B7280",
          fontSize: 12,
          fontFamily: "system-ui, -apple-system, sans-serif",
          formatter: (value: number) => value.toLocaleString(), // optional: for comma-separated numbers
        },
        splitLine: {
          lineStyle: {
            color: "#F3F4F6",
            width: 1,
          },
        },
      },
      series: [
        {
          name: "Students",
          type: "bar",
          data: data.map((item) => item.students),
          itemStyle: {
            color: "#69E3EF",
            borderRadius: [2, 2, 0, 0],
          },
          barWidth: "60%",
        },
      ],
      legend: {
        data: ["Students"],
        left: 0,
        top: 30,
        itemWidth: 12,
        itemHeight: 12,
        textStyle: {
          color: "#06B6D4",
          fontSize: 12,
          fontFamily: "system-ui, -apple-system, sans-serif",
        },
        icon: "rect",
      },
      // label: {
      //   show: true,
      //   position: "top",
      //   color: "#374151",
      //   fontSize: 12,
      // },
      tooltip: {
        trigger: "axis",
        backgroundColor: "#374151",
        borderColor: "#374151",
        textStyle: {
          color: "#FFFFFF",
        },
        formatter: (params: any) => {
          const data = params[0];
          return `${data.name}<br/>${data.seriesName}: ${data.value}`;
        },
      },
    };

    chart.setOption(option);

    const handleResize = () => {
      chart.resize();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      chart.dispose();
    };
  }, []);

  return (
    <div className="w-full mx-auto p-6 border rounded-lg lg:-mt-24 mt-8 bg-white">
      <div ref={chartRef} className="w-full" style={{ minHeight: "400px" }} />
    </div>
  );
};

export default StudentActivityChart;
