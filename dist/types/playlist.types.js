export const parseEnhancePlaylistPrompt = (prompt) => {
    if (!prompt)
        return null;
    try {
        const parsed = typeof prompt === "string" ? JSON.parse(prompt) : prompt;
        if (parsed?.infinidream_algorithm === "enhance_playlist" &&
            typeof parsed?.source_playlist_uuid === "string") {
            return parsed;
        }
        return null;
    }
    catch {
        return null;
    }
};
