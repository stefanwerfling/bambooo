import {ActionList} from './Base/Content/List/ActionList';
import {BadgeType} from './Base/Content/Badge/Badge';
import {DashboardGrid, DashboardSize} from './Base/Content/Dashboard/DashboardGrid';
import {StatTile} from './Base/Content/Dashboard/StatTile';
import {Lang} from './Lang/Lang';
import {LangPack} from './Lang/LangPack';
import {BAMBOOO_TEXTS_DE} from './Lang/Texts/BamboooTextsDe';
import {ButtonClass} from './Base/Content/Button/ButtonClass';
import {ButtonDefault} from './Base/Content/Button/ButtonDefault';
import {Card, CardBodyType, CardType} from './Base/Content/Card/Card';
import {CheckBox} from './Base/Content/Form/CheckBox';
import {Form} from './Base/Content/Form/Form';
import {FormGroup} from './Base/Content/Form/FormGroup';
import {FormRow} from './Base/Content/Form/FormRow';
import {Input, InputType} from './Base/Content/Form/Input';
import {Radio} from './Base/Content/Form/Radio';
import {Select} from './Base/Content/Form/Select';
import {Switch} from './Base/Content/Form/Switch';
import {Textarea} from './Base/Content/Form/Textarea';
import {DescriptionList, DescriptionListType} from './Base/Content/Description/DescriptionList';
import {DescriptionListEntryType} from './Base/Content/Description/DescriptionListEntry';
import {NavTab} from './Base/Content/Tab/NavTab';
import {Progressbar, ProgressbarColor} from './Base/Content/Progress/Progressbar';
import {StepperLinear} from './Base/Content/Stepper/StepperLinear';
import {KanbanBoard} from './Base/Content/Kanban/KanbanBoard';
import {DialogConfirm} from './Base/Content/Dialog/DialogConfirm';
import {ModalDialogType} from './Base/Modal/ModalDialog';
import {Table} from './Base/Content/Table/Table';
import {Td} from './Base/Content/Table/Td';
import {Th} from './Base/Content/Table/Th';
import {Tr} from './Base/Content/Table/Tr';
import {BaseMap} from './Base/Map/BaseMap';
import {TileMapLayer} from './Base/Map/TileMapLayer';
import {MarkerLayer} from './Base/Map/MarkerLayer';
import {RangeFilter} from './Base/Content/Filter/RangeFilter';
import {FilterToolbar} from './Base/Content/Filter/FilterToolbar';
import {PickerInput} from './Base/Content/Form/PickerInput';
import {InfoDialogLink} from './Base/Content/Dialog/InfoDialogLink';
import {DateRangeButton} from './Base/Content/Form/DateRangeButton';
import {CountrySelectMapWidget} from './Base/Map/CountrySelectMapWidget';
import {ContextMenu} from './Base/Content/ContextMenu/ContextMenu';
import {CameraCaptureWidget} from './Base/Content/Camera/CameraCaptureWidget';
import {ImageRegionSelectDialog} from './Base/Content/Image/ImageRegionSelectDialog';
import {PlaceholderInput} from './Base/Content/Placeholder/PlaceholderInput';
import {PlaceholderTextarea} from './Base/Content/Placeholder/PlaceholderTextarea';
import {PlaceholderGroup} from './Base/Content/Placeholder/PlaceholderPickerDialog';
import {DropzoneUpload} from './Base/Content/Upload/DropzoneUpload';
import {FormRenderer, FormFieldSpec, FormFieldSpecType} from './Base/Content/Form/FormRenderer';
import {FormDialog} from './Base/Content/Dialog/FormDialog';
import {EmptyState} from './Base/Content/Empty/EmptyState';
import {FormDesigner} from './Base/Content/Form/FormDesigner';
import {VtsSchemaForm} from './Base/Content/Form/VtsSchemaForm';
import {Toast} from './Base/Content/Toast/Toast';
import {ImageSelect} from './Base/Content/Image/ImageSelect';
import {ImageDialog} from './Base/Content/Image/ImageDialog';
import {PDFDialog} from './Base/Content/PDF/PDFDialog';
import {ScannerCameraDialog} from './Base/Content/Scanner/ScannerCameraDialog';
import {Timeline} from './Base/Content/Timeline/Timeline';
import {ProgressGroup} from './Base/Content/Progress/ProgressGroup';
import {CardToolAction} from './Base/Content/Card/CardToolButton';
import {DirectChat} from './Base/Content/DirectChat/DirectChat';
import {MainSidebar} from './Base/MainSidebar';
import {Navbar} from './Base/Navbar/Navbar';
import {Preloader} from './Base/Preloader';
import {SidebarLogo} from './Base/Sidebar/SidebarLogo';
import {Wrapper} from './Base/Wrapper';

