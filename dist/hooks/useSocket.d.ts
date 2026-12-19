export declare const useSocket: () => {
    socket?: import("socket.io-client").Socket | null;
    isConnected: boolean;
    connectedDevicesCount?: number;
    hasWebPlayer?: boolean;
    emit: <Ev extends keyof import("../types/socket.types.js").EmitEvents>(ev: Ev, ...args: Parameters<import("../types/socket.types.js").EmitEvents[Ev]>) => void;
};
export default useSocket;
