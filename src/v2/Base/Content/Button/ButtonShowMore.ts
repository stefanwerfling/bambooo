import {Widget, WidgetOptions} from '../../Widget';

/**
 * ButtonShowMore options
 */
export type ButtonShowMoreOptions = WidgetOptions & {
    showContent?: string|JQuery;
    hideContent?: string|JQuery;
};

/**
 * ButtonShowMore object
 */
export class ButtonShowMore extends Widget {

    /**
     * Constructor
     * @param {ButtonShowMoreOptions} opt
     */
    public constructor(opt?: ButtonShowMoreOptions) {
        let options: ButtonShowMoreOptions = {};

        if (opt) {
            options = opt;
        }

        options.element = jQuery<HTMLTableElement>('<table/>');

        super(options);

        const trln1 = jQuery('<tr/>').appendTo(this._element);
        const tdbtn = jQuery('<td/>').appendTo(trln1);
        tdbtn.css({'border-top': '0px'});

        const btn = jQuery('<button type="button" class="btn btn-default p-0" />').appendTo(tdbtn);
        const iBtn = jQuery('<i class="expandable-table-caret fas fa-caret-right fa-fw" />').appendTo(btn);

        const tdShow = jQuery('<td/>').appendTo(trln1);
        tdShow.css({'border-top': '0px'});

        if (options.showContent !== undefined) {
            tdShow.append(options.showContent);
        }

        const trln2 = jQuery('<tr/>').appendTo(this._element);
        trln2.hide();
        jQuery('<td/>').appendTo(trln2).css({'border-top': '0px'});

        const tdhide = jQuery('<td/>').appendTo(trln2);
        tdhide.css({'border-top': '0px'});

        if (options.hideContent !== undefined) {
            tdhide.append(options.hideContent);
        }

        let isShow = false;

        btn.on({click: (): void => {
            if (isShow) {
                trln2.hide();
                isShow = false;

                iBtn.css({
                    '-webkit-transform': '',
                    'transform': 'rotate(0deg)'
                });
            } else {
                trln2.show();
                isShow = true;

                iBtn.css({
                    '-webkit-transform': 'rotate(90deg);',
                    'transform': 'rotate(90deg)'
                });
            }
        }});
    }

}
