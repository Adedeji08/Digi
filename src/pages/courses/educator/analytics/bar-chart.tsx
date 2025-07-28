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

interface StudentActivityData {
  chartData: ChartData;
  isLoading: boolean;
}

const StudentActivityChart: React.FC<StudentActivityData> = ({
  chartData,
  isLoading,
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (isLoading || !chartRef.current) return;

    // Initialize chart if not already initialized
    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    // Bar chart options
    const option = {
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        }
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: chartData.enrollmentLabels,
        axisTick: {
          show: false,
        },
        axisLine: {
          show: false,
        },
        axisLabel: {
          color: '#666',
          fontSize: 12,
        },
      },
      yAxis: {
        type: 'value',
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
          color: '#666',
          fontSize: 12,
        },
        splitLine: {
          show: false,
        },
      },
      series: [
        {
          name: 'Enrollment',
          type: 'bar',
          barWidth: '60%',
          data: chartData.enrollmentData,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#83bff6' },
              { offset: 0.5, color: '#188df0' },
              { offset: 1, color: '#0078ff' }
            ])
          },
          emphasis: {
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#2378f7' },
                { offset: 0.7, color: '#2378f7' },
                { offset: 1, color: '#83bff6' }
              ])
            }
          },
        }
      ]
    };

    chartInstance.current.setOption(option);

    const handleResize = () => {
      chartInstance.current?.resize();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chartInstance.current?.dispose();
      chartInstance.current = null;
    };
  }, [chartData, isLoading]);

  if (isLoading) {
    return (
      <div className="w-full mx-auto p-6 border rounded-lg lg:-mt-24 mt-8 bg-white flex items-center justify-center" style={{ minHeight: "400px" }}>
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="w-full mx-auto p-6 border rounded-lg lg:-mt-24 mt-8 bg-white">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Student Activity</h2>
      <div ref={chartRef} className="w-full" style={{ height: "400px" }} />
    </div>
  );
};

export default StudentActivityChart;