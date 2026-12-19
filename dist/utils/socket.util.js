import { toast } from "react-toastify";
import { NEW_REMOTE_CONTROL_EVENT, REMOTE_CONTROLS, REMOTE_CONTROLS_TRANSLATIONS, } from "../constants/remote-control.constants.js";
import { getRemoteControlEvent } from "./remote-control.util.js";
export const emitPlayDream = (socket, dream) => {
    socket?.emit(NEW_REMOTE_CONTROL_EVENT, {
        event: REMOTE_CONTROLS.PLAY_DREAM.event,
        uuid: dream?.uuid,
        name: dream?.name,
    });
};
export const emitPlayPlaylist = (socket, playlist) => {
    socket?.emit(NEW_REMOTE_CONTROL_EVENT, {
        event: REMOTE_CONTROLS.PLAY_PLAYLIST.event,
        uuid: playlist?.uuid,
        name: playlist?.name,
    });
};
export const onNewRemoteControlEvent = (t) => async (data) => {
    const event = getRemoteControlEvent(data?.event);
    if (!event) {
        return;
    }
    /**
     * PLAY_DREAM event doesn't need to be notificated on frontend
     * */
    if (event.event === REMOTE_CONTROLS.PLAY_DREAM.event) {
        return;
    }
    if (event.event === REMOTE_CONTROLS.LIKE_DREAM.event ||
        event.event === REMOTE_CONTROLS.LIKE_CURRENT_DREAM.event ||
        event.event === REMOTE_CONTROLS.DISLIKE_DREAM.event ||
        event.event === REMOTE_CONTROLS.DISLIKE_CURRENT_DREAM.event) {
        toast.info(t(REMOTE_CONTROLS_TRANSLATIONS[event?.event], {
            name: data?.name ?? data?.uuid,
        }));
        return;
    }
};
