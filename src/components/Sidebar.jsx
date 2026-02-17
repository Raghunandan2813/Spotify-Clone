import React from "react";
import {assets} from '../assets/assets'
const Sidebar = () => {
  return (
    <div className="w-[25%] h-full p-2 flex-col gap-2 text-white hidden lg:flex">
      <div className="bg-[#121212] h-[15%] rounded flex flex-col justify-around">
        <div className="flex items-center gap-3 pl-8 cursor-pointer">
          <img className="w-6" src={assets.home_icon} alt=""/>
          <p className="font-bold">Home</p>
        </div>
        <div className="flex items-center gap-3 pl-8 cursor-pointer">
          <img className="w-6" src={assets.search_icon} alt=""/>
          <p className="font-bold">Search</p>
        </div>
      </div>
      <div className="bg-[#121212] h-[85%] rounded flex flex-col">
        <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img className="w-5" src={assets.stack_icon} alt="" />
              <p className="font-semibold">Your Library</p>
            </div>
            <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition">
              <img className="w-5" src={assets.arrow_icon} alt="" />
              <img className="w-5" src={assets.plus_icon} alt="" />
            </div>
        </div>
        
        <div className="p-4 flex flex-col gap-3 flex-1 overflow-y-auto">
          <div className="bg-[#282828] rounded p-4 cursor-pointer hover:bg-[#333333] transition">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Create Playlist</p>
              <span className="text-lg">+</span>
            </div>
          </div>
          
          <div className="bg-[#282828] rounded p-4 cursor-pointer hover:bg-[#333333] transition">
            <div className="flex items-center gap-3">
              <img className="w-10 rounded" src={assets.liked_song_icon} alt="" />
              <div>
                <p className="text-sm leading-4">Liked Songs</p>
                <p className="text-xs text-gray-400 leading-3">Playlist • 42 songs</p>
              </div>
            </div>
          </div>
          
          <div className="bg-[#282828] rounded p-4 cursor-pointer hover:bg-[#333333] transition">
            <p className="text-sm font-semibold truncate">Your Daily Mix 1</p>
            <p className="text-xs text-gray-400 leading-3">Playlist • 50 songs</p>
          </div>
          
          <div className="bg-[#282828] rounded p-4 cursor-pointer hover:bg-[#333333] transition">
            <p className="text-sm font-semibold truncate">Recently Played</p>
            <p className="text-xs text-gray-400 leading-3">Playlist • 25 songs</p>
          </div>
        </div>
      </div>
    </div >
  );
};

export default Sidebar;
 