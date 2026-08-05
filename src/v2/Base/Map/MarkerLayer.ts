import Feature from 'ol/Feature';
import {Point} from 'ol/geom';
import BaseLayer from 'ol/layer/Base';
import VectorLayer from 'ol/layer/Vector';
import {fromLonLat} from 'ol/proj';
import VectorSource from 'ol/source/Vector';
import {Circle as CircleStyle, Fill, Stroke, Style} from 'ol/style';
import {MapLayer, MapLayerOptions} from './MapLayer.js';

/**
 * Reads the [lon, lat] coordinate (WGS84 / EPSG:4326) of an item.
 * @template T
 */
export type MarkerLayerCoordinateFn<T> = (item: T) => number[];

/**
 * Returns the OL style for an item (per-marker styling).
 * @template T
 */
export type MarkerLayerStyleFn<T> = (item: T) => Style|Style[];

/**
 * Returns the popover content for an item — a string or a thunk building one
 * lazily. Consumed by {@link BaseMap}'s feature popover via the `content`
 * property.
 * @template T
 */
export type MarkerLayerContentFn<T> = (item: T) => string|(() => string);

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
    style?: MarkerLayerStyleFn<T>|Style;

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
export class MarkerLayer<T> extends MapLayer {

    /**
     * default circle marker style (shared)
     * @protected
     * @member {Style|undefined}
     */
    protected static _defaultStyleCache: Style|undefined;

    /**
     * OL vector layer
     * @protected
     * @member {VectorLayer<VectorSource>|undefined}
     */
    protected _layer: VectorLayer<VectorSource>|undefined;

    /**
     * OL vector source
     * @protected
     * @member {VectorSource|undefined}
     */
    protected _source: VectorSource|undefined;

    /**
     * buffered items
     * @protected
     * @member {T[]}
     */
    protected _items: T[] = [];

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
    protected _style: MarkerLayerStyleFn<T>|Style|undefined;

    /**
     * content resolver
     * @protected
     * @member {MarkerLayerContentFn<T>|undefined}
     */
    protected _content: MarkerLayerContentFn<T>|undefined;

    /**
     * layer z-index
     * @protected
     * @member {number|undefined}
     */
    protected _zIndex: number|undefined;

    /**
     * Constructor
     * @param {MarkerLayerOptions<T>} options
     */
    public constructor(options: MarkerLayerOptions<T>) {
        super(options);

        this._coordinate = options.coordinate;
        this._style = options.style;
        this._content = options.content;
        this._zIndex = options.zIndex;

        if (options.items !== undefined) {
            this._items = options.items;
        }
    }

    /**
     * The underlying OL vector layer (lazily created).
     * @returns {BaseLayer}
     */
    public getOlLayer(): BaseLayer {
        if (!this._layer) {
            this._source = new VectorSource({wrapX: false});
            this._layer = new VectorLayer<VectorSource>({
                source: this._source
            });

            if (this._zIndex !== undefined) {
                this._layer.setZIndex(this._zIndex);
            }

            this.refresh();
        }

        return this._layer;
    }

    /**
     * Replace all markers and re-render.
     * @param {T[]} items
     */
    public setItems(items: T[]): void {
        this._items = items;
        this.refresh();
    }

    /**
     * Append a single marker and re-render.
     * @param {T} item
     */
    public addMarker(item: T): void {
        this._items.push(item);
        this.refresh();
    }

    /**
     * Remove all markers and re-render.
     */
    public clearMarkers(): void {
        this._items = [];
        this.refresh();
    }

    /**
     * The live OL vector source, or undefined before the layer is built.
     * @returns {VectorSource|undefined}
     */
    public getSource(): VectorSource|undefined {
        return this._source;
    }

    /**
     * Rebuild the OL source from the buffered items.
     */
    public refresh(): void {
        if (!this._source) {
            return;
        }

        this._source.clear(true);

        if (this._items.length === 0) {
            return;
        }

        const features = this._items.map((item): Feature => this._toFeature(item));
        this._source.addFeatures(features);
    }

    /**
     * Build an OL point feature (with style + content) for an item.
     * @param {T} item
     * @protected
     * @returns {Feature}
     */
    protected _toFeature(item: T): Feature {
        const feature = new Feature({
            geometry: new Point(fromLonLat(this._coordinate(item)))
        });

        feature.setStyle(this._resolveStyle(item));

        if (this._content !== undefined) {
            feature.set('content', this._content(item));
        }

        return feature;
    }

    /**
     * Resolve the style for an item (per-item fn, constant, or the default).
     * @param {T} item
     * @protected
     * @returns {Style|Style[]}
     */
    protected _resolveStyle(item: T): Style|Style[] {
        if (this._style !== undefined) {
            if (typeof this._style === 'function') {
                return this._style(item);
            }

            return this._style;
        }

        return MarkerLayer._defaultStyle();
    }

    /**
     * The shared default circle marker style (no external image).
     * @protected
     * @returns {Style}
     */
    protected static _defaultStyle(): Style {
        if (!MarkerLayer._defaultStyleCache) {
            MarkerLayer._defaultStyleCache = new Style({
                image: new CircleStyle({
                    radius: 6,
                    fill: new Fill({color: '#3388ff'}),
                    stroke: new Stroke({color: '#ffffff', width: 2})
                })
            });
        }

        return MarkerLayer._defaultStyleCache;
    }

}
