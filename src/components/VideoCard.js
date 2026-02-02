import React from "react";

function VideoCard({ info }) {
  const { snippet, statistics } = info;
  const { channelTitle, title, thumbnails } = snippet;

  return (
    <div className="w-full p-2 cursor-pointer hover:shadow-xl transition-all duration-200 rounded-lg">
      {/* Thumbnail with rounded corners */}
      <img
        className="rounded-lg w-full hover:rounded-none transition-all duration-200"
        alt="thumbnail"
        src={thumbnails.medium.url}
      />

      <div className="flex flex-col py-2">
        {/* Title: Limited to 2 lines maximum */}
        <h3 className="font-semibold text-base line-clamp-2 leading-tight h-10">
          {title}
        </h3>

        {/* Channel & Stats: Lighter text color */}
        <p className="text-gray-600 text-sm mt-2 flex items-center">
          {channelTitle}
        </p>
        <p className="text-gray-500 text-xs">
          {Intl.NumberFormat("en-US", { notation: "compact" }).format(
            statistics.viewCount,
          )}{" "}
          views
        </p>
      </div>
    </div>
  );
}

export default VideoCard;
