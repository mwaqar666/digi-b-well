import { Service } from "@angular/core";

import { environment } from "@/environment";
import { AbstractAdapter } from "./abstract.adapter";

import type { Delegate, Nullable, Optional } from "@/types";
import type { AdapterConfig } from "../interfaces";

export interface IndexedDbAdapterConfig extends AdapterConfig {
	dbName: string;
	storeName: string;
	version: number;
}

@Service({ autoProvided: false })
export class IndexedDbAdapter extends AbstractAdapter<IndexedDbAdapterConfig> {
	private connection: Nullable<Promise<IDBDatabase>> = null;

	protected override readonly config: IndexedDbAdapterConfig = environment.cache.adapters.indexedDb;

	public async get<T = unknown>(key: string): Promise<Nullable<T>> {
		if (!this.isBrowser) return null;

		const storageKey = this.formatKey(key);
		const raw = await this.runTransaction<Optional<string>>("readonly", (store) => store.get(storageKey));
		if (!raw) return null;

		return this.config.parser.parse<T>(raw);
	}

	public async set<T = unknown>(key: string, value: T): Promise<void> {
		if (!this.isBrowser) return;

		const storageKey = this.formatKey(key);
		const serialized = this.config.parser.stringify(value);

		await this.runTransaction("readwrite", (store) => store.put(serialized, storageKey));
	}

	public async remove(key: string): Promise<void> {
		if (!this.isBrowser) return;

		const storageKey = this.formatKey(key);

		await this.runTransaction("readwrite", (store) => store.delete(storageKey));
	}

	public async clear(): Promise<void> {
		if (!this.isBrowser) return;

		await this.runTransaction("readwrite", (store) => store.clear());
	}

	private openConnection(): Promise<IDBDatabase> {
		if (this.connection) return this.connection;

		this.connection = new Promise<IDBDatabase>((resolve, reject) => {
			const request = indexedDB.open(this.config.dbName, this.config.version);

			request.onupgradeneeded = () => {
				const db = request.result;

				if (!db.objectStoreNames.contains(this.config.storeName)) {
					db.createObjectStore(this.config.storeName);
				}
			};

			request.onsuccess = () => resolve(request.result);
			request.onerror = () => reject(request.error);
		});

		return this.connection;
	}

	private async runTransaction<T>(mode: IDBTransactionMode, operation: Delegate<IDBRequest<T>, [store: IDBObjectStore]>): Promise<T> {
		const db = await this.openConnection();

		return new Promise<T>((resolve, reject) => {
			const tx = db.transaction(this.config.storeName, mode);
			const store = tx.objectStore(this.config.storeName);
			const request = operation(store);

			request.onsuccess = () => resolve(request.result);
			request.onerror = () => reject(request.error);
		});
	}
}
