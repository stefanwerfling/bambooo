import {Widget, WidgetOptions} from '../../Widget';

/**
 * ArrowSimpleDirection
 */
export enum ArrowSimpleDirection {
    up = 'up',
    down = 'down',
    left = 'left',
    right = 'right'
}

/**
 * ArrowSimple options
 */
export type ArrowSimpleOptions = WidgetOptions & {
    direction: ArrowSimpleDirection;
    color: string;
    sizePx?: number;
};

/**
 * Arrow Simple (CSS triangle)
 */
export class ArrowSimple extends Widget {

    /**
     * Constructor
     * @param {ArrowSimpleOptions} opt
     */
    public constructor(opt: ArrowSimpleOptions) {
        const options: ArrowSimpleOptions = opt;

        options.element = jQuery<HTMLDivElement>('<div />');

        super(options);

        this.setOptions(options.direction, options.color, options.sizePx ?? 30);
    }

    /**
     * Set options
     * @param {ArrowSimpleDirection} direction
     * @param {string} color
     * @param {number} sizePx
     */
    public setOptions(direction: ArrowSimpleDirection, color: string, sizePx: number = 30): void {
        this._element.css({
            'width': '0',
            'height': '0',
            'border-top': '',
            'border-bottom': '',
            'border-left': '',
            'border-right': ''
        });

        switch (direction) {
            case ArrowSimpleDirection.up:
                this._element.css({
                    'border-left': `${sizePx}px solid transparent`,
                    'border-right': `${sizePx}px solid transparent`,
                    'border-bottom': `${sizePx}px solid ${color}`
                });
                break;

            case ArrowSimpleDirection.down:
                this._element.css({
                    'border-left': `${sizePx}px solid transparent`,
                    'border-right': `${sizePx}px solid transparent`,
                    'border-top': `${sizePx}px solid ${color}`
                });
                break;

            case ArrowSimpleDirection.left:
                this._element.css({
                    'border-top': `${sizePx}px solid transparent`,
                    'border-bottom': `${sizePx}px solid transparent`,
                    'border-right': `${sizePx}px solid ${color}`
                });
                break;

            case ArrowSimpleDirection.right:
                this._element.css({
                    'border-top': `${sizePx}px solid transparent`,
                    'border-bottom': `${sizePx}px solid transparent`,
                    'border-left': `${sizePx}px solid ${color}`
                });
                break;
        }
    }

}
