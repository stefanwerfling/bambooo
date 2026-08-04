/**
 * BeepOptions
 */
export type BeepOptions = {
    frequency: number;
    interval: number;
};

/**
 * Beep (Web Audio API tone generator)
 */
export class Beep {

    /**
     * @member {number}
     */
    public static RAMP_VALUE = 0.00001;

    /**
     * @member {number}
     */
    public static RAMP_DURATION = 1;

    /**
     * Options
     * @protected
     * @member {BeepOptions}
     */
    protected _options: BeepOptions;

    /**
     * Context
     * @protected
     * @member {AudioContext}
     */
    protected _context: AudioContext;

    /**
     * Constructor
     * @param {BeepOptions} options
     */
    public constructor(options: BeepOptions = {
        frequency: 440,
        interval: 250
    }) {
        const win = window as unknown as {AudioContext: typeof AudioContext; webkitAudioContext?: typeof AudioContext};
        const Ctx = win.AudioContext || win.webkitAudioContext;

        this._context = new Ctx();
        this._options = options;
    }

    /**
     * Play a single tone
     */
    public play(): void {
        const currentTime = this._context.currentTime;
        const osc = this._context.createOscillator();
        const gain = this._context.createGain();

        osc.connect(gain);
        gain.connect(this._context.destination);

        gain.gain.setValueAtTime(gain.gain.value, currentTime);
        gain.gain.exponentialRampToValueAtTime(Beep.RAMP_VALUE, currentTime + Beep.RAMP_DURATION);

        osc.onended = (): void => {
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
    public beep(times: number = 1): void {
        const self = this;
        const interval = this._options.interval;

        (function loop(i: number): void {
            self.play();

            if (++i < times) {
                window.setTimeout(loop, interval, i);
            }
        })(0);
    }

}
