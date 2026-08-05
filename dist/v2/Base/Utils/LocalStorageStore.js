"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalStorageStore = void 0;
/**
 * LocalStorageStore — a small typed store persisted to localStorage (JSON) with
 * a default value, optional validation on load, and change subscriptions. All
 * storage access is defensive (private mode / quota → in-memory only).
 * Generalized from the per-project singleton stores.
 *
 * @template T
 */
class LocalStorageStore {
    /**
     * storage key
     * @protected
     * @member {string}
     */
    _key;
    /**
     * default value
     * @protected
     * @member {T}
     */
    _default;
    /**
     * validator
     * @protected
     * @member {LocalStorageStoreValidateFn<T>|undefined}
     */
    _validate;
    /**
     * current value
     * @protected
     * @member {T}
     */
    _value;
    /**
     * listeners
     * @protected
     * @member {Set<LocalStorageStoreListener<T>>}
     */
    _listeners = new Set();
    /**
     * Constructor
     * @param {string} key
     * @param {T} defaultValue
     * @param {LocalStorageStoreValidateFn<T>} validate
     */
    constructor(key, defaultValue, validate) {
        this._key = key;
        this._default = defaultValue;
        this._validate = validate;
        this._value = this._load();
    }
    /**
     * Return the current value.
     * @returns {T}
     */
    get() {
        return this._value;
    }
    /**
     * Set the value (persists and notifies).
     * @param {T} value
     */
    set(value) {
        this._value = value;
        this._persist(value);
        this._notify();
    }
    /**
     * Update the value from the current one (persists and notifies).
     * @param {(current: T) => T} fn
     */
    update(fn) {
        this.set(fn(this._value));
    }
    /**
     * Reset to the default value and remove the stored key.
     */
    clear() {
        this._value = this._default;
        try {
            localStorage.removeItem(this._key);
        }
        catch (e) {
            // ignore
        }
        this._notify();
    }
    /**
     * Subscribe to value changes; returns an unsubscribe function.
     * @param {LocalStorageStoreListener<T>} listener
     * @returns {() => void}
     */
    subscribe(listener) {
        this._listeners.add(listener);
        return () => {
            this._listeners.delete(listener);
        };
    }
    /**
     * Load the value from storage (or the default).
     * @protected
     * @returns {T}
     */
    _load() {
        try {
            const raw = localStorage.getItem(this._key);
            if (raw === null) {
                return this._default;
            }
            const parsed = JSON.parse(raw);
            if (this._validate) {
                return this._validate(parsed) ? parsed : this._default;
            }
            return parsed;
        }
        catch (e) {
            return this._default;
        }
    }
    /**
     * Persist the value to storage.
     * @param {T} value
     * @protected
     */
    _persist(value) {
        try {
            localStorage.setItem(this._key, JSON.stringify(value));
        }
        catch (e) {
            // ignore
        }
    }
    /**
     * Notify all listeners.
     * @protected
     */
    _notify() {
        for (const listener of this._listeners) {
            listener(this._value);
        }
    }
}
exports.LocalStorageStore = LocalStorageStore;
