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
export class LocalStorageStore<T> {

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
    protected _listeners: Set<LocalStorageStoreListener<T>> = new Set();

    /**
     * Constructor
     * @param {string} key
     * @param {T} defaultValue
     * @param {LocalStorageStoreValidateFn<T>} validate
     */
    public constructor(key: string, defaultValue: T, validate?: LocalStorageStoreValidateFn<T>) {
        this._key = key;
        this._default = defaultValue;
        this._validate = validate;
        this._value = this._load();
    }

    /**
     * Return the current value.
     * @returns {T}
     */
    public get(): T {
        return this._value;
    }

    /**
     * Set the value (persists and notifies).
     * @param {T} value
     */
    public set(value: T): void {
        this._value = value;
        this._persist(value);
        this._notify();
    }

    /**
     * Update the value from the current one (persists and notifies).
     * @param {(current: T) => T} fn
     */
    public update(fn: (current: T) => T): void {
        this.set(fn(this._value));
    }

    /**
     * Reset to the default value and remove the stored key.
     */
    public clear(): void {
        this._value = this._default;

        try {
            localStorage.removeItem(this._key);
        } catch (e) {
            // ignore
        }

        this._notify();
    }

    /**
     * Subscribe to value changes; returns an unsubscribe function.
     * @param {LocalStorageStoreListener<T>} listener
     * @returns {() => void}
     */
    public subscribe(listener: LocalStorageStoreListener<T>): () => void {
        this._listeners.add(listener);

        return (): void => {
            this._listeners.delete(listener);
        };
    }

    /**
     * Load the value from storage (or the default).
     * @protected
     * @returns {T}
     */
    protected _load(): T {
        try {
            const raw = localStorage.getItem(this._key);

            if (raw === null) {
                return this._default;
            }

            const parsed: unknown = JSON.parse(raw);

            if (this._validate) {
                return this._validate(parsed) ? parsed : this._default;
            }

            return parsed as T;
        } catch (e) {
            return this._default;
        }
    }

    /**
     * Persist the value to storage.
     * @param {T} value
     * @protected
     */
    protected _persist(value: T): void {
        try {
            localStorage.setItem(this._key, JSON.stringify(value));
        } catch (e) {
            // ignore
        }
    }

    /**
     * Notify all listeners.
     * @protected
     */
    protected _notify(): void {
        for (const listener of this._listeners) {
            listener(this._value);
        }
    }

}
