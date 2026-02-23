export type Nullable<T> = T | null;

export type Optional<T> = T | undefined;

export type Key<T> = keyof T;

export type Delegate<R, T extends unknown[] = []> = (...args: T) => R;

export type Action<T extends unknown[] = []> = Delegate<void, T>;

export interface IKeyValue<K, V> {
	key: K;
	value: V;
}
