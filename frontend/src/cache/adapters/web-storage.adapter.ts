import { Service } from "@angular/core";

import { environment } from "@/environment";
import { AbstractAdapter } from "./abstract.adapter";

import type { Nullable } from "@/types";
import type { AdapterConfig } from "../interfaces";

export interface WebStorageAdapterConfig extends AdapterConfig {
	storage: Storage;
}

@Service({ autoProvided: false })
export class WebStorageAdapter extends AbstractAdapter<WebStorageAdapterConfig> {
	protected override readonly config: WebStorageAdapterConfig = environment.cache.adapters.webStorage;

	public get<T>(key: string): Nullable<T> {
		const storageKey = this.formatKey(key);
		const raw = this.config.storage.getItem(storageKey);
		if (raw === null) return null;

		return this.config.parser.parse<T>(raw);
	}

	public set<T = unknown>(key: string, value: T): void {
		const storageKey = this.formatKey(key);
		const serialized = this.config.parser.stringify(value);
		this.config.storage.setItem(storageKey, serialized);
	}

	public remove(key: string): void {
		const storageKey = this.formatKey(key);
		this.config.storage.removeItem(storageKey);
	}

	public clear(): void {
		this.config.storage.clear();
	}
}
