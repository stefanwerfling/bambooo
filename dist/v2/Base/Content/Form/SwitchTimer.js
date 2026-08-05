"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SwitchTimer = void 0;
const Switch_1 = require("./Switch");
/**
 * Switch timer
 */
class SwitchTimer extends Switch_1.Switch {
    /**
     * timeout in seconds
     * @protected
     * @member {number}
     */
    _timeoutSec;
    /**
     * counter
     * @protected
     * @member {number}
     */
    _counter = 0;
    /**
     * interval id
     * @protected
     * @member {number|null}
     */
    _intervalId = null;
    /**
     * label value
     * @protected
     * @member {string}
     */
    _labelValue;
    /**
     * timeout function
     * @protected
     * @member {SwitchTimeoutFn|null}
     */
    _timeoutFn = null;
    /**
     * Constructor
     * @param {SwitchTimerOptions} opt
     */
    constructor(opt) {
        super(opt);
        this._timeoutSec = opt.timeoutSec;
        this._labelValue = typeof opt.label === 'string' ? opt.label : '';
        this.setChangeFn((value) => {
            if (value) {
                this._startInterval();
            }
            else {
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
    _startInterval() {
        if (this._intervalId) {
            window.clearInterval(this._intervalId);
        }
        this._counter = this._timeoutSec;
        this._intervalId = window.setInterval(() => {
            if (this._counter <= 0) {
                this._counter = this._timeoutSec;
                if (this._timeoutFn !== null) {
                    this._timeoutFn();
                }
            }
            else {
                this._counter--;
            }
            this.setLabel(`${this._labelValue} ${this._counter}s`);
        }, 1000);
    }
    /**
     * Stop the interval
     * @protected
     */
    _stopInterval() {
        if (this._intervalId) {
            window.clearInterval(this._intervalId);
            this._intervalId = null;
        }
    }
    /**
     * setTimeoutFn
     * @param {SwitchTimeoutFn} onTimeoutFn
     */
    setTimeoutFn(onTimeoutFn) {
        this._timeoutFn = onTimeoutFn;
    }
    /**
     * setEnable
     * @param {boolean} enable
     */
    setEnable(enable) {
        this._input.prop('checked', enable);
        if (enable) {
            this._startInterval();
        }
        else {
            this._stopInterval();
        }
    }
}
exports.SwitchTimer = SwitchTimer;