// Demo: v2 FormRenderer / FormDialog / EmptyState / Toast -----------------------------------------------------------

const taskRow = jQuery('<div id="demo-form-renderer" class="row" style="max-width: 1100px; margin: 24px auto;"></div>').appendTo('body');
const taskFields: FormFieldSpec[] = [
    {key: 'note', type: FormFieldSpecType.info, label: 'Bestellung A-7', default: 'Muster GmbH, 120 EUR'},
    {key: 'total', type: FormFieldSpecType.number, label: 'Summe', readOnly: true, default: 120},
    {key: 'comment', type: FormFieldSpecType.textarea, label: 'Kommentar', required: true, max: 200, help: 'Max. 200 Zeichen'},
    {key: 'urgent', type: FormFieldSpecType.boolean, label: 'Dringend'},
    {key: 'reason', type: FormFieldSpecType.select, label: 'Grund', required: true, visibleIf: {key: 'urgent', equals: true},
        options: [{value: 'customer', label: 'Kunde'}, {value: 'stock', label: 'Lager'}]},
    {key: 'due', type: FormFieldSpecType.date, label: 'Fällig am'},
    {key: 'files', type: FormFieldSpecType.file, label: 'Anhang', accept: '.pdf,image/*', max: 2}
];

const taskCard = new Card({title: 'FormRenderer'});
jQuery('<div class="col-md-7"></div>').appendTo(taskRow).append(taskCard.getElement());

const taskForm = new FormRenderer({fields: taskFields});
taskForm.appendTo(taskCard.getBodyElement());

const taskOut = jQuery('<pre class="small bg-body-tertiary p-2 mt-2" id="demo-form-values"></pre>');

const taskCheck = new ButtonDefault({title: 'Prüfen', btnClass: ButtonClass.primary, shape: ''});
taskCheck.appendTo(taskCard.getBodyElement());
taskCheck.setOnClickFn((): void => {
    const errors = taskForm.validate();

    taskOut.text(JSON.stringify(errors.length > 0 ? errors : taskForm.getValues(), null, 2));

    if (errors.length === 0) {
        Toast.success('Formular gültig');
    }
});

const taskDialogBtn = new ButtonDefault({title: 'Als Dialog', btnClass: ButtonClass.default, shape: ''});
taskDialogBtn.appendTo(taskCard.getBodyElement());
taskDialogBtn.getElement().addClass('ms-2');
taskDialogBtn.setOnClickFn(async(): Promise<void> => {
    const values = await new FormDialog({
        title: 'Freigabe',
        intro: 'Bitte die Bestellung prüfen.',
        fields: taskFields,
        saveTitle: 'Freigeben',
        validate: (v: Record<string, unknown>) => v.comment === 'nein' ? [{key: 'comment', message: 'Vom Server abgelehnt'}] : []
    }).open();

    taskOut.text(JSON.stringify(values, null, 2));
});

taskOut.appendTo(taskCard.getBodyElement());

const emptyCard = new Card({title: 'EmptyState'});
jQuery('<div class="col-md-5"></div>').appendTo(taskRow).append(emptyCard.getElement());
new EmptyState({
    icon: 'fas fa-inbox',
    title: 'Keine Aufgaben',
    text: 'Alles erledigt. Neue Aufgaben erscheinen hier.',
    actionTitle: 'Neu laden',
    action: (): void => {
        Toast.info('Neu geladen');
    }
}).appendTo(emptyCard.getBodyElement());

// Demo: v2 DashboardGrid / StatTile / ActionList / LangPack -----------------------------------------------------------

Lang.init([
    new LangPack({className: 'Lang_EN', langCode: 'en', title: 'English', countryCode: 'US'}),
    new LangPack({className: 'Lang_DE', langCode: 'de', title: 'Deutsch', countryCode: 'DE', texts: [BAMBOOO_TEXTS_DE]})
]);

