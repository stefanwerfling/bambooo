import { BClass } from '../../../../Core/BTypes.js';
import { IReadOnly } from '../../../../Core/Interface/IReadOnly.js';
import { ButtonDefault } from '../../Content/Button/ButtonDefault';
import { Component } from '../../Component';
import { ICollectionEntryWidget } from './CollectionEntryWidget';
/**
 * Collection widget on update event
 */
export declare enum CollectionWidgetOnUpdateEvent {
    add = 0,
    remove = 1,
    removeAll = 2
}
/**
 * Collection widget on update
 */
export type CollectionWidgetOnUpdate<T> = (event: CollectionWidgetOnUpdateEvent, entry?: T) => void;
/**
 * Collection widget options
 */
export type CollectionWidgetOptions<T extends ICollectionEntryWidget, E extends Component> = {
    target?: Component | JQuery | string;
    editable: boolean;
    createContainer: () => E;
    bindAddButton: (container: E) => Component | JQuery | string;
    entryClass: BClass<T>;
    onUpdate?: CollectionWidgetOnUpdate<T>;
};
/**
 * Collection Widget
 * @template T entry widget
 * @template E container component
 */
export declare class CollectionWidget<T extends ICollectionEntryWidget, E extends Component> implements IReadOnly {
    /**
     * Container element
     * @protected
     * @member {E}
     */
    protected _element: E;
    /**
     * editable
     * @protected
     * @member {boolean}
     */
    protected _editable: boolean;
    /**
     * Button add
     * @protected
     * @member {ButtonDefault|null}
     */
    protected _btnAdd: ButtonDefault | null;
    /**
     * Entry class for create object
     * @protected
     * @member {BClass<T>}
     */
    protected _entryClass: BClass<T>;
    /**
     * object list
     * @protected
     * @member {T[]}
     */
    protected _objects: T[];
    /**
     * on update event
     * @protected
     * @member {CollectionWidgetOnUpdate<T>}
     */
    protected _onUpdate?: CollectionWidgetOnUpdate<T>;
    /**
     * Constructor
     * @param {CollectionWidgetOptions<T, E>} opts
     */
    constructor(opts: CollectionWidgetOptions<T, E>);
    /**
     * Create add button
     * @param {Component|JQuery|string} element
     * @protected
     */
    protected _createAddBtn(element: Component | JQuery | string): void;
    /**
     * On click add event
     * @protected
     */
    protected _onClickAdd(): void;
    /**
     * Create a new object
     * @param {BClass<T>} aClass
     * @protected
     * @returns {T}
     */
    protected _createObject(aClass: BClass<T>): T;
    /**
     * Return the container from the collection
     * @returns {E}
     */
    getElement(): E;
    /**
     * Return the JQuery element the entries are appended into.
     * Defaults to the container's root; subclasses may narrow it (e.g. a card body).
     * @returns {JQuery}
     */
    getContentElement(): JQuery;
    /**
     * Return the collection size
     * @returns {number}
     */
    getSize(): number;
    /**
     * Remove an object
     * @param {T} object
     */
    removeObject(object: T): void;
    /**
     * Remove an object
     * @param {T} object
     * @protected
     */
    protected _removeObject(object: T): void;
    /**
     * Add an object
     * @param {T} object
     */
    addObject(object: T): void;
    /**
     * Empty collection element
     * @protected
     */
    protected _emptyCollectionElement(): void;
    /**
     * removeAll
     */
    removeAll(): void;
    /**
     * setReadOnly
     * @param {boolean} readonly
     */
    setReadOnly(readonly: boolean): void;
    /**
     * isReadOnly
     * @returns {boolean}
     */
    isReadOnly(): boolean;
}
