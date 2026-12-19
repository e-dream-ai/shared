export var ContentType;
(function (ContentType) {
    ContentType["json"] = "json";
    ContentType["multipart"] = "multipart";
    ContentType["none"] = "none";
})(ContentType || (ContentType = {}));
export const CONTENT_TYPES = {
    [ContentType.json]: "application/json; charset=UTF-8",
    [ContentType.multipart]: "multipart/form-data",
    [ContentType.none]: "",
};
export const getRequestHeaders = ({ contentType = ContentType.none, }) => contentType === ContentType.none
    ? {}
    : { "Content-type": CONTENT_TYPES[contentType] };
export const JSON_HEADERS = getRequestHeaders({
    contentType: ContentType.json,
});
export const SOCKET_AUTH_ERROR_MESSAGES = {
    UNAUTHORIZED: "UNAUTHORIZED",
};