const dashRow = jQuery('<div id="demo-dashboard" style="max-width: 1100px; margin: 24px auto;"></div>').appendTo('body');
const dashBar = jQuery('<div class="d-flex gap-2 mb-2"></div>').appendTo(dashRow);
const dashOut = jQuery('<pre class="small bg-body-tertiary p-2 mt-2" id="demo-dashboard-out"></pre>');
const dashTasks = new ActionList({emptyText: 'Keine Aufgaben'});

dashTasks.setItems([
    {id: 't1', title: 'Bestellung C-3 freigeben', subtitle: 'Freigabe', badges: [{text: 'offen', type: BadgeType.primary}], meta: 'überfällig', metaAlert: true, onClick: (): void => {
        Toast.info('t1');
    }, actions: [{title: 'Übernehmen', icon: 'fa-solid fa-hand', iconOnly: true, onClick: (): void => {
        Toast.success('übernommen');
    }}]},
    {id: 't2', title: '3 Urlaubstage genehmigen', subtitle: 'Urlaubsantrag', meta: 'heute 14:00'}
]);

const dashTaskCard = new Card({title: 'ActionList'});
dashTasks.appendTo(dashTaskCard.getBodyElement());

const dashGrid = new DashboardGrid({
    items: [
        {id: 'running', size: DashboardSize.S, title: 'Running', content: new StatTile({label: 'Laufend', value: 42, icon: 'fa-solid fa-gears', trend: {delta: 5, text: 'zu gestern'}})},
        {id: 'failed', size: DashboardSize.S, title: 'Failed', content: new StatTile({label: 'Fehler', value: 3, icon: 'fa-solid fa-triangle-exclamation', color: 'danger', trend: {delta: 2, good: 'down'}})},
        {id: 'tasks', size: DashboardSize.M, title: 'Tasks', content: dashTaskCard}
    ],
    onLayoutChange: (layout): void => {
        dashOut.text(JSON.stringify(layout));
    }
});

new ButtonDefault({title: 'Edit layout', btnClass: ButtonClass.default}).appendTo(dashBar);
dashBar.find('button').last().on('click', (): void => {
    dashGrid.setEditable(!dashGrid.isEditable());
});
new ButtonDefault({title: 'Deutsch / English', btnClass: ButtonClass.default}).appendTo(dashBar);
dashBar.find('button').last().on('click', (): void => {
    Lang.use(Lang.i().getCurrentLang()?.getLangCode() === 'de' ? 'Lang_EN' : 'Lang_DE');
    Toast.info(Lang.t('Save'));
});
dashGrid.appendTo(dashRow);
dashOut.text(JSON.stringify(dashGrid.getLayout())).appendTo(dashRow);

// Demo: v2 FormDesigner / VtsSchemaForm ------------------------------------------------------------------------------

const designerRow = jQuery('<div id="demo-form-designer" class="row" style="max-width: 1100px; margin: 24px auto;"></div>').appendTo('body');
const designerCard = new Card({title: 'FormDesigner'});
jQuery('<div class="col-12"></div>').appendTo(designerRow).append(designerCard.getElement());

const designerOut = jQuery('<pre class="small bg-body-tertiary p-2 mt-3" id="demo-form-designer-out" style="max-height: 200px"></pre>');
const designer = new FormDesigner({
    fields: taskFields.slice(2, 5),
    change: (fields: FormFieldSpec[]): void => {
        designerOut.text(JSON.stringify(fields, null, 2));
    }
});
designer.appendTo(designerCard.getBodyElement());
designerOut.text(JSON.stringify(designer.getFields(), null, 2)).appendTo(designerCard.getBodyElement());

const schemaCard = new Card({title: 'VtsSchemaForm'});
jQuery('<div class="col-md-7"></div>').appendTo(designerRow).append(schemaCard.getElement());

const schemaForm = new VtsSchemaForm({
    schema: {
        type: 'object',
        items: {
            url: {type: 'string', description: 'Ziel-URL'},
            method: {type: 'enum', values: {GET: {}, POST: {}}},
            timeout: {type: 'number', optional: true, description: 'ms'},
            verbose: {type: 'boolean'},
            auth: {type: 'object', optional: true, items: {user: {type: 'string'}, token: {type: 'string', optional: true}}},
            headers: {type: 'object2', optional: true, key: {type: 'string'}, value: {type: 'string'}}
        }
    },
    value: {url: 'https://example.org', method: 'POST', verbose: true, headers: {accept: 'json'}}
});
schemaForm.appendTo(schemaCard.getBodyElement());

