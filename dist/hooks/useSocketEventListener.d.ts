type EventListener<T> = (data?: T) => Promise<void | undefined>;
declare const useSocketEventListener: <T>(event: string, listener: EventListener<T>) => void;
export default useSocketEventListener;
