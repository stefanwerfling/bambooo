import { Switch, SwitchOptions } from './Switch';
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
export declare class SwitchTimer extends Switch {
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
    protected _counter: number;
    /**
     * interval id
     * @protected
     * @member {number|null}
     */
    protected _intervalId: number | null;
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
    protected _timeoutFn: SwitchTimeoutFn | null;
    /**
     * Constructor
     * @param {SwitchTimerOptions} opt
     */
    constructor(opt: SwitchTimerOptions);
    /**
     * Start the interval
     * @protected
     */
    protected _startInterval(): void;
    /**
     * Stop the interval
     * @protected
     */
    protected _stopInterval(): void;
    /**
     * setTimeoutFn
     * @param {SwitchTimeoutFn} onTimeoutFn
     */
    setTimeoutFn(onTimeoutFn: SwitchTimeoutFn): void;
    /**
     * setEnable
     * @param {boolean} enable
     */
    setEnable(enable: boolean): void;
}
