import type { ItemOrder } from "../types/dnd.types.js";
export type OrderPlaylistFormValues = {
    uuid: string;
    values: {
        order: ItemOrder[];
    };
};
