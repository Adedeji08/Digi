import React from "react";
import { ArrowUp, TotalIcon } from "../../../../assets/icons";

interface MetricsData {
  totalStudents: number;
  totalStudentsGrowth: string;
  completionRate: number;
  completionRateGrowth: string;
  engagementScore: number;
  engagementScoreGrowth: string;
  averageRating: number;
}

interface CourseMetricsProps {
  metrics: MetricsData;
  isLoading: boolean;
}

const CourseMetrics: React.FC<CourseMetricsProps> = ({ metrics, isLoading }) => {
  return (
    <div className="lg:grid lg:grid-cols-4 gap-6 mb-8">
      <div className={`bg-white rounded-xl p-6 shadow-sm border transition-opacity ${isLoading ? 'opacity-50' : ''}`}>
        <div className="flex justify-between items-center gap-3 mb-2">
          <span className="text-sm text-gray-600">Total students</span>
          <TotalIcon />
        </div>
        <div className="text-2xl flex gap-3 font-bold text-gray-900 mb-1">
          {isLoading ? (
            <div className="animate-pulse bg-gray-200 h-8 w-12 rounded"></div>
          ) : (
            metrics.totalStudents
          )}
          <span className="text-[#719581] mt-2 text-xs flex">
            <ArrowUp /> {isLoading ? '...' : metrics.totalStudentsGrowth}
          </span>
        </div>
        <div className="text-sm text-gray-500">Total enrolled students</div>
      </div>

      <div className={`bg-white rounded-xl mt-3 lg:mt-0 p-6 shadow-sm border transition-opacity ${isLoading ? 'opacity-50' : ''}`}>
        <div className="flex justify-between items-center gap-3 mb-2">
          <span className="text-sm text-gray-600">Completion rate</span>
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="32" height="32" rx="16" fill="#DCFCE7" />
            <path
              d="M13.9375 20.9997L22.7708 12.1663L21.5833 10.9997L13.9167 18.6455L10.3958 15.1038L9.20833 16.2913L13.9375 20.9997ZM12.75 22.1663L8.04167 17.458C7.875 17.2913 7.75347 17.1073 7.67708 16.9059C7.60069 16.7045 7.5625 16.4997 7.5625 16.2913C7.5625 16.083 7.60069 15.8747 7.67708 15.6663C7.75347 15.458 7.875 15.2705 8.04167 15.1038L9.20833 13.9372C9.375 13.7705 9.55903 13.6455 9.76042 13.5622C9.96181 13.4788 10.1736 13.4372 10.3958 13.4372C10.6181 13.4372 10.8299 13.4788 11.0312 13.5622C11.2326 13.6455 11.4167 13.7705 11.5833 13.9372L13.9375 16.2913L20.3958 9.81217C20.5486 9.64551 20.7292 9.52398 20.9375 9.44759C21.1458 9.3712 21.3542 9.33301 21.5625 9.33301C21.7708 9.33301 21.9792 9.3712 22.1875 9.44759C22.3958 9.52398 22.5833 9.63856 22.75 9.79134L23.9375 10.958C24.1042 11.1247 24.2292 11.3087 24.3125 11.5101C24.3958 11.7115 24.4375 11.9233 24.4375 12.1455C24.4375 12.3677 24.3993 12.5795 24.3229 12.7809C24.2465 12.9823 24.125 13.1663 23.9583 13.333L15.125 22.1663C14.9583 22.333 14.7708 22.458 14.5625 22.5413C14.3542 22.6247 14.1458 22.6663 13.9375 22.6663C13.7292 22.6663 13.5208 22.6247 13.3125 22.5413C13.1042 22.458 12.9167 22.333 12.75 22.1663Z"
              fill="#00C951"
            />
          </svg>
        </div>
        <div className="text-2xl flex gap-3 font-bold text-gray-900 mb-1">
          {isLoading ? (
            <div className="animate-pulse bg-gray-200 h-8 w-16 rounded"></div>
          ) : (
            `${metrics.completionRate}%`
          )}
          <span className="text-[#719581] mt-2 text-xs flex">
            <ArrowUp /> {isLoading ? '...' : metrics.completionRateGrowth}
          </span>
        </div>
        <div className="text-sm text-gray-500">
          Students who completed the course
        </div>
      </div>

      <div className={`bg-white mt-3 lg:mt-0 rounded-xl p-6 shadow-sm border transition-opacity ${isLoading ? 'opacity-50' : ''}`}>
        <div className="flex justify-between items-center gap-3 mb-2">
          <span className="text-sm text-gray-600">Engagement score</span>
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="32" height="32" rx="16" fill="#F3E8FF" />
            <path
              d="M22.2916 23.917L19.5416 21.1878L18.9166 23.0837C18.8472 23.2781 18.7152 23.3719 18.5208 23.3649C18.3263 23.358 18.1944 23.2573 18.125 23.0628L16.2291 16.7503C16.1736 16.5975 16.2083 16.4587 16.3333 16.3337C16.4583 16.2087 16.5972 16.1739 16.75 16.2295L23.0625 18.1253C23.2569 18.1948 23.3576 18.3267 23.3645 18.5212C23.3715 18.7156 23.2777 18.8475 23.0833 18.917L21.1875 19.542L23.9375 22.292C24.1736 22.5281 24.2916 22.7989 24.2916 23.1045C24.2916 23.41 24.1736 23.6809 23.9375 23.917C23.7013 24.1531 23.427 24.2712 23.1145 24.2712C22.802 24.2712 22.5277 24.1531 22.2916 23.917ZM16 9.33366C14.1388 9.33366 12.5625 9.97949 11.2708 11.2712C9.97913 12.5628 9.33329 14.1392 9.33329 16.0003C9.33329 17.7503 9.90968 19.2503 11.0625 20.5003C12.2152 21.7503 13.6597 22.4587 15.3958 22.6253C15.6319 22.6531 15.8368 22.7573 16.0104 22.9378C16.184 23.1184 16.2638 23.3267 16.25 23.5628C16.2361 23.7989 16.1493 23.9934 15.9895 24.1462C15.8298 24.2989 15.6319 24.3684 15.3958 24.3545C14.3125 24.285 13.302 24.0142 12.3645 23.542C11.427 23.0698 10.6076 22.4552 9.90621 21.6982C9.20482 20.9413 8.65621 20.0732 8.26038 19.0941C7.86454 18.1149 7.66663 17.0837 7.66663 16.0003C7.66663 14.8475 7.88538 13.7642 8.32288 12.7503C8.76038 11.7364 9.35413 10.8545 10.1041 10.1045C10.8541 9.35449 11.7361 8.76074 12.75 8.32324C13.7638 7.88574 14.8472 7.66699 16 7.66699C18.1805 7.66699 20.0798 8.41005 21.6979 9.89616C23.3159 11.3823 24.2013 13.2156 24.3541 15.3962C24.3819 15.6184 24.3159 15.8094 24.1562 15.9691C23.9965 16.1288 23.7986 16.2156 23.5625 16.2295C23.3263 16.2434 23.1145 16.167 22.927 16.0003C22.7395 15.8337 22.6319 15.6323 22.6041 15.3962C22.3958 13.7295 21.6701 12.3024 20.427 11.1149C19.184 9.92741 17.7083 9.33366 16 9.33366Z"
              fill="#8E51FF"
            />
          </svg>
        </div>
        <div className="text-2xl flex gap-3 font-bold text-gray-900 mb-1">
          {isLoading ? (
            <div className="animate-pulse bg-gray-200 h-8 w-12 rounded"></div>
          ) : (
            metrics.engagementScore
          )}
          <span className="text-[#719581] mt-2 text-xs flex">
            <ArrowUp /> {isLoading ? '...' : metrics.engagementScoreGrowth}
          </span>
        </div>
        <div className="text-sm text-gray-500">
          Average engagement (out of 10)
        </div>
      </div>

      <div className={`bg-white mt-3 lg:mt-0 rounded-xl p-6 shadow-sm border transition-opacity ${isLoading ? 'opacity-50' : ''}`}>
        <div className="flex justify-between items-center gap-3 mb-2">
          <span className="text-sm text-gray-600">Average rating</span>
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="32" height="32" rx="16" fill="#FEF4C6" />
            <path
              d="M13.375 20.0212L16 18.4378L18.625 20.042L17.9375 17.042L20.25 15.042L17.2083 14.7712L16 11.9378L14.7916 14.7503L11.75 15.0212L14.0625 17.042L13.375 20.0212ZM16 20.3962L12.5416 22.4795C12.3889 22.5767 12.2291 22.6184 12.0625 22.6045C11.8958 22.5906 11.75 22.535 11.625 22.4378C11.5 22.3406 11.4027 22.2191 11.3333 22.0732C11.2639 21.9274 11.25 21.7642 11.2916 21.5837L12.2083 17.6462L9.14581 15.0003C9.00692 14.8753 8.92011 14.733 8.88539 14.5732C8.85067 14.4135 8.86108 14.2573 8.91664 14.1045C8.97219 13.9517 9.05553 13.8267 9.16664 13.7295C9.27775 13.6323 9.43053 13.5698 9.62497 13.542L13.6666 13.1878L15.2291 9.47949C15.2986 9.31283 15.4062 9.18783 15.5521 9.10449C15.6979 9.02116 15.8472 8.97949 16 8.97949C16.1527 8.97949 16.3021 9.02116 16.4479 9.10449C16.5937 9.18783 16.7014 9.31283 16.7708 9.47949L18.3333 13.1878L22.375 13.542C22.5694 13.5698 22.7222 13.6323 22.8333 13.7295C22.9444 13.8267 23.0277 13.9517 23.0833 14.1045C23.1389 14.2573 23.1493 14.4135 23.1146 14.5732C23.0798 14.733 22.993 14.8753 22.8541 15.0003L19.7916 17.6462L20.7083 21.5837C20.75 21.7642 20.7361 21.9274 20.6666 22.0732C20.5972 22.2191 20.5 22.3406 20.375 22.4378C20.25 22.535 20.1041 22.5906 19.9375 22.6045C19.7708 22.6184 19.6111 22.5767 19.4583 22.4795L16 20.3962Z"
              fill="#EFB100"
            />
          </svg>
        </div>
        <div className="text-2xl font-bold text-gray-900 mb-1">
          {isLoading ? (
            <div className="animate-pulse bg-gray-200 h-8 w-12 rounded"></div>
          ) : (
            metrics.averageRating
          )}
        </div>
        <div className="text-sm text-gray-500">From 27 reviews</div>
      </div>
    </div>
  );
};

export default CourseMetrics;