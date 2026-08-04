"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CollectionWidget = exports.CollectionWidgetOnUpdateEvent = void 0;
const ButtonClass_1 = require("../../Content/Button/ButtonClass");
const ButtonDefault_1 = require("../../Content/Button/ButtonDefault");
/**
 * Collection widget on update event
 */
var CollectionWidgetOnUpdateEvent;
(function (CollectionWidgetOnUpdateEvent) {
    CollectionWidgetOnUpdateEvent[CollectionWidgetOnUpdateEvent["add"] = 0] = "add";
    CollectionWidgetOnUpdateEvent[CollectionWidgetOnUpdateEvent["remove"] = 1] = "remove";
    CollectionWidgetOnUpdateEvent[CollectionWidgetOnUpdateEvent["removeAll"] = 2] = "removeAll";
})(CollectionWidgetOnUpdateEvent || (exports.CollectionWidgetOnUpdateEvent = CollectionWidgetOnUpdateEvent = {}));
/**
 * Collection Widget
 * @template T entry widget
 * @template E container component
 */
class CollectionWidget {
    /**
     * Container element
     * @protected
     * @member {E}
     */
    _element;
    /**
     * editable
     * @protected
     * @member {boolean}
     */
    _editable;
    /**
     * Button add
     * @protected
     * @member {ButtonDefault|null}
     */
    _btnAdd = null;
    /**
     * Entry class for create object
     * @protected
     * @member {BClass<T>}
     */
    _entryClass;
    /**
     * object list
     * @protected
     * @member {T[]}
     */
    _objects = [];
    /**
     * on update event
     * @protected
     * @member {CollectionWidgetOnUpdate<T>}
     */
    _onUpdate;
    /**
     * Constructor
     * @param {CollectionWidgetOptions<T, E>} opts
     */
    constructor(opts) {
        this._element = opts.createContainer();
        if (opts.target !== undefined) {
            this._element.appendTo(opts.target);
        }
        this._editable = opts.editable;
        this._entryClass = opts.entryClass;
        this._onUpdate = opts.onUpdate;
        if (this._editable) {
            const bindElement = opts.bindAddButton(this._element);
            this._createAddBtn(bindElement);
        }
    }
    /**
     * Create add button
     * @param {Component|JQuery|string} element
     * @protected
     */
    _createAddBtn(element) {
        this._btnAdd = new ButtonDefault_1.ButtonDefault({
            icon: 'fa-plus',
            btnClass: ButtonClass_1.ButtonClass.tool,
            shape: ''
        });
        this._btnAdd.appendTo(element);
        this._btnAdd.setOnClickFn(() => {
            this._onClickAdd();
        });
    }
    /**
     * On click add event
     * @protected
     */
    _onClickAdd() {
        this.addObject(this._createObject(this._entryClass));
    }
    /**
     * Create a new object
     * @param {BClass<T>} aClass
     * @protected
     * @returns {T}
     */
    _createObject(aClass) {
        return new aClass(this, this._editable);
    }
    /**
     * Return the container from the collection
     * @returns {E}
     */
    getElement() {
        return this._element;
    }
    /**
     * Return the JQuery element the entries are appended into.
     * Defaults to the container's root; subclasses may narrow it (e.g. a card body).
     * @returns {JQuery}
     */
    getContentElement() {
        return this._element.getElement();
    }
    /**
     * Return the collection size
     * @returns {number}
     */
    getSize() {
        return this._objects.length;
    }
    /**
     * Remove an object
     * @param {T} object
     */
    removeObject(object) {
        this._removeObject(object);
        if (this._onUpdate) {
            this._onUpdate(CollectionWidgetOnUpdateEvent.remove, object);
        }
    }
    /**
     * Remove an object
     * @param {T} object
     * @protected
     */
    _removeObject(object) {
        for (const [index, tobject] of this._objects.entries()) {
            if (object === tobject) {
                tobject.remove();
                this._objects.splice(index, 1);
                return;
            }
        }
    }
    /**
     * Add an object
     * @param {T} object
     */
    addObject(object) {
        this._objects.push(object);
        if (this._onUpdate) {
            this._onUpdate(CollectionWidgetOnUpdateEvent.add, object);
        }
    }
    /**
     * Empty collection element
     * @protected
     */
    _emptyCollectionElement() {
        this.getContentElement().empty();
    }
    /**
     * removeAll
     */
    removeAll() {
        for (const object of this._objects) {
            object.remove();
        }
        this._objects = [];
        this._emptyCollectionElement();
        if (this._onUpdate) {
            this._onUpdate(CollectionWidgetOnUpdateEvent.removeAll);
        }
    }
    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    setReadOnly(readonly) {
        this._editable = !readonly;
        if (this._btnAdd) {
            this._btnAdd.setDisabled(readonly);
            if (readonly) {
                this._btnAdd.hide();
            }
            else {
                this._btnAdd.show();
            }
        }
        for (const object of this._objects) {
            object.setReadOnly(readonly);
        }
    }
    /**
     * isReadOnly
     * @returns {boolean}
     */
    isReadOnly() {
        return !this._editable;
    }
}
exports.CollectionWidget = CollectionWidget;