const schemaOut = jQuery('<pre class="small bg-body-tertiary p-2 mt-2"></pre>');
const schemaRead = new ButtonDefault({title: 'Wert lesen', btnClass: ButtonClass.primary, shape: ''});
schemaRead.appendTo(schemaCard.getBodyElement());
schemaRead.setOnClickFn((): void => {
    try {
        schemaOut.text(JSON.stringify(schemaForm.getValue(), null, 2));
    } catch (e) {
        schemaOut.text(String(e));
    }
});
schemaOut.appendTo(schemaCard.getBodyElement());


new Wrapper({
    preloader: new Preloader({
        image: 'images/icons/icon-100x100.png'
    }),
    navbar: new Navbar(),
    mainsidebar: new MainSidebar({
        logo: new SidebarLogo({

        })
    })
});

// Demo: v2 form controls (Batch 2) ------------------------------------------------------------------------------------

const nameInput = new Input({
    type: InputType.text,
    placeholder: 'Name'
});

const dateInput = new Input({
    type: InputType.date,
    typeOptions: {
        date_format: 'YYYY-MM-DD',
        lang: 'de'
    }
});

const roleSelect = new Select({
    values: [
        {key: 'admin', value: 'Administrator'},
        {key: 'user', value: 'User'}
    ],
    change: (value: string): void => {
        console.log(`role changed: ${value}`);
    }
});

const notes = new Textarea({
    placeholder: 'Notes',
    rows: 4
});

const activeSwitch = new Switch({
    label: 'Active',
    change: (value: boolean): void => {
        console.log(`active: ${value}`);
    }
});

const acceptCheck = new CheckBox({
    label: 'Accept terms',
    checked: false
});

const genderMale = new Radio({
    radioName: 'gender',
    radioValue: 'male',
    label: 'Male',
    checked: true
});

const genderFemale = new Radio({
    radioName: 'gender',
    radioValue: 'female',
    label: 'Female'
});

const saveButton = new ButtonDefault({
    title: 'Save',
    icon: 'fa-save',
    btnClass: ButtonClass.primary,
    click: (): void => {
        console.log('save', {
            name: nameInput.getValue(),
            date: dateInput.getValue(),
            role: roleSelect.getSelectedValue(),
            notes: notes.getValue(),
            active: activeSwitch.isEnable(),
            accept: acceptCheck.isChecked(),
            male: genderMale.isChecked(),
            female: genderFemale.isChecked()
        });
    }
});

const demoForm = new Form({
    children: [
        new FormRow({
            children: [
                new FormGroup({label: 'Name', children: [nameInput]}),
                new FormGroup({label: 'Date', children: [dateInput]}),
                new FormGroup({label: 'Role', children: [roleSelect]})
            ]
        }),
        new FormGroup({label: 'Notes', children: [notes]}),
        activeSwitch,
        acceptCheck,
        genderMale,
        genderFemale,
        saveButton
    ]
});

demoForm.appendTo('body');

// Demo: v2 structure widgets (Batch 3) — declarative, fully nested constructors -------------------------------------

const usersCard = new Card({
    title: 'Users',
    cardType: CardType.primary,
    bodyType: CardBodyType.none,
    body: [
        new Table({
            striped: true,
            head: new Tr({
                children: [
                    new Th({value: 'Name'}),
                    new Th({value: 'Role'})
                ]
            }),
            body: [
                new Tr({children: [new Td({value: 'Alice'}), new Td({value: 'Administrator'})]}),
                new Tr({children: [new Td({value: 'Bob'}), new Td({value: 'User'})]})
            ]
        }),
        new Progressbar({
            color: ProgressbarColor.blue,
            percent: 70,
            label: 'Loading'
        }),
        new DescriptionList({
            type: DescriptionListType.horizontal,
            entries: [
                {label: 'Status', type: DescriptionListEntryType.col_4_8, content: 'Active'},
                {label: 'Plan', type: DescriptionListEntryType.col_4_8, content: 'Pro'}
            ]
        }),
        new NavTab({
            tabs: [
                {title: 'Tab A', content: 'Content A'},
                {title: 'Tab B', content: 'Content B'}
            ]
        })
    ]
});

