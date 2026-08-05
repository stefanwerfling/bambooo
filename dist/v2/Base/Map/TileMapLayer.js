"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TileMapLayer = void 0;
const Tile_1 = __importDefault(require("ol/layer/Tile"));
const OSM_1 = __importDefault(require("ol/source/OSM"));
const XYZ_1 = __importDefault(require("ol/source/XYZ"));
const MapLayer_js_1 = require("./MapLayer.js");
/**
 * TileMapLayer
 *
 * Ready-to-use raster tile {@link MapLayer} backed by OpenStreetMap (default) or
 * any XYZ tile URL. Gives a {@link BaseMap} a visible background out of the box
 * without the consumer having to touch OpenLayers directly.
 */
class TileMapLayer extends MapLayer_js_1.MapLayer {
    /**
     * underlying OL tile layer
     * @protected
     * @member {TileLayer}
     */
    _layer;
    /**
     * Constructor
     * @param {TileMapLayerOptions} options
     */
    constructor(options) {
        super(options);
        const source = options.url ? new XYZ_1.default({ url: options.url }) : new OSM_1.default();
        this._layer = new Tile_1.default({
            source,
            visible: options.visible ?? true
        });
        if (options.base ?? true) {
            this._layer.set('type', 'base');
        }
    }
    /**
     * The underlying OpenLayers tile layer.
     * @returns {BaseLayer}
     */
    getOlLayer() {
        return this._layer;
    }
}
exports.TileMapLayer = TileMapLayer;
