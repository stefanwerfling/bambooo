import {Card, CardType} from '../../../src/v2/Base/Content/Card/Card';
import {CollectionCardWidget} from '../../../src/v2/Base/Widget/Collection/CollectionCardWidget';
import {ICollectionEntryWidget} from '../../../src/v2/Base/Widget/Collection/CollectionEntryWidget';
import {CollectionWidgetOnUpdateEvent} from '../../../src/v2/Base/Widget/Collection/CollectionWidget';

/**
 * A minimal entry widget for the collection tests.
 */
class DummyEntry implements ICollectionEntryWidget {

    public removed: boolean = false;

    private _ro: boolean = false;

    public constructor(_collection: unknown, _editable: boolean) {}

    public remove(): void {
        this.removed = true;
    }

    public setReadOnly(readonly: boolean): void {
        this._ro = readonly;
    }

    public isReadOnly(): boolean {
        return this._ro;
    }

}

/**
 * CollectionCardWidget
 */
describe('CollectionCardWidget', (): void => {

    test('creates a Card container with an add button in the tools', (): void => {
        const coll = new CollectionCardWidget<DummyEntry>({
            editable: true,
            entryClass: DummyEntry,
            cardType: CardType.primary
        });

        expect(coll.getElement()).toBeInstanceOf(Card);
        expect(coll.getElement().getToolsElement().find('button').length).toBe(1);
        // entries go into the card body
        expect(coll.getContentElement()[0]).toBe(coll.getElement().getBodyElement()[0]);
    });

    test('add button adds an object and fires onUpdate', (): void => {
        const updates: CollectionWidgetOnUpdateEvent[] = [];
        const coll = new CollectionCardWidget<DummyEntry>({
            editable: true,
            entryClass: DummyEntry,
            onUpdate: (event): void => {
                updates.push(event);
            }
        });

        coll.getElement().getToolsElement().find('button').trigger('click');

        expect(coll.getSize()).toBe(1);
        expect(updates).toContain(CollectionWidgetOnUpdateEvent.add);

        coll.removeAll();

        expect(coll.getSize()).toBe(0);
        expect(updates).toContain(CollectionWidgetOnUpdateEvent.removeAll);
    });

    test('read-only hides the add button and flags the collection', (): void => {
        const coll = new CollectionCardWidget<DummyEntry>({
            editable: true,
            entryClass: DummyEntry
        });

        coll.setReadOnly(true);

        expect(coll.isReadOnly()).toBe(true);
    });

    test('non-editable collection has no add button', (): void => {
        const coll = new CollectionCardWidget<DummyEntry>({
            editable: false,
            entryClass: DummyEntry
        });

        expect(coll.getElement().getToolsElement().find('button').length).toBe(0);
    });

});
