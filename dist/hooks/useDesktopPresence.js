import { useContext } from "react";
import DesktopPresenceContext from "../context/desktop-presence.context.js";
export const useDesktopPresence = () => useContext(DesktopPresenceContext);
