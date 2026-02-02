import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { YOUTUBE_SEARCH_API } from "../utils/constants";
import { cacheResults } from "../utils/searchSlice";

function Head() {
  const dispatch = useDispatch();

  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchCache = useSelector((store) => store.search);

  useEffect(() => {
    // make an api call after every key stroke
    // but if the difference between 2 API call is < 200ms
    // decline the API call

    const timer = setTimeout(() => {
      if (searchCache[searchQuery]) {
        setSuggestions(searchCache[searchQuery]);
      } else {
        getSearchSuggestions();
      }
    }, 200);

    return () => {
      clearTimeout(timer);
    };
  }, [searchQuery]);

  const getSearchSuggestions = async () => {
    const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
    const json = await data.json();
    setSuggestions(json[1]);
    //update cache
    dispatch(
      cacheResults({
        [searchQuery]: json[1],
      }),
    );
  };

  const toogleMenuHandler = () => {
    dispatch(toggleMenu());
  };

  return (
    // Changed grid-flow-col to grid-cols-12
    <div className="grid grid-cols-12 p-5 m-2 shadow-lg items-center">
      {/* Left Section: Logo and Menu */}
      <div className="flex col-span-2 items-center">
        <a href="/">
          <img
            onClick={() => toogleMenuHandler()}
            className="h-8 cursor-pointer"
            alt="menu"
            src="https://icons.veryicon.com/png/o/miscellaneous/linear-icon-45/hamburger-menu-4.png"
          />
        </a>
        <img
          className="h-6 mx-4"
          alt="youtube-logo"
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Logo_of_YouTube_%282015-2017%29.svg/1280px-Logo_of_YouTube_%282015-2017%29.svg.png"
        />
      </div>

      {/* Middle Section: Search Bar (Spanning 8 columns) */}
      <div className="col-span-8 flex flex-col items-center relative">
        <div className="flex w-full justify-center">
          <input
            className="w-1/2 border border-gray-400 p-2 rounded-l-full px-4 outline-none focus:border-blue-500"
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setShowSuggestions(false)}
          />
          <button className="border border-gray-400 py-2 px-5 rounded-r-full bg-gray-100 hover:bg-gray-200">
            🔍
          </button>
        </div>
        {/* Suggestions UI - Updated CSS */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-12 bg-white py-2 px-2 w-[29rem] shadow-2xl rounded-2xl border border-gray-100 z-10">
            <ul>
              {suggestions.map((suggestion) => (
                <li
                  key={suggestion}
                  className="py-2 px-3 shadow-sm hover:bg-gray-100 cursor-default flex items-center gap-2"
                >
                  <span className="text-gray-400">🔍</span> {suggestion}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Right Section: User Icon (Spanning 2 columns) */}
      <div className="col-span-2 flex justify-end">
        <img
          className="h-8"
          alt="user"
          src="https://static.thenounproject.com/png/1743561-200.png"
        />
      </div>
    </div>
  );
}

export default Head;
