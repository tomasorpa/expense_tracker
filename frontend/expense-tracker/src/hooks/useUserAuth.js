import { useContext, useEffect } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { API_PATHS } from "../utils";
import axiosInstance from "../utils/axiosInstance";

export const useUserAuth = () => {
  const { user, cleanUser, updateUser } = useContext(UserContext);

  const navigate = useNavigate();
  useEffect(() => {
    if (user) return;
    let isMounted = true;
    const fetchUserInfo = async () => {
      try {
        const response = await axiosInstance.get(API_PATHS.AUTH.GET_USER_INFO);
     
        if (isMounted && response.data.user) {
          updateUser(response.data.user);
        }
      } catch (error) {
        console.error("failed to fetch user info:", error);

        if (isMounted) {
          cleanUser();
          navigate("/login");
        }
      }
    };

    fetchUserInfo();
    return () => {
      isMounted = false;
    };
  }, [updateUser, cleanUser, navigate]);
};
