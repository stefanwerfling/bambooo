/**
 * Validate a parsed value read from storage.
 * @template T
 */
export type LocalStorageStoreValidateFn<T> = (raw: unknown) => raw is T;
/**
 * Change listener.
 * @template T
 */
export type LocalStorageStoreListener<T> = (value: T) => void;
/**
 * LocalStorageStore — a small typed store persisted to localStorage (JSON) with
 * a default value, optional validation on load, and change subscriptions. All
 * storage access is defensive (private mode / quota → in-memory only).
 * Generalized from the per-project singleton stores.
 *
 * @template T
 */
export declare class LocalStorageStore<T> {
    /**
     * storage key
     * @protected
     * @member {string}
     */
    protected _key: string;
    /**
     * default value
     * @protected
     * @member {T}
     */
    protected _default: T;
    /**
     * validator
     * @protected
     * @member {LocalStorageStoreValidateFn<T>|undefined}
     */
    protected _validate?: LocalStorageStoreValidateFn<T>;
    /**
     * current value
     * @protected
     * @member {T}
     */
    protected _value: T;
    /**
     * listeners
     * @protected
     * @member {Set<LocalStorageStoreListener<T>>}
     */
    protected _listeners: Set<LocalStorageStoreListener<T>>;
    /**
     * Constructor
     * @param {string} key
     * @param {T} defaultValue
     * @param {LocalStorageStoreValidateFn<T>} validate
     */
    constructor(key: string, defaultValue: T, validate?: LocalStorageStoreValidateFn<T>);
    /**
     * Return the current value.
     * @returns {T}
     */
    get(): T;
    /**
     * Set the value (persists and notifies).
     * @param {T} value
     */
    set(value: T): void;
    /**
     * Update the value from the current one (persists and notifies).
     * @param {(current: T) => T} fn
     */
    update(fn: (current: T) => T): void;
    /**
     * Reset to the default value and remove the stored key.
     */
    clear(): void;
    /**
     * Subscribe to value changes; returns an unsubscribe function.
     * @param {LocalStorageStoreListener<T>} listener
     * @returns {() => void}
     */
    subscribe(listener: LocalStorageStoreListener<T>): () => void;
    /**
     * Load the value from storage (or the default).
     * @protected
     * @returns {T}
     */
    protected _load(): T;
    /**
     * Persist the value to storage.
     * @param {T} value
     * @protected
     */
    protected _persist(value: T): void;
    /**
     * Notify all listeners.
     * @protected
     */
    protected _notify(): void;
}
