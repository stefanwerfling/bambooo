import {Widget, WidgetOptions} from '../../Widget';

/**
 * BlockButtonType
 */
export enum BlockButtonType {
    Block,
    BlockFlat,
    BlockSmall,
    BlockTool,
    BlockXS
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
export class BlockButton extends Widget {

    /**
     * Constructor
     * @param {BlockButtonOptions} opt
     */
    public constructor(opt?: BlockButtonOptions) {
        let options: BlockButtonOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLButtonElement>('<button type="button"></button>');

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        const blockType = options.blockType ?? BlockButtonType.Block;
        let classes: string[];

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
    public setOnClickFn(onClick: BlockButtonClickFn): void {
        this._element.off('click').on('click', (): void => {
            onClick();
        });
    }

}
