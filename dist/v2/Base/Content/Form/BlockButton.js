"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlockButton = exports.BlockButtonType = void 0;
const Widget_1 = require("../../Widget");
/**
 * BlockButtonType
 */
var BlockButtonType;
(function (BlockButtonType) {
    BlockButtonType[BlockButtonType["Block"] = 0] = "Block";
    BlockButtonType[BlockButtonType["BlockFlat"] = 1] = "BlockFlat";
    BlockButtonType[BlockButtonType["BlockSmall"] = 2] = "BlockSmall";
    BlockButtonType[BlockButtonType["BlockTool"] = 3] = "BlockTool";
    BlockButtonType[BlockButtonType["BlockXS"] = 4] = "BlockXS";
})(BlockButtonType || (exports.BlockButtonType = BlockButtonType = {}));
/**
 * BlockButton object
 */
class BlockButton extends Widget_1.Widget {
    /**
     * Constructor
     * @param {BlockButtonOptions} opt
     */
    constructor(opt) {
        let options = {};
        if (opt) {
            options = opt;
        }
        options.element = jQuery('<button type="button"></button>');
        if (!options.class) {
            options.class = [];
        }
        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }
        const blockType = options.blockType ?? BlockButtonType.Block;
        let classes;
        switch (blockType) {
            case BlockButtonType.BlockFlat:
                // Bootstrap 5 dropped btn-block; use w-100.
                classes = ['btn', 'btn-default', 'w-100', 'btn-flat'];
                break;
            case BlockButtonType.BlockSmall:
                classes = ['btn', 'btn-default', 'w-100', 'btn-sm'];
                break;
            case BlockButtonType.BlockTool:
                classes = ['btn', 'btn-tool'];
                break;
            case BlockButtonType.BlockXS:
                classes = ['btn', 'btn-xs'];
                break;
            default:
                classes = ['btn', 'btn-default', 'w-100'];
        }
        options.class = classes.concat(options.class);
        super(options);
        if (options.click !== undefined) {
            this.setOnClickFn(options.click);
        }
    }
    /**
     * Set on click
     * @param {BlockButtonClickFn} onClick
     */
    setOnClickFn(onClick) {
        this._element.off('click').on('click', () => {
            onClick();
        });
    }
}
exports.BlockButton = BlockButton;
