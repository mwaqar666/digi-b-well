import { createReduxStore, register } from '@wordpress/data';
import type { Section } from '../types/section';

export const SECTIONS_STORE_KEY = 'digib/sections';

type SectionsState = {
    items: Section[];
    current: Section | null;
    isLoading: boolean;
    error: string | null;
};

const DEFAULT_STATE: SectionsState = {
    items: [],
    current: null,
    isLoading: false,
    error: null,
};

type Action =
    | { type: 'SET_ITEMS'; items: Section[] }
    | { type: 'SET_CURRENT'; current: Section | null }
    | { type: 'SET_LOADING'; isLoading: boolean }
    | { type: 'SET_ERROR'; error: string | null };

const actions = {
    setItems(items: Section[]): Action {
        return { type: 'SET_ITEMS', items };
    },
    setCurrent(current: Section | null): Action {
        return { type: 'SET_CURRENT', current };
    },
    setLoading(isLoading: boolean): Action {
        return { type: 'SET_LOADING', isLoading };
    },
    setError(error: string | null): Action {
        return { type: 'SET_ERROR', error };
    },
};

const reducer = (state: SectionsState = DEFAULT_STATE, action: Action): SectionsState => {
    switch (action.type) {
        case 'SET_ITEMS':
            return { ...state, items: action.items };
        case 'SET_CURRENT':
            return { ...state, current: action.current };
        case 'SET_LOADING':
            return { ...state, isLoading: action.isLoading };
        case 'SET_ERROR':
            return { ...state, error: action.error };
        default:
            return state;
    }
};

const selectors = {
    getItems(state: SectionsState): Section[] {
        return state.items;
    },
    getCurrent(state: SectionsState): Section | null {
        return state.current;
    },
    isLoading(state: SectionsState): boolean {
        return state.isLoading;
    },
    getError(state: SectionsState): string | null {
        return state.error;
    },
};

const store = createReduxStore(SECTIONS_STORE_KEY, {
    reducer,
    actions,
    selectors,
});

export const registerSectionStore = (): void => {
    register(store);
};
