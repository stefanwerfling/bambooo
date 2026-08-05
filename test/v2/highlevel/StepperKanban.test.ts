import {CardType} from '../../../src/v2/Base/Content/Card/Card';
import {KanbanBoard} from '../../../src/v2/Base/Content/Kanban/KanbanBoard';
import {StepperLinear} from '../../../src/v2/Base/Content/Stepper/StepperLinear';

/**
 * StepperLinear
 */
describe('StepperLinear', (): void => {

    test('renders the bs-stepper skeleton', (): void => {
        const stepper = new StepperLinear();

        expect(stepper.getElement().hasClass('bs-stepper')).toBe(true);
        expect(stepper.getElement().hasClass('linear')).toBe(true);
        expect(stepper.getElement().children('.bs-stepper-header').length).toBe(1);
        expect(stepper.getElement().children('.bs-stepper-content').length).toBe(1);
    });

    test('addStep adds a step head + content and a divider between steps', (): void => {
        const stepper = new StepperLinear();

        const first = stepper.addStep('One', 1);

        expect(first.hasClass('content')).toBe(true);
        expect(stepper.getElement().find('.bs-stepper-header .step').length).toBe(1);
        expect(stepper.getElement().find('.bs-stepper-content .content').length).toBe(1);
        expect(stepper.getElement().find('.bs-stepper-label').first().text()).toBe('One');

        stepper.addStep('Two', 2);

        expect(stepper.getElement().find('.bs-stepper-header .step').length).toBe(2);
        expect(stepper.getElement().find('.bs-stepper-header .line').length).toBe(1);
    });

});

/**
 * Kanban
 */
describe('Kanban', (): void => {

    test('board renders a container and creates row cards', (): void => {
        const board = new KanbanBoard();

        expect(board.getElement().hasClass('kanban')).toBe(true);
        expect(board.getElement().find('.container-fluid').length).toBe(1);

        const card = board.createKanbanCard('To Do');

        expect(card.getElement().hasClass('card')).toBe(true);
        // Kanban columns share the board's horizontal flex row equally.
        expect(card.getElement().hasClass('flex-fill')).toBe(true);
        expect(card.getTitleElement().text()).toBe('To Do');
    });

    test('kanban card entries are outlined cards', (): void => {
        const board = new KanbanBoard();
        const card = board.createKanbanCard('Doing', CardType.info);
        const entry = card.createEntry('Task 1');

        expect(entry.getElement().hasClass('card-outline')).toBe(true);
        expect(entry.getTitleElement().text()).toBe('Task 1');
        expect(card.getBodyElement().find('.card').length).toBe(1);
    });

});
