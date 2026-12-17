import AuthContext from "../context/auth.context.js";
import { useContext } from "react";
export const useAuth = () => useContext(AuthContext);
export default useAuth;
