import { ComponentContent } from '../../Component.js';
import { Card, CardOptions } from '../Card/Card.js';
/**
 * A direct-chat message.
 */
export type DirectChatMessage = {
    /**
     * Author name.
     * @member {ComponentContent}
     */
    name?: ComponentContent;
    /**
     * Timestamp text.
     * @member {ComponentContent}
     */
    timestamp?: ComponentContent;
    /**
     * Avatar image URL.
     * @member {string}
     */
    image?: string;
    /**
     * Message text.
     * @member {ComponentContent}
     */
    text: ComponentContent;
    /**
     * `start` = incoming (left), `end` = outgoing (right). Default: 'start'.
     * @member {'start'|'end'}
     */
    side?: 'start' | 'end';
};
/**
 * Called when the user submits the input footer.
 */
export type DirectChatSendFn = (text: string) => void;
/**
 * DirectChat options
 */
export type DirectChatOptions = CardOptions & {
    /**
     * Contextual color (e.g. 'primary') → `direct-chat-primary`.
     * @member {string}
     */
    color?: string;
    /**
     * Initial messages.
     * @member {DirectChatMessage[]}
     */
    messages?: DirectChatMessage[];
    /**
     * Render a message-input footer. Default: false.
     * @member {boolean}
     */
    input?: boolean;
    /**
     * Input placeholder. Default: 'Type Message ...'.
     * @member {string}
     */
    inputPlaceholder?: string;
    /**
     * Send button label. Default: 'Send'.
     * @member {string}
     */
    sendLabel?: string;
    /**
     * Send handler.
     * @member {DirectChatSendFn}
     */
    onSend?: DirectChatSendFn;
};
/**
 * DirectChat — an AdminLTE direct-chat {@link Card}: a scrollable message list
 * with incoming (left) / outgoing (right) bubbles and an optional message input
 * footer.
 */
export declare class DirectChat extends Card {
    /**
     * messages container
     * @protected
     * @member {JQuery}
     */
    protected _messages: JQuery;
    /**
     * send handler
     * @protected
     * @member {DirectChatSendFn|null}
     */
    protected _onSend: DirectChatSendFn | null;
    /**
     * Constructor
     * @param {DirectChatOptions} opt
     */
    constructor(opt?: DirectChatOptions);
    /**
     * Append a message.
     * @param {DirectChatMessage} message
     */
    addMessage(message: DirectChatMessage): void;
    /**
     * Remove all messages.
     */
    clearMessages(): void;
    /**
     * The messages container element.
     * @returns {JQuery}
     */
    getMessagesElement(): JQuery;
    /**
     * Set the send handler.
     * @param {DirectChatSendFn|null} onSend
     */
    setOnSend(onSend: DirectChatSendFn | null): void;
    /**
     * Build the message-input footer.
     * @param {DirectChatOptions} options
     * @protected
     */
    protected _buildInput(options: DirectChatOptions): void;
}
