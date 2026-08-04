import {BClass} from '../../../../Core/BTypes.js';
import {IReadOnly} from '../../../../Core/Interface/IReadOnly.js';
import {ButtonClass} from '../../Content/Button/ButtonClass';
import {ButtonDefault} from '../../Content/Button/ButtonDefault';
import {Component} from '../../Component';
import {ICollectionEntryWidget} from './CollectionEntryWidget';

/**
 * Collection widget on update event
 */
export enum CollectionWidgetOnUpdateEvent {
    add,
    remove,
    removeAll
}

/**
 * Collection widget on update
 */
export type CollectionWidgetOnUpdate<T> = (event: CollectionWidgetOnUpdateEvent, entry?: T) => void;

/**
 * Collection widget options
 */
export type CollectionWidgetOptions<T extends ICollectionEntryWidget, E extends Component> = {
    target?: Component|JQuery|string;
    editable: boolean;
    createContainer: () => E;
    bindAddButton: (container: E) => Component|JQuery|string;
    entryClass: BClass<T>;
    onUpdate?: CollectionWidgetOnUpdate<T>;
};

/**
 * Collection Widget
 * @template T entry widget
 * @template E container component
 */
export class CollectionWidget<T extends ICollectionEntryWidget, E extends Component> implements IReadOnly {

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
    protected _btnAdd: ButtonDefault|null = null;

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
    protected _objects: T[] = [];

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
    public constructor(opts: CollectionWidgetOptions<T, E>) {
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
    protected _createAddBtn(element: Component|JQuery|string): void {
        this._btnAdd = new ButtonDefault({
            icon: 'fa-plus',
            btnClass: ButtonClass.tool,
            shape: ''
        });

        this._btnAdd.appendTo(element);

        this._btnAdd.setOnClickFn((): void => {
            this._onClickAdd();
        });
    }

    /**
     * On click add event
     * @protected
     */
    protected _onClickAdd(): void {
        this.addObject(this._createObject(this._entryClass));
    }

    /**
     * Create a new object
     * @param {BClass<T>} aClass
     * @protected
     * @returns {T}
     */
    protected _createObject(aClass: BClass<T>): T {
        return new aClass(this, this._editable);
    }

    /**
     * Return the container from the collection
     * @returns {E}
     */
    public getElement(): E {
        return this._element;
    }

    /**
     * Return the JQuery element the entries are appended into.
     * Defaults to the container's root; subclasses may narrow it (e.g. a card body).
     * @returns {JQuery}
     */
    public getContentElement(): JQuery {
        return this._element.getElement();
    }

    /**
     * Return the collection size
     * @returns {number}
     */
    public getSize(): number {
        return this._objects.length;
    }

    /**
     * Remove an object
     * @param {T} object
     */
    public removeObject(object: T): void {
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
    protected _removeObject(object: T): void {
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
    public addObject(object: T): void {
        this._objects.push(object);

        if (this._onUpdate) {
            this._onUpdate(CollectionWidgetOnUpdateEvent.add, object);
        }
    }

    /**
     * Empty collection element
     * @protected
     */
    protected _emptyCollectionElement(): void {
        this.getContentElement().empty();
    }

    /**
     * removeAll
     */
    public removeAll(): void {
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
    public setReadOnly(readonly: boolean): void {
        this._editable = !readonly;

        if (this._btnAdd) {
            this._btnAdd.setDisabled(readonly);

            if (readonly) {
                this._btnAdd.hide();
            } else {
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
    public isReadOnly(): boolean {
        return !this._editable;
    }

}
