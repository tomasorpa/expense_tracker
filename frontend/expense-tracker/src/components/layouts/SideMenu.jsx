import React, { useContext } from "react";
import { SIDE_MENU_DATA } from "../../utils/data";
import { UserContext } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";

export const SideMenu = ({ activeMenu }) => {
  const { user, cleanUser } = useContext(UserContext);
  const navigate = useNavigate();
  const handleOnLogout = () => {
    localStorage.clear();
    cleanUser();
    navigate("/login");
  };
  const handleOnClick = (path) => {
    if (path === "logout") {
      handleOnLogout();
      return;
    }
    navigate(path);
  };
  return (
    <div className="w-64 h-[calc(100vh-66px)] bg-white border-r border-r-gray-200/50 p-5 sticky top-[66px] z-20">
      <div className="flex flex-col items-center gap-3 mt-3 mb-7">
        {user?.profileImageUrl ? (
          <img
            src={user?.profileImageUrl || ""}
            alt="user photo"
            className="w-20 h-20 box-content bg-slate-400 rounded-full object-cover"
          />
        ) : (
          <></>
        )}
        <h5 className="text-gray-950 font-medium leading-6">
          {user?.fullName || ""}
        </h5>
      </div>
      {SIDE_MENU_DATA.map((item) => (
        <button
          key={item.id}
          onClick={() => handleOnClick(item.path)}
          className={`w-full items-center cursor-pointer hover:bg-blue-200 hover:text-white flex gap-4 text-[15px] ${
            activeMenu == item.label && "text-white bg-primary hover:bg-primary cursor-none"
          } py-3 px-6 rounded-lg mb-3`}
        >
          <item.icon /> {item.label}
        </button>
      ))}
    </div>
  );
};
