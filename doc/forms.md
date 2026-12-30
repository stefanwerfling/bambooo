# Forms (v2): validation, FormRenderer, FormDialog, FormDesigner, VtsSchemaForm, FileInput, EmptyState, Toast

> Recorded in the repository while Synaipse is not connected — to be transferred to Synaipse (project `bambooo`)
> later.

All components are generic (no application specific types) and exported with the `2` suffix from `src/index.ts`.
Texts given to them (labels, help, messages, info texts) are always inserted as **text**, never parsed as HTML.

## Field validation (`FormGroup`, `Input`, `Textarea`)

| API | Purpose |
|---|---|
| `new FormGroup({label, required, help})` | `required` shows a `*` behind the label, `help` a `.form-text` below the control |
| `setError(message)` / `clearError()` / `getError()` | Bootstrap 5 `is-invalid` on the controls of the group + `.invalid-feedback` message |
| `setRequired(bool)` / `isRequired()`, `setHelp(text)` | marker and help text later on |
| `Input` / `Textarea`: option `change`, `setChangeFn(fn\|null)` | called on every edit (`input` and `change` events) with the current value |
| `Input.getInputElement()` | the native `<input>` (also for the input-group variant) |

## `FileInput`

Plain `<input type="file" class="form-control">`, no upload: `getFiles(): File[]`, `clear()`, `setChangeFn(files => …)`.
Options `accept` (extensions, `type/*`, exact MIME types), `multiple`, `maxSize` (bytes per file), `maxFiles`.
`validate(files?)` returns the first problem as text or `null`; `isAccepted(file)`.

## `FormRenderer`

Renders a form from a field spec (`FormFieldSpec[]`), one `FormGroup` per field (`data-key` attribute).

| Type | Widget | Value in `getValues()` |
|---|---|---|
| `text`, `user` | Input | string |
| `textarea` | Textarea | string |
| `number` | Input number (`min`/`max` attributes) | number (a non-numeric text stays a string → `validate()` reports it) |
| `boolean` | Switch (label beside it) | boolean (always present) |
| `date` | native date input | Unix ms, UTC midnight |
| `datetime` | native `datetime-local` | Unix ms, local time |
| `select` | Select with an empty first option | string |
| `multiselect` | Multiple (select2 when loaded) | string[] |
| `file` | FileInput (`accept`, `maxSize`, `max` = file count) | File[] |
| `info` | bold label + text of `default` | — (display only) |

- Field options: `key` (`a.b` builds nested objects in the values), `label`, `help`, `placeholder`, `required`,
  `default` (date: Unix ms or ISO string), `options` `[{value, label}]`, `min`/`max` (number value, text length,
  list/file count, date ms), `pattern` (RegExp source), `readOnly`, `visibleIf: {key, equals}` (compares with an
  earlier field, JSON equality).
- Hidden fields (`visibleIf`) are left out of `getValues()` and not checked; empty fields and empty lists are left out.
- Read-only fields always show their `default`; `setValues()` does not change them.
- `validate()` checks the visible fields (required, number, length, pattern, count, files, date range), shows the
  errors and returns them as `{key, message}[]`.
- `setErrors(errors)` shows errors of a server: known keys at the field, key `''` and unknown keys in an alert above
  the form. `clearErrors()`.
- `setValues(values)`, `setFields(fields)` (renders again), `setReadOnly(bool)`, `getGroup(key)`,
  `setChangeFn((values, key) => …)`; editing a field clears its error and re-evaluates the conditions.
- Static helpers: `getPath` / `setPath` (dotted keys; `__proto__`, `prototype`, `constructor` are ignored),
  `toDateInput`, `toDateTimeInput`.

The field types match the form spec of flowtree (`FormSpec`), so a task form maps 1:1.

## `FormDialog`

`ModalDialog` with a `FormRenderer`:

```ts
const values = await new FormDialog({
    title: 'Approve',
    intro: 'Check the order',                 // plain text above the form
    fields: fields,
    values: initial,
    saveTitle: 'Approve',
    validate: async(v) => server.check(v)     // {key, message}[]; errors keep the dialog open
}).open();                                    // values, or null when closed
```

Save runs `FormRenderer.validate()` first, then `validate` (a thrown error is shown as a form error). The dialog is
removed from the DOM when it closes (`destroyOnClose: false` keeps it). `getForm()` returns the renderer.

## `FormDesigner`

Editor of a field spec (the input of `FormRenderer`): field list (select, move up / down, remove), "Add field" with a
type, the properties of the selected field and a live preview (a `FormRenderer`).

```ts
const designer = new FormDesigner({
    fields: spec,                         // copied
    types: ['text', 'textarea', 'select'], // offered types, default all
    preview: true,                        // default
    change: (fields) => save(fields)      // after every change, a copy
});
designer.getFields();                     // copy
designer.validate();                      // {index, key, message}[]
```

- Properties by type: help, placeholder, required, read-only, default (switch / number / select / text), min / max
  (length, value or count), pattern, options (value + label rows), accept / max size (file), condition `visibleIf`
  (an earlier field and a value: JSON like `true`, `3`, `"x"`, else the text).
- Changing the type drops the properties the new type has not (and the default); unknown properties of a field stay.
- `FormDesigner.check(fields)` (static) reports: invalid or duplicate keys (letters, digits, `_`, `-`, dotted paths),
  empty labels, selects without options, empty / duplicate option values, min > max, invalid patterns, conditions
  on a missing or later field. The problems are shown above the editor and marked in the list.
- `addField(type)`, `removeField(i)`, `moveField(i, ±1)`, `setProp(i, prop, value)` (`undefined` / `''` removes it),
  `select(i)`, `getSelected()`, `getPreview()`, `setChangeFn()`, `setReadOnly()`.

## `VtsSchemaForm`

Form generated from a vts schema description (`Schema.describe()` JSON) of an object, e.g. the config schema of a
workflow entry:

```ts
const form = new VtsSchemaForm({schema: description, value: config, readOnly: false});
form.getValue();   // the object; throws an Error naming the field path on invalid input
form.setRaw(true); // "Edit as JSON" (also offered as a switch, rawSwitch: false hides it)
```

| Description | Field |
|---|---|
| `string`, `number` | Input (empty: unset when optional, `''` for a required string) |
| `boolean` | Switch; optional → select with "not set" |
| `enum`, `equal` | Select (numeric enum values stay numbers) |
| `object` with items | nested fields (line on the left) |
| `or` of `null` and string / number | input, empty = `null` |
| everything else (array, `object2`, unions, unknown) | JSON textarea |

Keys of the value the schema does not know are kept. Without an object schema the whole value is edited as JSON.
The parts are exported too (`SchemaFieldFactory`, `SchemaField*`, `SchemaJson`, type `SchemaDescription`) for own
layouts. Texts: option `texts` (`noSchema`, `noFields`, `raw`, `notObject`).

## `EmptyState`

`new EmptyState({icon: 'fas fa-inbox', title, text, actionTitle, action})` — centered placeholder for empty lists;
`setIcon` / `setTitle` / `setText` / `setAction(title, fn|null)`.

## `Toast`

Static toast service on sweetalert2 (same defaults as `BasePage._toast`), usable outside of a page:
`Toast.success(title, text?)`, `error`, `warning`, `info`, `show(icon, title, text?)`, `Toast.configure(options)`.

## Preview

`npm run preview:build`, then open `test-preview/index.html`: sections "FormRenderer" / "EmptyState" and "FormDesigner" / "VtsSchemaForm" at the top.
