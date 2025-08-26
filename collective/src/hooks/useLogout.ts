import axios from '../api/axios';
import { AuthContextType } from '../types/types';
import useAuth from './useAuth';
import { LOGOUT_URL } from '../api/endpoints';
const useLogout = () => {
  const { setAuth } = useAuth() as AuthContextType;
  const logout = async () => {
    setAuth({});
    try {
      const response = await axios.post(LOGOUT_URL, {
        withCredentials: true,
      });
    } catch (error) {
      console.log(error);
    }
  };
  return logout;
};
export default useLogout;
