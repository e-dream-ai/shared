import { useModels } from "./useModels.js";
const EMPTY_CONSTRAINTS = new Map();
const selectConstraints = (response) => {
    const constraints = new Map();
    for (const model of response.data?.models ?? []) {
        constraints.set(model.id, model.constraints);
    }
    return constraints;
};
export const useModelConstraints = ({ mediaType, } = {}) => {
    const { data } = useModels({ mediaType, select: selectConstraints });
    return data ?? EMPTY_CONSTRAINTS;
};