usersCard.appendTo('body');

// Demo: v2 high-level widgets (Batch 4a) — Stepper + Kanban -----------------------------------------------------------

const stepper = new StepperLinear();
stepper.addStep('Account', 1).append('Step 1 — account');
stepper.addStep('Details', 2).append('Step 2 — details');
stepper.addStep('Confirm', 3).append('Step 3 — confirm');
stepper.appendTo('body');
stepper.load();

// Linear steppers advance via the API (next/previous), not by clicking a step.
const stepperNav = jQuery('<div style="margin: 8px 0;"></div>').appendTo('body');

new ButtonDefault({
    title: 'Zurück',
    btnClass: ButtonClass.default,
    click: (): void => {
        stepper.previous();
    }
}).appendTo(stepperNav);

new ButtonDefault({
    title: 'Weiter',
    btnClass: ButtonClass.primary,
    click: (): void => {
        stepper.next();
    }
}).appendTo(stepperNav);

// Fully declarative: columns and their entries nested through the constructor.
const board = new KanbanBoard({
    heightPercent: 100,
    cards: [
        {
            title: 'To Do',
            entries: [
                {title: 'Design the API'},
                {title: 'Write the tests'}
            ]
        },
        {
            title: 'Doing',
            entries: [
                {title: 'Port Batch 4'}
            ]
        }
    ]
});

board.appendTo('body');

// Demo: v2 Modal (Batch 4b) — button opens a confirm dialog ---------------------------------------------------------

const modalRow = jQuery('<div style="margin: 8px 0;"></div>').appendTo('body');

new ButtonDefault({
    title: 'Dialog öffnen',
    icon: 'fa-question-circle',
    btnClass: ButtonClass.info,
    click: (): void => {
        DialogConfirm.confirm(
            'demoDialog',
            ModalDialogType.small,
            'Bestätigen',
            'Möchtest du wirklich fortfahren?',
            (_event, dialog): void => {
                console.log('Dialog: OK geklickt');
                dialog.hide();
            },
            (_event, dialog): void => {
                console.log('Dialog: Abbrechen geklickt');
                dialog.hide();
            }
        );
    }
}).appendTo(modalRow);

// Demo: v2 Map (OpenLayers) — fully declarative, layers nested via constructor --------------------------------------

const mapRow = jQuery('<div style="max-width: 960px; margin: 24px auto;"></div>').appendTo('body');

type City = {name: string; lon: number; lat: number};

const cities: City[] = [
    {name: 'München', lon: 11.582, lat: 48.135},
    {name: 'Berlin', lon: 13.405, lat: 52.520},
    {name: 'Hamburg', lon: 9.993, lat: 53.551}
];

const map = new BaseMap({
    height: 400,
    initialCenterLonLat: [11.030, 47.739],
    initialZoom: 4,
    layers: [
        new TileMapLayer({
            name: 'osm',
            title: 'OpenStreetMap',
            base: true
        }),
        new MarkerLayer<City>({
            name: 'cities',
            title: 'Cities',
            zIndex: 99,
            coordinate: (c): number[] => [c.lon, c.lat],
            content: (c): string => `<strong>${c.name}</strong>`,
            items: cities
        })
    ]
});

map.appendTo(mapRow);

// OL needs a size recalculation once the container is in the DOM.
map.updateSize();

// Demo: v2 FilterToolbar + RangeFilter — declarative, domain supplied by callbacks ---------------------------------

type DemoTrack = {name: string; bpm: number};

const demoTracks: DemoTrack[] = [
    {name: 'Morning Drive', bpm: 120},
    {name: 'Night Shift', bpm: 128},
    {name: 'Overdrive', bpm: 140},
    {name: 'Slow Burn', bpm: 92}
];

const filterRow = jQuery('<div style="max-width: 960px; margin: 24px auto;"></div>').appendTo('body');
const resultList = jQuery('<ul class="list-group"></ul>');

const bpmFilter = new RangeFilter({
    label: 'BPM',
    min: 0,
    step: 1,
    placeholderMin: 'min',
    placeholderMax: 'max'
});

