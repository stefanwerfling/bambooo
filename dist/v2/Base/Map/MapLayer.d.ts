import BaseLayer from 'ol/layer/Base';
import { BaseMap } from './BaseMap.js';
/**
 * MapLayer options
 */
export type MapLayerOptions = {
    /**
     * Stable, unique (per BaseMap) name used as the layer's `name` property and
     * by {@link BaseMap.getLayerByName}.
     * @member {string}
     */
    name: string;
    /**
     * Human-readable label shown by the LayerSwitcher control.
     * @member {string}
     */
    title: string;
};
/**
 * MapLayer
 *
 * Abstract pluggable map layer. Concrete subclasses build an OpenLayers
 * {@link BaseLayer} (Tile, Vector, Heatmap, …) in their constructor, return it
 * from {@link getOlLayer}, and expose domain methods that mutate the layer's
 * source. Name and title are supplied declaratively through the constructor
 * options so subclasses do not have to override them.
 */
export declare abstract class MapLayer {
    /**
     * owning base map
     * @protected
     * @member {BaseMap|undefined}
     */
    protected _base: BaseMap | undefined;
    /**
     * layer name
     * @protected
     * @member {string}
     */
    protected _name: string;
    /**
     * layer title
     * @protected
     * @member {string}
     */
    protected _title: string;
    /**
     * Constructor
     * @param {MapLayerOptions} options
     */
    constructor(options: MapLayerOptions);
    /**
     * Return the stable name of the layer.
     * @returns {string}
     */
    getName(): string;
    /**
     * Return the human-readable title of the layer.
     * @returns {string}
     */
    getTitle(): string;
    /**
     * The underlying OpenLayers layer. Created by the subclass.
     * @returns {BaseLayer}
     */
    abstract getOlLayer(): BaseLayer;
    /**
     * Attach to a BaseMap. Pushes the subclass's {@link getOlLayer} onto the map
     * and stamps the standard LayerSwitcher properties.
     * @param {BaseMap} base
     */
    attachTo(base: BaseMap): void;
    /**
     * Detach from the owning BaseMap. Pulls {@link getOlLayer} back out of the
     * OL map.
     */
    detach(): void;
    /**
     * Return the BaseMap this layer is currently attached to, or undefined when
     * standalone.
     * @returns {BaseMap|undefined}
     */
    getBaseMap(): BaseMap | undefined;
}
