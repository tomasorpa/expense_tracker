import React, { useContext, useState } from "react";
import { HiOutlineX, HiOutlineMenu } from "react-icons/hi";
import { SideMenu } from "./SideMenu";
import { UserContext } from "../../context/UserContext";
export const Navbar = ({ activeMenu }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);
  const { user } = useContext(UserContext);
  return (
    <div className="bg-white border flex gap-5 border-b border-gray-200/50 backdrop-blur-[2px] py-4 px-7 sticky top-0 z-30">
      <button
        className="block lg:hidden text-black"
        onClick={() => {
          setOpenSideMenu(!openSideMenu);
        }}
      >
        {openSideMenu ? (
          <HiOutlineX className="text-2xl" />
        ) : (
          <HiOutlineMenu className="text-2xl" />
        )}
      </button>
      <div className="flex justify-between w-full items-center">
        <h2 className="text-lg font-medium text-black">Expense Tracker</h2>
        <img className="rounded-full w-8 h-8 object-cover" src={user?.profileImageUrl} alt="" />
      </div>
      {openSideMenu && (
        <div className="fixed top-[61px] -ml-4 bg-white">
          <SideMenu activeMenu={activeMenu} />
        </div>
      )}
    </div>
  );
};
