import {Component, ComponentContent} from '../../Component.js';
import {Card, CardOptions} from '../Card/Card.js';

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
    side?: 'start'|'end';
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
export class DirectChat extends Card {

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
    protected _onSend: DirectChatSendFn|null = null;

    /**
     * Constructor
     * @param {DirectChatOptions} opt
     */
    public constructor(opt?: DirectChatOptions) {
        let options: DirectChatOptions = {};

        if (opt) {
            options = opt;
        }

        if (!options.class) {
            options.class = [];
        }

        if (!Array.isArray(options.class)) {
            options.class = [options.class];
        }

        const chatClasses = ['direct-chat'];

        if (options.color) {
            chatClasses.push(`direct-chat-${options.color}`);
        }

        options.class = chatClasses.concat(options.class);

        super(options);

        this._messages = jQuery('<div class="direct-chat-messages"/>').appendTo(this.getBodyElement());

        if (options.onSend !== undefined) {
            this._onSend = options.onSend;
        }

        if (options.messages !== undefined) {
            for (const message of options.messages) {
                this.addMessage(message);
            }
        }

        if (options.input) {
            this._buildInput(options);
        }
    }

    /**
     * Append a message.
     * @param {DirectChatMessage} message
     */
    public addMessage(message: DirectChatMessage): void {
        const isEnd = message.side === 'end';
        const msg = jQuery(`<div class="direct-chat-msg${isEnd ? ' end' : ''}"/>`).appendTo(this._messages);

        const infos = jQuery('<div class="direct-chat-infos clearfix"/>').appendTo(msg);
        const nameFloat = isEnd ? 'float-end' : 'float-start';
        const timeFloat = isEnd ? 'float-start' : 'float-end';

        Component.appendContentTo(jQuery(`<span class="direct-chat-name ${nameFloat}"/>`).appendTo(infos), message.name ?? '');
        Component.appendContentTo(jQuery(`<span class="direct-chat-timestamp ${timeFloat}"/>`).appendTo(infos), message.timestamp ?? '');

        if (message.image !== undefined) {
            jQuery('<img class="direct-chat-img" alt="message user image"/>').attr('src', message.image).appendTo(msg);
        }

        Component.appendContentTo(jQuery('<div class="direct-chat-text"/>').appendTo(msg), message.text);

        const el = this._messages[0];
        el.scrollTop = el.scrollHeight;
    }

    /**
     * Remove all messages.
     */
    public clearMessages(): void {
        this._messages.empty();
    }

    /**
     * The messages container element.
     * @returns {JQuery}
     */
    public getMessagesElement(): JQuery {
        return this._messages;
    }

    /**
     * Set the send handler.
     * @param {DirectChatSendFn|null} onSend
     */
    public setOnSend(onSend: DirectChatSendFn|null): void {
        this._onSend = onSend;
    }

    /**
     * Build the message-input footer.
     * @param {DirectChatOptions} options
     * @protected
     */
    protected _buildInput(options: DirectChatOptions): void {
        const footer = jQuery('<div class="card-footer"/>').appendTo(this._element);
        const group = jQuery('<div class="input-group"/>').appendTo(footer);

        const input = jQuery<HTMLInputElement>('<input type="text" class="form-control"/>')
            .attr('placeholder', options.inputPlaceholder ?? 'Type Message ...')
            .appendTo(group);

        const button = jQuery<HTMLButtonElement>('<button type="button" class="btn btn-primary"/>')
            .text(options.sendLabel ?? 'Send')
            .appendTo(group);

        const send = (): void => {
            const text = `${input.val() ?? ''}`.trim();

            if (text === '') {
                return;
            }

            if (this._onSend !== null) {
                this._onSend(text);
            }

            input.val('');
        };

        button.on('click', send);
        input.on('keydown', (e): void => {
            if (e.key === 'Enter') {
                e.preventDefault();
                send();
            }
        });
    }

}
