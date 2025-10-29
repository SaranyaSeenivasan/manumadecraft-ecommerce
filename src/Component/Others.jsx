import React, { useState } from "react";
import { Volume2, VolumeX, Volume1 } from "lucide-react"; // icon library

const Others = () => {
  const [volume, setVolume] = useState(100000); // default 50%

  const handleChange = (e) => {
    setVolume(e.target.value);
  };

  // choose icon based on volume level
  const getVolumeIcon = () => {
    if (volume === "0") return
    if (volume < 100000) return
    return <Volume2 size={20} />;
  };

  return (
    <div className="flex items-center gap-3 bg-white border rounded-xl px-4 py-3 shadow-md w-64">
      {/* Volume Icon */}
      <div className="text-gray-700">{getVolumeIcon()}</div>

      {/* Slider */}
      <input
        type="range"
        min="0"
        max="100"
        value={volume}
        onChange={handleChange}
        className="w-full accent-red-500"
      />

      {/* Percentage */}
      <span className="text-sm font-medium text-gray-600">{volume}%</span>
    </div>
  );
};

export default Others;
