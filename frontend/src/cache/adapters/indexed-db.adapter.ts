import { AbstractCacheAdapter } from "./abstract.adapter";

import type { Nullable, Optional } from "@/types";
import type { AdapterConfig } from "../cache.models";

export interface IndexedDbAdapterConfig extends AdapterConfig {
	dbName: string;
	storeName: string;
	version: number;
}

export class IndexedDbCacheAdapter extends AbstractCacheAdapter<IndexedDbAdapterConfig> {
	private connection: Nullable<Promise<IDBDatabase>> = null;

	public constructor(protected override readonly config: IndexedDbAdapterConfig) {
		super(config);
	}

	public async get<T = unknown>(key: string): Promise<Nullable<T>> {
		const storageKey = this.formatKey(key);
		const raw = await this.runTransaction<Optional<string>>("readonly", (store) => store.get(storageKey));
		if (!raw) return null;

		return this.config.parser.parse<T>(raw);
	}

	public async set<T = unknown>(key: string, value: T): Promise<void> {
		const storageKey = this.formatKey(key);
		const serialized = this.config.parser.stringify(value);

		await this.runTransaction("readwrite", (store) => store.put(serialized, storageKey));
	}

	public async remove(key: string): Promise<void> {
		const storageKey = this.formatKey(key);

		await this.runTransaction("readwrite", (store) => store.delete(storageKey));
	}

	public async clear(): Promise<void> {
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

	private async runTransaction<T>(mode: IDBTransactionMode, operation: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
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
