import { Widget, WidgetOptions } from '../../Widget';
/**
 * BlockButtonType
 */
export declare enum BlockButtonType {
    Block = 0,
    BlockFlat = 1,
    BlockSmall = 2,
    BlockTool = 3,
    BlockXS = 4
}
/**
 * BlockButtonClickFn
 */
export type BlockButtonClickFn = () => void;
/**
 * BlockButton options
 */
export type BlockButtonOptions = WidgetOptions & {
    blockType?: BlockButtonType;
    click?: BlockButtonClickFn;
};
/**
 * BlockButton object
 */
export declare class BlockButton extends Widget {
    /**
     * Constructor
     * @param {BlockButtonOptions} opt
     */
    constructor(opt?: BlockButtonOptions);
    /**
     * Set on click
     * @param {BlockButtonClickFn} onClick
     */
    setOnClickFn(onClick: BlockButtonClickFn): void;
}