const toolbar = new FilterToolbar<DemoTrack>({
    searchPlaceholder: 'Filter tracks…',
    search: (item, term): boolean => item.name.toLowerCase().includes(term),
    items: demoTracks,
    clearButtonTitle: 'Reset',
    counterFormat: (visible, total): string => `${visible} / ${total} tracks`,
    filters: [
        {
            widget: bpmFilter,
            matches: (item): boolean => bpmFilter.matches(item.bpm),
            bind: (notify): void => bpmFilter.setOnChange(notify),
            reset: (): void => bpmFilter.clear()
        }
    ],
    onChange: (filtered): void => {
        resultList.empty();

        for (const track of filtered) {
            jQuery(`<li class="list-group-item d-flex justify-content-between"><span>${track.name}</span><span class="text-muted">${track.bpm} BPM</span></li>`).appendTo(resultList);
        }
    }
});

toolbar.appendTo(filterRow);
resultList.appendTo(filterRow);

// Demo: v2 PickerInput — read-only typed display + picker button ----------------------------------------------------

type LatLon = {lat: number; lon: number};

const pickerRow = jQuery('<div style="max-width: 320px; margin: 24px auto;"></div>').appendTo('body');

let demoCounter = 0;

const picker = new PickerInput<LatLon>({
    name: 'position',
    buttonIcon: 'fa-map-marker-alt',
    buttonTitle: 'Pick a position',
    value: {lat: 47.739, lon: 11.030},
    format: (v): string => v === null ? '-' : `${v.lat.toFixed(3)}, ${v.lon.toFixed(3)}`,
    onRequest: (current, accept): void => {
        // A real picker would open a map dialog; here we just nudge the value.
        demoCounter++;
        const base = current ?? {lat: 0, lon: 0};
        accept({lat: base.lat + demoCounter, lon: base.lon + demoCounter});
    },
    onChange: (value): void => {
        console.log('PickerInput value:', JSON.stringify(value));
    }
});

picker.appendTo(pickerRow);

// Demo: v2 InfoDialogLink — make an element open an info dialog on click --------------------------------------------

const infoRow = jQuery('<div style="max-width: 320px; margin: 24px auto;"></div>').appendTo('body');
const infoIcon = jQuery('<span>Framework info <i class="fa fa-info-circle text-info"></i></span>').appendTo(infoRow);

InfoDialogLink.attach(infoIcon, {
    title: 'About bambooo',
    hint: 'Click for more information',
    content: (): string => '<p>bambooo — an AdminLTE TypeScript framework. This dialog was opened via <code>InfoDialogLink.attach</code>.</p>'
});

// Demo: v2 DateRangeButton — presets + onChange (daterangepicker plugin) --------------------------------------------

const dateRow = jQuery('<div style="max-width: 320px; margin: 24px auto;"></div>').appendTo('body');

new DateRangeButton({
    label: 'Zeitraum wählen',
    onChange: (start, end): void => {
        console.log('DateRange:', start ? start.format('YYYY-MM-DD') : null, '-', end ? end.format('YYYY-MM-DD') : null);
    }
}).appendTo(dateRow);

// Demo: v2 CountrySelectMapWidget — multi-country selection (jsvectormap) --------------------------------------------

const countryRow = jQuery('<div style="max-width: 960px; margin: 24px auto;"></div>').appendTo('body');

const countryMap = new CountrySelectMapWidget({
    height: 500,
    selected: ['DE', 'FR'],
    onSelected: (selected): void => {
        console.log('Selected countries:', selected.join(', '));
    }
});

countryMap.appendTo(countryRow);
countryMap.update();

// Demo: v2 ContextMenu — right-click a target to open a floating menu ----------------------------------------------

const ctxRow = jQuery('<div style="max-width: 320px; margin: 24px auto;"></div>').appendTo('body');
const ctxTarget = jQuery('<div class="p-4 bg-light border text-center">Rechtsklick für Kontextmenü</div>').appendTo(ctxRow);

new ContextMenu({
    target: ctxTarget,
    items: [
        {label: 'Bearbeiten', icon: 'fa fa-pen', onClick: (): void => console.log('ContextMenu: edit')},
        {label: 'Duplizieren', icon: 'fa fa-copy', onClick: (): void => console.log('ContextMenu: duplicate')},
        {divider: true},
        {label: 'Gesperrt', icon: 'fa fa-lock', disabled: true},
        {label: 'Löschen', icon: 'fa fa-trash', onClick: (): void => console.log('ContextMenu: delete')}
    ]
});

