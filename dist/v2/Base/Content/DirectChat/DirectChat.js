"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DirectChat = void 0;
const Component_js_1 = require("../../Component.js");
const Card_js_1 = require("../Card/Card.js");
/**
 * DirectChat — an AdminLTE direct-chat {@link Card}: a scrollable message list
 * with incoming (left) / outgoing (right) bubbles and an optional message input
 * footer.
 */
class DirectChat extends Card_js_1.Card {
    /**
     * messages container
     * @protected
     * @member {JQuery}
     */
    _messages;
    /**
     * send handler
     * @protected
     * @member {DirectChatSendFn|null}
     */
    _onSend = null;
    /**
     * Constructor
     * @param {DirectChatOptions} opt
     */
    constructor(opt) {
        let options = {};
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
    addMessage(message) {
        const isEnd = message.side === 'end';
        const msg = jQuery(`<div class="direct-chat-msg${isEnd ? ' end' : ''}"/>`).appendTo(this._messages);
        const infos = jQuery('<div class="direct-chat-infos clearfix"/>').appendTo(msg);
        const nameFloat = isEnd ? 'float-end' : 'float-start';
        const timeFloat = isEnd ? 'float-start' : 'float-end';
        Component_js_1.Component.appendContentTo(jQuery(`<span class="direct-chat-name ${nameFloat}"/>`).appendTo(infos), message.name ?? '');
        Component_js_1.Component.appendContentTo(jQuery(`<span class="direct-chat-timestamp ${timeFloat}"/>`).appendTo(infos), message.timestamp ?? '');
        if (message.image !== undefined) {
            jQuery('<img class="direct-chat-img" alt="message user image"/>').attr('src', message.image).appendTo(msg);
        }
        Component_js_1.Component.appendContentTo(jQuery('<div class="direct-chat-text"/>').appendTo(msg), message.text);
        const el = this._messages[0];
        el.scrollTop = el.scrollHeight;
    }
    /**
     * Remove all messages.
     */
    clearMessages() {
        this._messages.empty();
    }
    /**
     * The messages container element.
     * @returns {JQuery}
     */
    getMessagesElement() {
        return this._messages;
    }
    /**
     * Set the send handler.
     * @param {DirectChatSendFn|null} onSend
     */
    setOnSend(onSend) {
        this._onSend = onSend;
    }
    /**
     * Build the message-input footer.
     * @param {DirectChatOptions} options
     * @protected
     */
    _buildInput(options) {
        const footer = jQuery('<div class="card-footer"/>').appendTo(this._element);
        const group = jQuery('<div class="input-group"/>').appendTo(footer);
        const input = jQuery('<input type="text" class="form-control"/>')
            .attr('placeholder', options.inputPlaceholder ?? 'Type Message ...')
            .appendTo(group);
        const button = jQuery('<button type="button" class="btn btn-primary"/>')
            .text(options.sendLabel ?? 'Send')
            .appendTo(group);
        const send = () => {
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
        input.on('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                send();
            }
        });
    }
}
exports.DirectChat = DirectChat;
