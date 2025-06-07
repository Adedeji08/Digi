import React, { useRef, useState } from "react";

export const CourseMedia: React.FC = () => {
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  const [imageName, setImageName] = useState<string | null>(null);
  const [videoName, setVideoName] = useState<string | null>(null);

  const handleImageClick = () => {
    imageInputRef.current?.click();
  };

  const handleVideoClick = () => {
    videoInputRef.current?.click();
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageName(file.name);
    }
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoName(file.name);
    }
  };

  return (
    <div className="space-y-6">
      {/* Course Thumbnail */}
      <div className="border border-gray-300 rounded-lg">
        <h3 className="text-sm font-medium text-gray-700 mb-3 p-4">
          Course thumbnail
        </h3>
        <div
          className="border-[1px] border-dashed flex flex-col justify-center items-center p-6 text-center cursor-pointer"
          onClick={handleImageClick}
        >
          <input
            type="file"
            accept="image/*"
            className="hidden"
            ref={imageInputRef}
            onChange={handleImageChange}
          />
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.5 31.5C6.675 31.5 5.96875 31.2063 5.38125 30.6188C4.79375 30.0313 4.5 29.325 4.5 28.5V7.5C4.5 6.675 4.79375 5.96875 5.38125 5.38125C5.96875 4.79375 6.675 4.5 7.5 4.5H28.5C29.325 4.5 30.0313 4.79375 30.6188 5.38125C31.2063 5.96875 31.5 6.675 31.5 7.5V28.5C31.5 29.325 31.2063 30.0313 30.6188 30.6188C30.0313 31.2063 29.325 31.5 28.5 31.5H7.5ZM7.5 28.5H28.5V7.5H7.5V28.5ZM10.5 25.5H25.5C25.8 25.5 26.025 25.3625 26.175 25.0875C26.325 24.8125 26.3 24.55 26.1 24.3L21.975 18.7875C21.825 18.5875 21.625 18.4875 21.375 18.4875C21.125 18.4875 20.925 18.5875 20.775 18.7875L16.875 24L14.1 20.2875C13.95 20.0875 13.75 19.9875 13.5 19.9875C13.25 19.9875 13.05 20.0875 12.9 20.2875L9.9 24.3C9.7 24.55 9.675 24.8125 9.825 25.0875C9.975 25.3625 10.2 25.5 10.5 25.5Z"
              fill="#525252"
            />
          </svg>

          <p className="text-sm text-[#0052FF] hover:text-blue-700">
            Click to upload image
          </p>
          <p className="text-xs text-gray-500 mt-1">and drop it here</p>
          <p className="text-xs text-gray-500 mt-1">
            Recommended size: 1280x720px (16:9 ratio)
          </p>
          {imageName && (
            <p className="text-xs text-green-600 mt-2">Uploaded: {imageName}</p>
          )}
        </div>
      </div>

      {/* Course Trailer */}
      <div className="border border-gray-300 rounded-lg">
        <h3 className="text-sm font-medium text-gray-700 mb-3 p-4">
          Course trailer
        </h3>
        <div
          className="border-[1px] border-dashed flex flex-col justify-center items-center p-6 text-center cursor-pointer"
          onClick={handleVideoClick}
        >
          <input
            type="file"
            accept="video/*"
            className="hidden"
            ref={videoInputRef}
            onChange={handleVideoChange}
          />
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 30C5.175 30 4.46875 29.7063 3.88125 29.1188C3.29375 28.5312 3 27.825 3 27V9C3 8.175 3.29375 7.46875 3.88125 6.88125C4.46875 6.29375 5.175 6 6 6H24C24.825 6 25.5312 6.29375 26.1188 6.88125C26.7063 7.46875 27 8.175 27 9V15.75L31.725 11.025C31.975 10.775 32.25 10.7125 32.55 10.8375C32.85 10.9625 33 11.2 33 11.55V24.45C33 24.8 32.85 25.0375 32.55 25.1625C32.25 25.2875 31.975 25.225 31.725 24.975L27 20.25V27C27 27.825 26.7063 28.5312 26.1188 29.1188C25.5312 29.7063 24.825 30 24 30H6ZM6 27H24V9H6V27Z"
              fill="#525252"
            />
          </svg>

          <p className="text-sm text-[#0052FF] hover:text-blue-700">
            Upload a short video
          </p>
          <p className="text-xs text-gray-500 mt-1">to promote your course</p>
          <p className="text-xs text-gray-400 mt-1">
            Max file size: 500MB. Recommended length: 1-3 minutes
          </p>
          {videoName && (
            <p className="text-xs text-green-600 mt-2">Uploaded: {videoName}</p>
          )}
        </div>
      </div>
    </div>
  );
};
