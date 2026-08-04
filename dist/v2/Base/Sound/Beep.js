"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Beep = void 0;
/**
 * Beep (Web Audio API tone generator)
 */
class Beep {
    /**
     * @member {number}
     */
    static RAMP_VALUE = 0.00001;
    /**
     * @member {number}
     */
    static RAMP_DURATION = 1;
    /**
     * Options
     * @protected
     * @member {BeepOptions}
     */
    _options;
    /**
     * Context
     * @protected
     * @member {AudioContext}
     */
    _context;
    /**
     * Constructor
     * @param {BeepOptions} options
     */
    constructor(options = {
        frequency: 440,
        interval: 250
    }) {
        const win = window;
        const Ctx = win.AudioContext || win.webkitAudioContext;
        this._context = new Ctx();
        this._options = options;
    }
    /**
     * Play a single tone
     */
    play() {
        const currentTime = this._context.currentTime;
        const osc = this._context.createOscillator();
        const gain = this._context.createGain();
        osc.connect(gain);
        gain.connect(this._context.destination);
        gain.gain.setValueAtTime(gain.gain.value, currentTime);
        gain.gain.exponentialRampToValueAtTime(Beep.RAMP_VALUE, currentTime + Beep.RAMP_DURATION);
        osc.onended = () => {
            gain.disconnect(this._context.destination);
            osc.disconnect(gain);
        };
        osc.type = 'sine';
        osc.frequency.value = this._options.frequency;
        osc.start(currentTime);
        osc.stop(currentTime + Beep.RAMP_DURATION);
    }
    /**
     * Beep a number of times
     * @param {number} times
     */
    beep(times = 1) {
        const self = this;
        const interval = this._options.interval;
        (function loop(i) {
            self.play();
            if (++i < times) {
                window.setTimeout(loop, interval, i);
            }
        })(0);
    }
}
exports.Beep = Beep;
