import {Switch, SwitchOptions} from './Switch';

/**
 * Switch timeout function
 */
export type SwitchTimeoutFn = () => void;

/**
 * SwitchTimer options
 */
export type SwitchTimerOptions = SwitchOptions & {
    timeoutSec: number;
    timeoutFn?: SwitchTimeoutFn;
};

/**
 * Switch timer
 */
export class SwitchTimer extends Switch {

    /**
     * timeout in seconds
     * @protected
     * @member {number}
     */
    protected _timeoutSec: number;

    /**
     * counter
     * @protected
     * @member {number}
     */
    protected _counter: number = 0;

    /**
     * interval id
     * @protected
     * @member {number|null}
     */
    protected _intervalId: number|null = null;

    /**
     * label value
     * @protected
     * @member {string}
     */
    protected _labelValue: string;

    /**
     * timeout function
     * @protected
     * @member {SwitchTimeoutFn|null}
     */
    protected _timeoutFn: SwitchTimeoutFn|null = null;

    /**
     * Constructor
     * @param {SwitchTimerOptions} opt
     */
    public constructor(opt: SwitchTimerOptions) {
        super(opt);

        this._timeoutSec = opt.timeoutSec;
        this._labelValue = typeof opt.label === 'string' ? opt.label : '';

        this.setChangeFn((value: boolean): void => {
            if (value) {
                this._startInterval();
            } else {
                this._stopInterval();
            }
        });

        if (opt.timeoutFn !== undefined) {
            this.setTimeoutFn(opt.timeoutFn);
        }
    }

    /**
     * Start the interval
     * @protected
     */
    protected _startInterval(): void {
        if (this._intervalId) {
            window.clearInterval(this._intervalId);
        }

        this._counter = this._timeoutSec;

        this._intervalId = window.setInterval((): void => {
            if (this._counter <= 0) {
                this._counter = this._timeoutSec;

                if (this._timeoutFn !== null) {
                    this._timeoutFn();
                }
            } else {
                this._counter--;
            }

            this.setLabel(`${this._labelValue} ${this._counter}s`);
        }, 1000);
    }

    /**
     * Stop the interval
     * @protected
     */
    protected _stopInterval(): void {
        if (this._intervalId) {
            window.clearInterval(this._intervalId);
            this._intervalId = null;
        }
    }

    /**
     * setTimeoutFn
     * @param {SwitchTimeoutFn} onTimeoutFn
     */
    public setTimeoutFn(onTimeoutFn: SwitchTimeoutFn): void {
        this._timeoutFn = onTimeoutFn;
    }

    /**
     * setEnable
     * @param {boolean} enable
     */
    public override setEnable(enable: boolean): void {
        this._input.prop('checked', enable);

        if (enable) {
            this._startInterval();
        } else {
            this._stopInterval();
        }
    }

}
