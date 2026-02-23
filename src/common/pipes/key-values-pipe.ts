import { Pipe } from "@angular/core";

import type { PipeTransform } from "@angular/core";

import type { IKeyValue, Key } from "@/types";

@Pipe({
	name: "keyValues",
})
export class KeyValuesPipe implements PipeTransform {
	public transform<T extends object, K extends Key<T>, V extends T[K]>(value: T): IKeyValue<K, V>[] {
		const objectEntries: [K, V][] = Object.entries(value) as [K, V][];

		return objectEntries.map(([key, value]: [K, V]): IKeyValue<K, V> => ({ key, value }) satisfies IKeyValue<K, V>);
	}
}
