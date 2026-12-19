import type React from "react";
import type { Socket } from "socket.io-client";
import type { EmitEvents } from "../types/socket.types.js";
type SocketContextType = {
    socket?: Socket | null;
    isConnected: boolean;
    connectedDevicesCount?: number;
    hasWebPlayer?: boolean;
    emit: <Ev extends keyof EmitEvents>(ev: Ev, ...args: Parameters<EmitEvents[Ev]>) => void;
};
export declare const SocketContext: React.Context<SocketContextType>;
export declare const SocketProvider: React.FC<{
    children?: React.ReactNode;
}>;
export default SocketContext;