// Demo: v2 CameraCaptureWidget — live webcam + capture-to-File ----------------------------------------------------

const cameraRow = jQuery('<div style="max-width: 520px; margin: 24px auto;"></div>').appendTo('body');

const camera = new CameraCaptureWidget({
    onCapture: (file): void => {
        console.log('Captured:', file.name, file.size, 'bytes');
    }
});

camera.appendTo(cameraRow);

// Opening the camera needs a user gesture + permission; wire it to a button.
const cameraStartBtn = new ButtonDefault({
    title: 'Kamera starten',
    icon: 'fa-video',
    btnClass: ButtonClass.default
});
cameraStartBtn.appendTo(cameraRow);
cameraStartBtn.setOnClickFn((): void => {
    void camera.start();
});

// Demo: v2 ImageRegionSelectDialog — pick a crop region + rotation -------------------------------------------------

const regionRow = jQuery('<div style="max-width: 320px; margin: 24px auto;"></div>').appendTo('body');

// A self-contained sample image (local data URI — no foreign-domain loading).
const sampleImage = 'data:image/svg+xml,' + encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='480' height='320'>" +
    "<rect width='480' height='320' fill='#4b6cb7'/>" +
    "<circle cx='240' cy='160' r='90' fill='#ffd54f'/>" +
    "<text x='240' y='168' font-size='28' text-anchor='middle' fill='#fff'>bambooo</text></svg>"
);

const regionBtn = new ButtonDefault({
    title: 'Bild-Region wählen',
    icon: 'fa-crop-alt',
    btnClass: ButtonClass.default
});
regionBtn.appendTo(regionRow);
regionBtn.setOnClickFn((): void => {
    const dialog = new ImageRegionSelectDialog({
        imageSrc: sampleImage,
        onConfirm: (result): void => {
            console.log('Region:', JSON.stringify(result.region), 'rotation:', result.rotation);
        }
    });

    dialog.show();
});

// Demo: v2 Placeholder family — insert {key} tokens via a picker --------------------------------------------------

const placeholderRow = jQuery('<div style="max-width: 640px; margin: 24px auto;"></div>').appendTo('body');

const placeholderGroups: PlaceholderGroup[] = [
    {
        key: 'customer',
        label: 'Kunde',
        placeholders: [
            {key: 'customer_name', label: 'Name', example: 'Max Mustermann'},
            {key: 'customer_email', label: 'E-Mail', example: 'max@example.com'}
        ]
    },
    {
        key: 'order',
        label: 'Bestellung',
        placeholders: [
            {key: 'order_id', label: 'Nummer', example: '4711'},
            {key: 'order_total', label: 'Summe', example: '€ 99,00'}
        ]
    }
];

jQuery('<label class="form-label">Betreff</label>').appendTo(placeholderRow);
new PlaceholderInput({
    groups: placeholderGroups,
    placeholder: 'Betreff mit {customer_name} …'
}).appendTo(placeholderRow);

jQuery('<label class="form-label mt-3">Nachricht</label>').appendTo(placeholderRow);
new PlaceholderTextarea({
    groups: placeholderGroups,
    placeholder: 'Nachricht …',
    rows: 4,
    charCount: true,
    charCountMax: 160,
    charCountLabel: 'Zeichen'
}).appendTo(placeholderRow);

// Demo: v2 DropzoneUpload — drag-drop uploader (dropzone) ---------------------------------------------------------

type UploadResp = {filename: string};

const uploadRow = jQuery('<div style="max-width: 640px; margin: 24px auto;"></div>').appendTo('body');

new DropzoneUpload<UploadResp>({
    url: '/upload',
    fileLimit: 3,
    maxFileSizeMB: 25,
    acceptedFiles: 'image/*,.pdf',
    dropHint: 'Dateien hier ablegen oder klicken',
    maxFilesText: 'Max {n} Dateien · bis {size} MB',
    validateResponse: (r): r is UploadResp => typeof r === 'object' && r !== null && 'filename' in r,
    onFinish: (files): void => {
        console.log('Uploaded:', files.length, 'file(s)');
    }
}).appendTo(uploadRow);

// Demo: v2 Image-field family — ImageSelect wired to ImageDialog (upload/camera) ----------------------------------

type FileResp = {fileunid: string};

const imageFieldRow = jQuery('<div style="max-width: 640px; margin: 24px auto;"></div>').appendTo('body');

