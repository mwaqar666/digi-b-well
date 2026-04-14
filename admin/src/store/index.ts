import { registerSectionStore } from './sections-store';

let registered = false;

export const registerStores = (): void => {
    if (registered) {
        return;
    }

    registerSectionStore();
    registered = true;
};
