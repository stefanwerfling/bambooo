/**
 * DialogErrorCallFunc
 * @template T
 */
export type DialogErrorCallFunc<T> = () => Promise<T>;
/**
 * DialogErrorParsed
 */
export type DialogErrorParsed = {
    msg: string;
    details: string;
    internFunc: (() => void) | null;
};
/**
 * DialogErrorParseException
 */
export type DialogErrorParseException = (error: Error | unknown) => Promise<DialogErrorParsed>;
/**
 * Error Dialog — catch errors and present them in a dialog
 */
export declare class DialogError {
    /**
     * Call code, catch exceptions and create a dialog for the user
     * @param {DialogErrorCallFunc<T>} fun
     * @param {DialogErrorParseException} parseError
     * @returns {Promise<T|null>}
     */
    static callTry<T>(fun: DialogErrorCallFunc<T>, parseError: DialogErrorParseException): Promise<T | null>;
}
