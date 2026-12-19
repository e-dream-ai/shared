import type { Socket } from "socket.io-client";
import type { TFunction } from "i18next";
import type { Dream } from "../types/dream.types.js";
import type { Playlist } from "../types/playlist.types.js";
import type { RemoteControlEventData } from "../types/remote-control.types.js";
export declare const emitPlayDream: (socket?: Socket | null, dream?: Dream) => void;
export declare const emitPlayPlaylist: (socket?: Socket | null, playlist?: Pick<Playlist, "uuid" | "name">) => void;
export declare const onNewRemoteControlEvent: (t: TFunction) => (data?: RemoteControlEventData) => Promise<void | undefined>;
