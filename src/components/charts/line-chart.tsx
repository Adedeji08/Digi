import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

const StudentDashboard: React.FC = () => {
  const enrollmentChartRef = useRef<HTMLDivElement>(null);
  const completionChartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Student Enrollment Chart
    if (enrollmentChartRef.current) {
      const enrollmentChart = echarts.init(enrollmentChartRef.current);
      
      const enrollmentOption = {
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          data: ['Jan 1', 'Jan 6', 'Jan 15', 'Jan 22', 'Jan 29', 'Feb 5', 'Feb 12'],
          axisTick: {
            show: false
          },
          axisLine: {
            show: false
          },
          axisLabel: {
            color: '#666',
            fontSize: 12
          }
        },
        yAxis: {
          type: 'value',
          min: 0,
          max: 75,
          interval: 15,
          axisTick: {
            show: false
          },
          axisLine: {
            show: false
          },
          axisLabel: {
            color: '#666',
            fontSize: 12
          },
          splitLine: {
            show: false
          }
        },
        series: [{
          data: [22, 26, 32, 42, 37, 55, 58, 71],
          type: 'line',
          smooth: true,
          lineStyle: {
            color: '#7CB342',
            width: 3
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(124, 179, 66, 0.3)'
              },
              {
                offset: 1,
                color: 'rgba(124, 179, 66, 0.1)'
              }
            ])
          },
          symbol: 'none'
        }]
      };

      enrollmentChart.setOption(enrollmentOption);

      // Resize handler
      const handleResize = () => {
        enrollmentChart.resize();
      };
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        enrollmentChart.dispose();
      };
    }
  }, []);

  useEffect(() => {
    // Completion Rate Chart
    if (completionChartRef.current) {
      const completionChart = echarts.init(completionChartRef.current);
      
      const completionOption = {
        series: [{
          type: 'pie',
          radius: ['50%', '80%'],
          center: ['50%', '50%'],
          data: [
            { 
              value: 68, 
              name: 'Completed',
              itemStyle: { 
                color: '#5AA0F1'
              }
            },
            { 
              value: 24, 
              name: 'In progress',
              itemStyle: { 
                color: '#69E3EF'
              }
            },
            { 
              value: 8, 
              name: 'Not started',
              itemStyle: { 
                color: '#3DE18C'
              }
            }
          ],
          label: {
            show: false
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
          }
        }]
      };

      completionChart.setOption(completionOption);

      // Resize handler
      const handleResize = () => {
        completionChart.resize();
      };
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        completionChart.dispose();
      };
    }
  }, []);

  return (
    <div className=" bg-gray-50 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 ">
        {/* Student Enrollment Chart */}
        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Student enrollment</h2>
          <div 
            ref={enrollmentChartRef} 
            className="w-full h-80"
          />
        </div>

        {/* Completion Rate Chart */}
        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Completion rate</h2>
          <div className="flex items-center">
            <div 
              ref={completionChartRef} 
              className="w-64 h-64"
            />
            <div className="ml-4 space-y-4">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-blue-500 rounded mr-3"></div>
                <span className="text-gray-700 text-[12px]">Completed: <span className="font-semibold">68%</span></span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-teal-400 rounded mr-3"></div>
                <span className="text-gray-700 text-[12px]">In progress: <span className="font-semibold">24%</span></span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-green-400 rounded mr-3"></div>
                <span className="text-gray-700 text-[12px]">Not started: <span className="font-semibold">8%</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;