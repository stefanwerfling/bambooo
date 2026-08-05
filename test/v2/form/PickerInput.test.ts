import {TypedValueInput} from '../../../src/v2/Base/Content/Form/TypedValueInput';
import {PickerInput} from '../../../src/v2/Base/Content/Form/PickerInput';

/**
 * A demo typed value.
 */
type LatLon = {lat: number; lon: number};

/**
 * TypedValueInput
 */
describe('TypedValueInput', (): void => {

    test('renders a read-only input inside an input-group with the name on the input', (): void => {
        const tv = new TypedValueInput<LatLon>({name: 'pos'});
        const el = tv.getElement();

        expect(el.hasClass('input-group')).toBe(true);
        expect(el.find('input').attr('readonly')).toBeDefined();
        expect(el.find('input').attr('name')).toBe('pos');
        expect(el.attr('name')).toBeUndefined(); // not on the root group
    });

    test('object value: display via format, getValue JSON, getTypedValue typed', (): void => {
        const tv = new TypedValueInput<LatLon>({
            value: {lat: 1, lon: 2},
            format: (v): string => v === null ? '-' : `${v.lat},${v.lon}`
        });

        expect(tv.getElement().find('input').val()).toBe('1,2');
        expect(tv.getValue()).toBe('{"lat":1,"lon":2}');
        expect(tv.getTypedValue()).toEqual({lat: 1, lon: 2});
    });

    test('string value is parsed as JSON; null clears; onChange fires', (): void => {
        const seen: (LatLon|null)[] = [];
        const tv = new TypedValueInput<LatLon>({
            onChange: (v): void => {
                seen.push(v);
            }
        });

        tv.setValue('{"lat":5,"lon":6}');
        expect(tv.getTypedValue()).toEqual({lat: 5, lon: 6});

        tv.setValue(null);
        expect(tv.getTypedValue()).toBeNull();
        expect(tv.getElement().find('input').val()).toBe('-');
        expect(seen).toEqual([{lat: 5, lon: 6}, null]);
    });

    test('invalid JSON string becomes null', (): void => {
        const tv = new TypedValueInput<LatLon>();
        tv.setValue('{not json');
        expect(tv.getTypedValue()).toBeNull();
    });

});

/**
 * PickerInput
 */
describe('PickerInput', (): void => {

    test('button click routes current value through the picker and accepts a new one', (): void => {
        let requestedCurrent: LatLon|null = {lat: 0, lon: 0};

        const pi = new PickerInput<LatLon>({
            value: {lat: 10, lon: 20},
            format: (v): string => v === null ? '-' : `${v.lat}/${v.lon}`,
            onRequest: (current, accept): void => {
                requestedCurrent = current;
                accept({lat: 30, lon: 40});
            }
        });

        expect(pi.getElement().find('button').length).toBe(1);

        pi.getButtonElement().trigger('click');

        expect(requestedCurrent).toEqual({lat: 10, lon: 20}); // picker saw the old value
        expect(pi.getTypedValue()).toEqual({lat: 30, lon: 40}); // and applied the new one
        expect(pi.getElement().find('input').val()).toBe('30/40');
    });

    test('readOnly disables the button and blocks the picker', (): void => {
        let called = false;
        const pi = new PickerInput<LatLon>({
            readOnly: true,
            onRequest: (): void => {
                called = true;
            }
        });

        expect(pi.getButtonElement().prop('disabled')).toBe(true);

        pi.getButtonElement().trigger('click');
        expect(called).toBe(false);

        pi.setReadOnly(false);
        pi.getButtonElement().trigger('click');
        expect(called).toBe(true);
    });

});
