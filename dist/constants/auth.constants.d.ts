export declare enum ContentType {
    json = "json",
    multipart = "multipart",
    none = "none"
}
export declare const CONTENT_TYPES: {
    readonly json: "application/json; charset=UTF-8";
    readonly multipart: "multipart/form-data";
    readonly none: "";
};
export declare const getRequestHeaders: ({ contentType, }: {
    contentType?: ContentType;
}) => Record<string, string>;
export declare const JSON_HEADERS: Record<string, string>;
export declare const SOCKET_AUTH_ERROR_MESSAGES: {
    UNAUTHORIZED: string;
};
