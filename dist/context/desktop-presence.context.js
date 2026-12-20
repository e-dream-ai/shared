import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useEffect, useState } from "react";
import { GOOD_BYE_EVENT, NEW_REMOTE_CONTROL_EVENT, PING_EVENT, REMOTE_CONTROLS, STATE_SYNC_EVENT, } from "../constants/remote-control.constants.js";
import useAuth from "../hooks/useAuth.js";
import useSocketEventListener from "../hooks/useSocketEventListener.js";
const DesktopPresenceContext = createContext(false);
/**
 * Create provider component
 * @param inactivityTimeout ms timeout
 */
export const DesktopPresenceProvider = ({ children, inactivityTimeout = 60 * 1000, }) => {
    const { user } = useAuth();
    const initialLastPingTime = user?.last_client_ping_at
        ? new Date(user.last_client_ping_at).getTime()
        : undefined;
    const [lastEventTime, setLastEventTime] = useState(() => initialLastPingTime);
    const [isActive, setIsActive] = useState(() => {
        if (!initialLastPingTime) {
            return false;
        }
        return Date.now() - initialLastPingTime < inactivityTimeout;
    });
    const markActive = async () => {
        setIsActive(true);
        setLastEventTime(Date.now());
    };
    /**
     * Handle goodbye event, set to inactive status when it arrives
     */
    const handleGoodbyeEvent = async () => {
        setIsActive(false);
        setLastEventTime(undefined);
    };
    useSocketEventListener(PING_EVENT, markActive);
    useSocketEventListener(GOOD_BYE_EVENT, handleGoodbyeEvent);
    useSocketEventListener(STATE_SYNC_EVENT, async (data) => {
        if (data)
            await markActive();
    });
    useSocketEventListener(NEW_REMOTE_CONTROL_EVENT, async (data) => {
        if (data?.isWebClientEvent !== true &&
            data?.event === REMOTE_CONTROLS.STATUS.event) {
            await markActive();
        }
    });
    /**
     * Setup timer from socket
     */
    useEffect(() => {
        /**
         * If there's no last event time, return early
         */
        if (!lastEventTime) {
            return;
        }
        /**
         * Set up an inactivity timer using `setTimeout`.
         * The timer will trigger after the specified `inactivityTimeout`
         * Set isActive state after inn
         */
        const inactivityTimer = setTimeout(() => {
            const now = Date.now();
            /**
             * Check if the current time minus the last event time is greater than or equal to the inactivity timeout
             * If true client is not connected
             */
            if (now - lastEventTime >= inactivityTimeout) {
                setIsActive(false);
            }
        }, inactivityTimeout);
        // Clean up the timer
        return () => clearTimeout(inactivityTimer);
    }, [lastEventTime, inactivityTimeout]);
    /**
     * Setup timer from server
     */
    useEffect(() => {
        const now = Date.now();
        /**
         * Take last ping time from user api data
         */
        const lastPingTime = user?.last_client_ping_at
            ? new Date(user.last_client_ping_at).getTime()
            : null;
        if (!lastPingTime) {
            return;
        }
        setLastEventTime(lastPingTime);
        const timeSinceLastPing = now - lastPingTime;
        const isCurrentlyActive = timeSinceLastPing < inactivityTimeout;
        setIsActive(isCurrentlyActive);
        let inactivityTimer;
        if (isCurrentlyActive) {
            const remainingActiveTime = inactivityTimeout - timeSinceLastPing;
            inactivityTimer = setTimeout(() => setIsActive(false), remainingActiveTime);
        }
        // Clean up the timer
        return () => {
            if (inactivityTimer) {
                clearTimeout(inactivityTimer);
            }
        };
    }, [user, inactivityTimeout]);
    return (_jsx(DesktopPresenceContext.Provider, { value: isActive, children: children }));
};
export default DesktopPresenceContext;
