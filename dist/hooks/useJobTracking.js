import { useEffect, useRef } from "react";
import { useQueries, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { dreamKeys } from "../api/dream/dream.keys.js";
import { dreamQuery, getDreamResponse, selectDream, } from "../api/dream/query/useDream.js";
import { userKeys } from "../api/user/user.keys.js";
import { JOB_PROGRESS_EVENT } from "../constants/remote-control.constants.js";
import { isSettledStatus, jobSnapshotFromDream, mapSocketStatus, shouldApplyStatus, } from "../utils/job-progress.util.js";
import { useDreamRooms } from "./useDreamRooms.js";
import useSocket from "./useSocket.js";
export const useJobTracking = ({ pendingUuids, getStatus, onUpdate, reconcile, toastFailures = false, }) => {
    const queryClient = useQueryClient();
    const { socket, isConnected } = useSocket();
    const { intervalMs, disconnectedIntervalMs = intervalMs, ...queryOptions } = reconcile;
    const toastFailure = async (uuid, dream) => {
        const failedDream = dream ??
            (await getDreamResponse(uuid).then(selectDream, () => undefined));
        if (failedDream?.error)
            toast.error(failedDream.error);
    };
    const observe = (uuid, snapshot, dream) => {
        const previousStatus = getStatus(uuid);
        if (previousStatus === undefined)
            return;
        const mappedStatus = mapSocketStatus(snapshot.status, snapshot.stage);
        const status = shouldApplyStatus(previousStatus, mappedStatus)
            ? mappedStatus
            : undefined;
        const hasSettled = isSettledStatus(status) && !isSettledStatus(previousStatus);
        if (hasSettled) {
            if (!dream) {
                void queryClient.invalidateQueries({
                    queryKey: dreamKeys.detail(uuid),
                });
            }
            void queryClient.invalidateQueries({ queryKey: userKeys.all() });
        }
        onUpdate(uuid, {
            status,
            previousStatus,
            progress: snapshot.progress ?? undefined,
            stage: snapshot.stage,
            previewFrame: snapshot.previewFrame,
        });
        if (hasSettled && status === "failed" && toastFailures) {
            void toastFailure(uuid, dream);
        }
    };
    const observeRef = useRef(observe);
    useEffect(() => {
        observeRef.current = observe;
    });
    useEffect(() => {
        if (!socket)
            return;
        const onProgress = (event) => {
            const uuid = event.dreamUuid || event.dream_uuid;
            if (!uuid)
                return;
            observeRef.current(uuid, {
                status: event.status,
                stage: event.stage,
                progress: event.progress,
                previewFrame: event.preview_frame,
            });
        };
        socket.on(JOB_PROGRESS_EVENT, onProgress);
        return () => {
            socket.off(JOB_PROGRESS_EVENT, onProgress);
        };
    }, [socket]);
    useDreamRooms(pendingUuids);
    const polledDreams = useQueries({
        queries: pendingUuids.map((uuid) => ({
            ...dreamQuery(uuid),
            select: selectDream,
            refetchInterval: isConnected ? intervalMs : disconnectedIntervalMs,
            ...queryOptions,
        })),
    });
    const reconciledAt = useRef(new Map());
    useEffect(() => {
        polledDreams.forEach(({ data: dream, dataUpdatedAt }, index) => {
            const uuid = pendingUuids[index];
            if (!uuid || !dream)
                return;
            if (reconciledAt.current.get(uuid) === dataUpdatedAt)
                return;
            reconciledAt.current.set(uuid, dataUpdatedAt);
            observe(uuid, jobSnapshotFromDream(dream), dream);
        });
    });
};
