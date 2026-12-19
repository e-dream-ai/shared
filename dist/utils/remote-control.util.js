import { REMOTE_CONTROLS } from "../constants/remote-control.constants.js";
export const getRemoteControlEvent = (event) => Object.values(REMOTE_CONTROLS).find((remoteControl) => remoteControl.event === event);
