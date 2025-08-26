import axios from '../api/axios';
import { REFRESH_TOKEN_URL } from '../api/endpoints';
import { AuthContextType } from '../types/types';
import useAuth from './useAuth';
const useRefreshToken = () => {
  const { setAuth } = useAuth() as AuthContextType;
  const refresh = async () => {
    const response = await axios.get(REFRESH_TOKEN_URL);
    setAuth((prev) => {
      console.log(JSON.stringify(prev));
      return { ...prev, accessToken: response.data.accessToken };
    });
    return response.data.accessToken;
  };
  return refresh;
};

export default useRefreshToken;