new ImageSelect({
    imageUrl: (value): string => `/files/${value}`,
    entries: [
        {name: 'front', description: 'Vorne'},
        {name: 'back', description: 'Hinten'}
    ],
    onRequestImage: (_entry, accept): void => {
        const dialog = new ImageDialog<FileResp>({
            upload: {
                url: '/upload',
                validateResponse: (r): r is FileResp => typeof r === 'object' && r !== null && 'fileunid' in r
            },
            extractValue: (r): string => r.fileunid,
            onFinish: (value): void => accept(value)
        });

        dialog.show();
    },
    onUploadFinish: (entry, value): void => {
        console.log('Image set:', entry.getName(), '=', value);
    }
}).appendTo(imageFieldRow);

// Demo: v2 PDFDialog — modal PDF viewer (pdfjs-dist) --------------------------------------------------------------

const pdfRow = jQuery('<div style="max-width: 320px; margin: 24px auto;"></div>').appendTo('body');

const pdfBtn = new ButtonDefault({
    title: 'PDF öffnen',
    icon: 'fa-file-pdf',
    btnClass: ButtonClass.default
});
pdfBtn.appendTo(pdfRow);
pdfBtn.setOnClickFn((): void => {
    const dialog = new PDFDialog({
        // Serve the worker yourself (webpack-includable, no CDN).
        workerSrc: '../node_modules/pdfjs-dist/build/pdf.worker.min.mjs',
        url: '/sample.pdf'
    });

    dialog.show();
});

// Demo: v2 AdminLTE-4 widgets — Timeline, ProgressGroup, CardToolButton, DirectChat -------------------------------

const alteRow = jQuery('<div style="max-width: 640px; margin: 24px auto;"></div>').appendTo('body');

new Timeline({
    entries: [
        {kind: 'label', label: '10. Feb 2026', color: 'text-bg-danger'},
        {icon: 'fas fa-envelope', iconColor: 'text-bg-primary', time: '12:05', header: 'Support Team hat dir geschrieben', body: 'Ist das Template wirklich kostenlos?', footer: 'vor 2 Min.'},
        {icon: 'fas fa-user', iconColor: 'text-bg-success', header: 'Sarah hat deine Anfrage angenommen'}
    ]
}).appendTo(alteRow);

// ProgressGroup inside a Card with collapse/remove tool buttons.
const statsCard = new Card({title: 'Statistik'});
statsCard.appendTo(alteRow);
statsCard.addToolButton(CardToolAction.collapse, 'Einklappen');
statsCard.addToolButton(CardToolAction.remove, 'Entfernen');
new ProgressGroup({label: 'Warenkorb', value: '160/200', percent: 80, color: 'text-bg-primary'}).appendTo(statsCard.getBodyElement());
new ProgressGroup({label: 'Kauf abschließen', value: '310/400', percent: 75, color: 'text-bg-danger'}).appendTo(statsCard.getBodyElement());

new DirectChat({
    title: 'Direct Chat',
    color: 'primary',
    input: true,
    inputPlaceholder: 'Nachricht …',
    sendLabel: 'Senden',
    messages: [
        {name: 'Alexander', timestamp: '2:00', text: 'Ist das Template wirklich gratis?', side: 'start'},
        {name: 'Sarah', timestamp: '2:05', text: 'Ganz sicher!', side: 'end'}
    ],
    onSend: (text): void => {
        console.log('DirectChat send:', text);
    }
}).appendTo(alteRow);

// Demo: v2 ScannerCameraDialog — barcode/QR scanner (barcode-detector + zxing) ------------------------------------

const scanRow = jQuery('<div style="max-width: 320px; margin: 24px auto;"></div>').appendTo('body');

const scanBtn = new ButtonDefault({
    title: 'Scanner öffnen',
    icon: 'fa-barcode',
    btnClass: ButtonClass.default
});
scanBtn.appendTo(scanRow);
scanBtn.setOnClickFn((): void => {
    const dialog = new ScannerCameraDialog({
        scanner: {
            // Self-hosted WASM for the fallback (no CDN).
            wasmAssetUrl: '../node_modules/zxing-wasm/dist/reader/zxing_reader.wasm',
            showLog: true
        },
        onCodeEvent: (code, format): void => {
            console.log('Scanned', format, code);
        }
    });

    dialog.show();
});

