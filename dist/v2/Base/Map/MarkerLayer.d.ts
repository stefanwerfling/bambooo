import Feature from 'ol/Feature';
import BaseLayer from 'ol/layer/Base';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import { Style } from 'ol/style';
import { MapLayer, MapLayerOptions } from './MapLayer.js';
/**
 * Reads the [lon, lat] coordinate (WGS84 / EPSG:4326) of an item.
 * @template T
 */
export type MarkerLayerCoordinateFn<T> = (item: T) => number[];
/**
 * Returns the OL style for an item (per-marker styling).
 * @template T
 */
export type MarkerLayerStyleFn<T> = (item: T) => Style | Style[];
/**
 * Returns the popover content for an item — a string or a thunk building one
 * lazily. Consumed by {@link BaseMap}'s feature popover via the `content`
 * property.
 * @template T
 */
export type MarkerLayerContentFn<T> = (item: T) => string | (() => string);
/**
 * MarkerLayer options
 * @template T
 */
export type MarkerLayerOptions<T> = MapLayerOptions & {
    /**
     * Reads each item's [lon, lat] coordinate (WGS84). Required.
     * @member {MarkerLayerCoordinateFn<T>}
     */
    coordinate: MarkerLayerCoordinateFn<T>;
    /**
     * Per-item style, or a single constant style. Defaults to a simple circle
     * marker (no external image).
     * @member {MarkerLayerStyleFn<T>|Style}
     */
    style?: MarkerLayerStyleFn<T> | Style;
    /**
     * Per-item popover content (BaseMap reads the `content` feature property).
     * @member {MarkerLayerContentFn<T>}
     */
    content?: MarkerLayerContentFn<T>;
    /**
     * Layer z-index.
     * @member {number}
     */
    zIndex?: number;
    /**
     * Initial markers.
     * @member {T[]}
     */
    items?: T[];
};
/**
 * MarkerLayer — a generic vector layer of point markers, one per data item.
 *
 * Builds on {@link MapLayer}. The item type and how to read its coordinate,
 * style and popover content are all supplied by the caller, so the layer stays
 * domain-free. Markers are held in a buffer and committed to the OL source on
 * {@link refresh} (rebuild-on-refresh, like the mwpa original).
 * @template T
 */
export declare class MarkerLayer<T> extends MapLayer {
    /**
     * default circle marker style (shared)
     * @protected
     * @member {Style|undefined}
     */
    protected static _defaultStyleCache: Style | undefined;
    /**
     * OL vector layer
     * @protected
     * @member {VectorLayer<VectorSource>|undefined}
     */
    protected _layer: VectorLayer<VectorSource> | undefined;
    /**
     * OL vector source
     * @protected
     * @member {VectorSource|undefined}
     */
    protected _source: VectorSource | undefined;
    /**
     * buffered items
     * @protected
     * @member {T[]}
     */
    protected _items: T[];
    /**
     * coordinate reader
     * @protected
     * @member {MarkerLayerCoordinateFn<T>}
     */
    protected _coordinate: MarkerLayerCoordinateFn<T>;
    /**
     * style resolver
     * @protected
     * @member {MarkerLayerStyleFn<T>|Style|undefined}
     */
    protected _style: MarkerLayerStyleFn<T> | Style | undefined;
    /**
     * content resolver
     * @protected
     * @member {MarkerLayerContentFn<T>|undefined}
     */
    protected _content: MarkerLayerContentFn<T> | undefined;
    /**
     * layer z-index
     * @protected
     * @member {number|undefined}
     */
    protected _zIndex: number | undefined;
    /**
     * Constructor
     * @param {MarkerLayerOptions<T>} options
     */
    constructor(options: MarkerLayerOptions<T>);
    /**
     * The underlying OL vector layer (lazily created).
     * @returns {BaseLayer}
     */
    getOlLayer(): BaseLayer;
    /**
     * Replace all markers and re-render.
     * @param {T[]} items
     */
    setItems(items: T[]): void;
    /**
     * Append a single marker and re-render.
     * @param {T} item
     */
    addMarker(item: T): void;
    /**
     * Remove all markers and re-render.
     */
    clearMarkers(): void;
    /**
     * The live OL vector source, or undefined before the layer is built.
     * @returns {VectorSource|undefined}
     */
    getSource(): VectorSource | undefined;
    /**
     * Rebuild the OL source from the buffered items.
     */
    refresh(): void;
    /**
     * Build an OL point feature (with style + content) for an item.
     * @param {T} item
     * @protected
     * @returns {Feature}
     */
    protected _toFeature(item: T): Feature;
    /**
     * Resolve the style for an item (per-item fn, constant, or the default).
     * @param {T} item
     * @protected
     * @returns {Style|Style[]}
     */
    protected _resolveStyle(item: T): Style | Style[];
    /**
     * The shared default circle marker style (no external image).
     * @protected
     * @returns {Style}
     */
    protected static _defaultStyle(): Style;
}
