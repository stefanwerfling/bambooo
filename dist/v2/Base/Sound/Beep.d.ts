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
export declare class Beep {
    /**
     * @member {number}
     */
    static RAMP_VALUE: number;
    /**
     * @member {number}
     */
    static RAMP_DURATION: number;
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
    constructor(options?: BeepOptions);
    /**
     * Play a single tone
     */
    play(): void;
    /**
     * Beep a number of times
     * @param {number} times
     */
    beep(times?: number): void;
}
