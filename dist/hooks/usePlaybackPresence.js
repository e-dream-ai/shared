import { useDesktopPresence } from "./useDesktopPresence.js";
import useSocket from "./useSocket.js";
export const usePlaybackPresence = () => {
    const { connectedDevicesCount, hasWebPlayer } = useSocket();
    const isDesktopActive = useDesktopPresence();
    return {
        isDesktopActive,
        hasRemoteClient: isDesktopActive ||
            ((connectedDevicesCount ?? 0) > 1 && Boolean(hasWebPlayer)),
    };
};
