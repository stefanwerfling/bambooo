import BaseLayer from 'ol/layer/Base';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import XYZ from 'ol/source/XYZ';
import { MapLayer, MapLayerOptions } from './MapLayer.js';
/**
 * TileMapLayer options
 */
export type TileMapLayerOptions = MapLayerOptions & {
    /**
     * XYZ tile-source URL template (e.g. `https://.../{z}/{x}/{y}.png`). When
     * omitted an OpenStreetMap source is used.
     * @member {string}
     */
    url?: string;
    /**
     * Mark the layer as a base layer (mutually exclusive radio group in the
     * LayerSwitcher). Default: true.
     * @member {boolean}
     */
    base?: boolean;
    /**
     * Initial visibility. Default: true.
     * @member {boolean}
     */
    visible?: boolean;
};
/**
 * TileMapLayer
 *
 * Ready-to-use raster tile {@link MapLayer} backed by OpenStreetMap (default) or
 * any XYZ tile URL. Gives a {@link BaseMap} a visible background out of the box
 * without the consumer having to touch OpenLayers directly.
 */
export declare class TileMapLayer extends MapLayer {
    /**
     * underlying OL tile layer
     * @protected
     * @member {TileLayer}
     */
    protected _layer: TileLayer<OSM | XYZ>;
    /**
     * Constructor
     * @param {TileMapLayerOptions} options
     */
    constructor(options: TileMapLayerOptions);
    /**
     * The underlying OpenLayers tile layer.
     * @returns {BaseLayer}
     */
    getOlLayer(): BaseLayer;
}
