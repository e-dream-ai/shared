import { useEffect, useMemo, useRef } from "react";
import useSocket from "./useSocket.js";
import { JOIN_DREAM_ROOM_EVENT, LEAVE_DREAM_ROOM_EVENT, } from "../constants/remote-control.constants.js";
function createRoomSubscriptions(socket) {
    const counts = new Map();
    const join = (uuid) => socket.emit(JOIN_DREAM_ROOM_EVENT, uuid);
    const leave = (uuid) => socket.emit(LEAVE_DREAM_ROOM_EVENT, uuid);
    const rejoin = () => counts.forEach((_, uuid) => join(uuid));
    socket.on("connect", rejoin);
    return {
        add(uuid) {
            const count = counts.get(uuid) ?? 0;
            counts.set(uuid, count + 1);
            if (count === 0 && socket.connected)
                join(uuid);
        },
        remove(uuid) {
            const count = (counts.get(uuid) ?? 1) - 1;
            if (count > 0) {
                counts.set(uuid, count);
                return;
            }
            counts.delete(uuid);
            if (socket.connected)
                leave(uuid);
        },
        get isEmpty() {
            return counts.size === 0;
        },
        dispose() {
            socket.off("connect", rejoin);
        },
    };
}
const subscriptions = new WeakMap();
function getRoomSubscriptions(socket) {
    const existing = subscriptions.get(socket);
    if (existing)
        return existing;
    const created = createRoomSubscriptions(socket);
    subscriptions.set(socket, created);
    return created;
}
function releaseRooms(socket, rooms) {
    if (!rooms.isEmpty)
        return;
    rooms.dispose();
    subscriptions.delete(socket);
}
export function useDreamRooms(uuids) {
    const { socket } = useSocket();
    const roomsKey = [...new Set(uuids)].sort().join(",");
    const roomIds = useMemo(() => (roomsKey ? roomsKey.split(",") : []), [roomsKey]);
    const joinedRef = useRef([]);
    useEffect(() => {
        if (!socket)
            return;
        const rooms = getRoomSubscriptions(socket);
        const previous = joinedRef.current;
        const nextSet = new Set(roomIds);
        const previousSet = new Set(previous);
        for (const uuid of roomIds) {
            if (!previousSet.has(uuid))
                rooms.add(uuid);
        }
        for (const uuid of previous) {
            if (!nextSet.has(uuid))
                rooms.remove(uuid);
        }
        joinedRef.current = roomIds;
        releaseRooms(socket, rooms);
    }, [socket, roomIds]);
    useEffect(() => {
        if (!socket)
            return;
        return () => {
            const rooms = subscriptions.get(socket);
            if (!rooms)
                return;
            joinedRef.current.forEach((uuid) => rooms.remove(uuid));
            joinedRef.current = [];
            releaseRooms(socket, rooms);
        };
    }, [socket]);
}
