"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ActionList_1 = require("./Base/Content/List/ActionList");
const Badge_1 = require("./Base/Content/Badge/Badge");
const DashboardGrid_1 = require("./Base/Content/Dashboard/DashboardGrid");
const StatTile_1 = require("./Base/Content/Dashboard/StatTile");
const Lang_1 = require("./Lang/Lang");
const LangPack_1 = require("./Lang/LangPack");
const BamboooTextsDe_1 = require("./Lang/Texts/BamboooTextsDe");
const ButtonClass_1 = require("./Base/Content/Button/ButtonClass");
const ButtonDefault_1 = require("./Base/Content/Button/ButtonDefault");
const Card_1 = require("./Base/Content/Card/Card");
const CheckBox_1 = require("./Base/Content/Form/CheckBox");
const Form_1 = require("./Base/Content/Form/Form");
const FormGroup_1 = require("./Base/Content/Form/FormGroup");
const FormRow_1 = require("./Base/Content/Form/FormRow");
const Input_1 = require("./Base/Content/Form/Input");
const Radio_1 = require("./Base/Content/Form/Radio");
const Select_1 = require("./Base/Content/Form/Select");
const Switch_1 = require("./Base/Content/Form/Switch");
const Textarea_1 = require("./Base/Content/Form/Textarea");
const DescriptionList_1 = require("./Base/Content/Description/DescriptionList");
const DescriptionListEntry_1 = require("./Base/Content/Description/DescriptionListEntry");
const NavTab_1 = require("./Base/Content/Tab/NavTab");
const Progressbar_1 = require("./Base/Content/Progress/Progressbar");
const StepperLinear_1 = require("./Base/Content/Stepper/StepperLinear");
const KanbanBoard_1 = require("./Base/Content/Kanban/KanbanBoard");
const DialogConfirm_1 = require("./Base/Content/Dialog/DialogConfirm");
const ModalDialog_1 = require("./Base/Modal/ModalDialog");
const Table_1 = require("./Base/Content/Table/Table");
const Td_1 = require("./Base/Content/Table/Td");
const Th_1 = require("./Base/Content/Table/Th");
const Tr_1 = require("./Base/Content/Table/Tr");
const BaseMap_1 = require("./Base/Map/BaseMap");
const TileMapLayer_1 = require("./Base/Map/TileMapLayer");
const MarkerLayer_1 = require("./Base/Map/MarkerLayer");
const RangeFilter_1 = require("./Base/Content/Filter/RangeFilter");
const FilterToolbar_1 = require("./Base/Content/Filter/FilterToolbar");
const PickerInput_1 = require("./Base/Content/Form/PickerInput");
const InfoDialogLink_1 = require("./Base/Content/Dialog/InfoDialogLink");
const DateRangeButton_1 = require("./Base/Content/Form/DateRangeButton");
const CountrySelectMapWidget_1 = require("./Base/Map/CountrySelectMapWidget");
const ContextMenu_1 = require("./Base/Content/ContextMenu/ContextMenu");
const CameraCaptureWidget_1 = require("./Base/Content/Camera/CameraCaptureWidget");
const ImageRegionSelectDialog_1 = require("./Base/Content/Image/ImageRegionSelectDialog");
const PlaceholderInput_1 = require("./Base/Content/Placeholder/PlaceholderInput");
const PlaceholderTextarea_1 = require("./Base/Content/Placeholder/PlaceholderTextarea");
const DropzoneUpload_1 = require("./Base/Content/Upload/DropzoneUpload");
const FormRenderer_1 = require("./Base/Content/Form/FormRenderer");
const FormDialog_1 = require("./Base/Content/Dialog/FormDialog");
const EmptyState_1 = require("./Base/Content/Empty/EmptyState");
const FormDesigner_1 = require("./Base/Content/Form/FormDesigner");
const VtsSchemaForm_1 = require("./Base/Content/Form/VtsSchemaForm");
const Toast_1 = require("./Base/Content/Toast/Toast");
const ImageSelect_1 = require("./Base/Content/Image/ImageSelect");
const ImageDialog_1 = require("./Base/Content/Image/ImageDialog");
const PDFDialog_1 = require("./Base/Content/PDF/PDFDialog");
const ScannerCameraDialog_1 = require("./Base/Content/Scanner/ScannerCameraDialog");
const Timeline_1 = require("./Base/Content/Timeline/Timeline");
const ProgressGroup_1 = require("./Base/Content/Progress/ProgressGroup");
const CardToolButton_1 = require("./Base/Content/Card/CardToolButton");
const DirectChat_1 = require("./Base/Content/DirectChat/DirectChat");
const MainSidebar_1 = require("./Base/MainSidebar");
const Navbar_1 = require("./Base/Navbar/Navbar");
const Preloader_1 = require("./Base/Preloader");
const SidebarLogo_1 = require("./Base/Sidebar/SidebarLogo");
const Wrapper_1 = require("./Base/Wrapper");
// Demo: v2 FormRenderer / FormDialog / EmptyState / Toast -----------------------------------------------------------
const taskRow = jQuery('<div id="demo-form-renderer" class="row" style="max-width: 1100px; margin: 24px auto;"></div>').appendTo('body');
const taskFields = [
    { key: 'note', type: FormRenderer_1.FormFieldSpecType.info, label: 'Bestellung A-7', default: 'Muster GmbH, 120 EUR' },
    { key: 'total', type: FormRenderer_1.FormFieldSpecType.number, label: 'Summe', readOnly: true, default: 120 },
    { key: 'comment', type: FormRenderer_1.FormFieldSpecType.textarea, label: 'Kommentar', required: true, max: 200, help: 'Max. 200 Zeichen' },
    { key: 'urgent', type: FormRenderer_1.FormFieldSpecType.boolean, label: 'Dringend' },
    { key: 'reason', type: FormRenderer_1.FormFieldSpecType.select, label: 'Grund', required: true, visibleIf: { key: 'urgent', equals: true },
        options: [{ value: 'customer', label: 'Kunde' }, { value: 'stock', label: 'Lager' }] },
    { key: 'due', type: FormRenderer_1.FormFieldSpecType.date, label: 'Fällig am' },
    { key: 'files', type: FormRenderer_1.FormFieldSpecType.file, label: 'Anhang', accept: '.pdf,image/*', max: 2 }
];
const taskCard = new Card_1.Card({ title: 'FormRenderer' });
jQuery('<div class="col-md-7"></div>').appendTo(taskRow).append(taskCard.getElement());
const taskForm = new FormRenderer_1.FormRenderer({ fields: taskFields });
taskForm.appendTo(taskCard.getBodyElement());
const taskOut = jQuery('<pre class="small bg-body-tertiary p-2 mt-2" id="demo-form-values"></pre>');
const taskCheck = new ButtonDefault_1.ButtonDefault({ title: 'Prüfen', btnClass: ButtonClass_1.ButtonClass.primary, shape: '' });
taskCheck.appendTo(taskCard.getBodyElement());
taskCheck.setOnClickFn(() => {
    const errors = taskForm.validate();
    taskOut.text(JSON.stringify(errors.length > 0 ? errors : taskForm.getValues(), null, 2));
    if (errors.length === 0) {
        Toast_1.Toast.success('Formular gültig');
    }
});
const taskDialogBtn = new ButtonDefault_1.ButtonDefault({ title: 'Als Dialog', btnClass: ButtonClass_1.ButtonClass.default, shape: '' });
taskDialogBtn.appendTo(taskCard.getBodyElement());
taskDialogBtn.getElement().addClass('ms-2');
taskDialogBtn.setOnClickFn(async () => {
    const values = await new FormDialog_1.FormDialog({
        title: 'Freigabe',
        intro: 'Bitte die Bestellung prüfen.',
        fields: taskFields,
        saveTitle: 'Freigeben',
        validate: (v) => v.comment === 'nein' ? [{ key: 'comment', message: 'Vom Server abgelehnt' }] : []
    }).open();
    taskOut.text(JSON.stringify(values, null, 2));
});
taskOut.appendTo(taskCard.getBodyElement());
const emptyCard = new Card_1.Card({ title: 'EmptyState' });
jQuery('<div class="col-md-5"></div>').appendTo(taskRow).append(emptyCard.getElement());
new EmptyState_1.EmptyState({
    icon: 'fas fa-inbox',
    title: 'Keine Aufgaben',
    text: 'Alles erledigt. Neue Aufgaben erscheinen hier.',
    actionTitle: 'Neu laden',
    action: () => {
        Toast_1.Toast.info('Neu geladen');
    }
}).appendTo(emptyCard.getBodyElement());
// Demo: v2 DashboardGrid / StatTile / ActionList / LangPack -----------------------------------------------------------
Lang_1.Lang.init([
    new LangPack_1.LangPack({ className: 'Lang_EN', langCode: 'en', title: 'English', countryCode: 'US' }),
    new LangPack_1.LangPack({ className: 'Lang_DE', langCode: 'de', title: 'Deutsch', countryCode: 'DE', texts: [BamboooTextsDe_1.BAMBOOO_TEXTS_DE] })
]);
const dashRow = jQuery('<div id="demo-dashboard" style="max-width: 1100px; margin: 24px auto;"></div>').appendTo('body');
const dashBar = jQuery('<div class="d-flex gap-2 mb-2"></div>').appendTo(dashRow);
const dashOut = jQuery('<pre class="small bg-body-tertiary p-2 mt-2" id="demo-dashboard-out"></pre>');
const dashTasks = new ActionList_1.ActionList({ emptyText: 'Keine Aufgaben' });
dashTasks.setItems([
    { id: 't1', title: 'Bestellung C-3 freigeben', subtitle: 'Freigabe', badges: [{ text: 'offen', type: Badge_1.BadgeType.primary }], meta: 'überfällig', metaAlert: true, onClick: () => {
            Toast_1.Toast.info('t1');
        }, actions: [{ title: 'Übernehmen', icon: 'fa-solid fa-hand', iconOnly: true, onClick: () => {
                    Toast_1.Toast.success('übernommen');
                } }] },
    { id: 't2', title: '3 Urlaubstage genehmigen', subtitle: 'Urlaubsantrag', meta: 'heute 14:00' }
]);
const dashTaskCard = new Card_1.Card({ title: 'ActionList' });
dashTasks.appendTo(dashTaskCard.getBodyElement());
const dashGrid = new DashboardGrid_1.DashboardGrid({
    items: [
        { id: 'running', size: DashboardGrid_1.DashboardSize.S, title: 'Running', content: new StatTile_1.StatTile({ label: 'Laufend', value: 42, icon: 'fa-solid fa-gears', trend: { delta: 5, text: 'zu gestern' } }) },
        { id: 'failed', size: DashboardGrid_1.DashboardSize.S, title: 'Failed', content: new StatTile_1.StatTile({ label: 'Fehler', value: 3, icon: 'fa-solid fa-triangle-exclamation', color: 'danger', trend: { delta: 2, good: 'down' } }) },
        { id: 'tasks', size: DashboardGrid_1.DashboardSize.M, title: 'Tasks', content: dashTaskCard }
    ],
    onLayoutChange: (layout) => {
        dashOut.text(JSON.stringify(layout));
    }
});
new ButtonDefault_1.ButtonDefault({ title: 'Edit layout', btnClass: ButtonClass_1.ButtonClass.default }).appendTo(dashBar);
dashBar.find('button').last().on('click', () => {
    dashGrid.setEditable(!dashGrid.isEditable());
});
new ButtonDefault_1.ButtonDefault({ title: 'Deutsch / English', btnClass: ButtonClass_1.ButtonClass.default }).appendTo(dashBar);
dashBar.find('button').last().on('click', () => {
    Lang_1.Lang.use(Lang_1.Lang.i().getCurrentLang()?.getLangCode() === 'de' ? 'Lang_EN' : 'Lang_DE');
    Toast_1.Toast.info(Lang_1.Lang.t('Save'));
});
dashGrid.appendTo(dashRow);
dashOut.text(JSON.stringify(dashGrid.getLayout())).appendTo(dashRow);
// Demo: v2 FormDesigner / VtsSchemaForm ------------------------------------------------------------------------------
const designerRow = jQuery('<div id="demo-form-designer" class="row" style="max-width: 1100px; margin: 24px auto;"></div>').appendTo('body');
const designerCard = new Card_1.Card({ title: 'FormDesigner' });
jQuery('<div class="col-12"></div>').appendTo(designerRow).append(designerCard.getElement());
const designerOut = jQuery('<pre class="small bg-body-tertiary p-2 mt-3" id="demo-form-designer-out" style="max-height: 200px"></pre>');
const designer = new FormDesigner_1.FormDesigner({
    fields: taskFields.slice(2, 5),
    change: (fields) => {
        designerOut.text(JSON.stringify(fields, null, 2));
    }
});
designer.appendTo(designerCard.getBodyElement());
designerOut.text(JSON.stringify(designer.getFields(), null, 2)).appendTo(designerCard.getBodyElement());
const schemaCard = new Card_1.Card({ title: 'VtsSchemaForm' });
jQuery('<div class="col-md-7"></div>').appendTo(designerRow).append(schemaCard.getElement());
const schemaForm = new VtsSchemaForm_1.VtsSchemaForm({
    schema: {
        type: 'object',
        items: {
            url: { type: 'string', description: 'Ziel-URL' },
            method: { type: 'enum', values: { GET: {}, POST: {} } },
            timeout: { type: 'number', optional: true, description: 'ms' },
            verbose: { type: 'boolean' },
            auth: { type: 'object', optional: true, items: { user: { type: 'string' }, token: { type: 'string', optional: true } } },
            headers: { type: 'object2', optional: true, key: { type: 'string' }, value: { type: 'string' } }
        }
    },
    value: { url: 'https://example.org', method: 'POST', verbose: true, headers: { accept: 'json' } }
});
schemaForm.appendTo(schemaCard.getBodyElement());
const schemaOut = jQuery('<pre class="small bg-body-tertiary p-2 mt-2"></pre>');
const schemaRead = new ButtonDefault_1.ButtonDefault({ title: 'Wert lesen', btnClass: ButtonClass_1.ButtonClass.primary, shape: '' });
schemaRead.appendTo(schemaCard.getBodyElement());
schemaRead.setOnClickFn(() => {
    try {
        schemaOut.text(JSON.stringify(schemaForm.getValue(), null, 2));
    }
    catch (e) {
        schemaOut.text(String(e));
    }
});
schemaOut.appendTo(schemaCard.getBodyElement());
new Wrapper_1.Wrapper({
    preloader: new Preloader_1.Preloader({
        image: 'images/icons/icon-100x100.png'
    }),
    navbar: new Navbar_1.Navbar(),
    mainsidebar: new MainSidebar_1.MainSidebar({
        logo: new SidebarLogo_1.SidebarLogo({})
    })
});
// Demo: v2 form controls (Batch 2) ------------------------------------------------------------------------------------
const nameInput = new Input_1.Input({
    type: Input_1.InputType.text,
    placeholder: 'Name'
});
const dateInput = new Input_1.Input({
    type: Input_1.InputType.date,
    typeOptions: {
        date_format: 'YYYY-MM-DD',
        lang: 'de'
    }
});
const roleSelect = new Select_1.Select({
    values: [
        { key: 'admin', value: 'Administrator' },
        { key: 'user', value: 'User' }
    ],
    change: (value) => {
        console.log(`role changed: ${value}`);
    }
});
const notes = new Textarea_1.Textarea({
    placeholder: 'Notes',
    rows: 4
});
const activeSwitch = new Switch_1.Switch({
    label: 'Active',
    change: (value) => {
        console.log(`active: ${value}`);
    }
});
const acceptCheck = new CheckBox_1.CheckBox({
    label: 'Accept terms',
    checked: false
});
const genderMale = new Radio_1.Radio({
    radioName: 'gender',
    radioValue: 'male',
    label: 'Male',
    checked: true
});
const genderFemale = new Radio_1.Radio({
    radioName: 'gender',
    radioValue: 'female',
    label: 'Female'
});
const saveButton = new ButtonDefault_1.ButtonDefault({
    title: 'Save',
    icon: 'fa-save',
    btnClass: ButtonClass_1.ButtonClass.primary,
    click: () => {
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
const demoForm = new Form_1.Form({
    children: [
        new FormRow_1.FormRow({
            children: [
                new FormGroup_1.FormGroup({ label: 'Name', children: [nameInput] }),
                new FormGroup_1.FormGroup({ label: 'Date', children: [dateInput] }),
                new FormGroup_1.FormGroup({ label: 'Role', children: [roleSelect] })
            ]
        }),
        new FormGroup_1.FormGroup({ label: 'Notes', children: [notes] }),
        activeSwitch,
        acceptCheck,
        genderMale,
        genderFemale,
        saveButton
    ]
});
demoForm.appendTo('body');
// Demo: v2 structure widgets (Batch 3) — declarative, fully nested constructors -------------------------------------
const usersCard = new Card_1.Card({
    title: 'Users',
    cardType: Card_1.CardType.primary,
    bodyType: Card_1.CardBodyType.none,
    body: [
        new Table_1.Table({
            striped: true,
            head: new Tr_1.Tr({
                children: [
                    new Th_1.Th({ value: 'Name' }),
                    new Th_1.Th({ value: 'Role' })
                ]
            }),
            body: [
                new Tr_1.Tr({ children: [new Td_1.Td({ value: 'Alice' }), new Td_1.Td({ value: 'Administrator' })] }),
                new Tr_1.Tr({ children: [new Td_1.Td({ value: 'Bob' }), new Td_1.Td({ value: 'User' })] })
            ]
        }),
        new Progressbar_1.Progressbar({
            color: Progressbar_1.ProgressbarColor.blue,
            percent: 70,
            label: 'Loading'
        }),
        new DescriptionList_1.DescriptionList({
            type: DescriptionList_1.DescriptionListType.horizontal,
            entries: [
                { label: 'Status', type: DescriptionListEntry_1.DescriptionListEntryType.col_4_8, content: 'Active' },
                { label: 'Plan', type: DescriptionListEntry_1.DescriptionListEntryType.col_4_8, content: 'Pro' }
            ]
        }),
        new NavTab_1.NavTab({
            tabs: [
                { title: 'Tab A', content: 'Content A' },
                { title: 'Tab B', content: 'Content B' }
            ]
        })
    ]
});
usersCard.appendTo('body');
// Demo: v2 high-level widgets (Batch 4a) — Stepper + Kanban -----------------------------------------------------------
const stepper = new StepperLinear_1.StepperLinear();
stepper.addStep('Account', 1).append('Step 1 — account');
stepper.addStep('Details', 2).append('Step 2 — details');
stepper.addStep('Confirm', 3).append('Step 3 — confirm');
stepper.appendTo('body');
stepper.load();
// Linear steppers advance via the API (next/previous), not by clicking a step.
const stepperNav = jQuery('<div style="margin: 8px 0;"></div>').appendTo('body');
new ButtonDefault_1.ButtonDefault({
    title: 'Zurück',
    btnClass: ButtonClass_1.ButtonClass.default,
    click: () => {
        stepper.previous();
    }
}).appendTo(stepperNav);
new ButtonDefault_1.ButtonDefault({
    title: 'Weiter',
    btnClass: ButtonClass_1.ButtonClass.primary,
    click: () => {
        stepper.next();
    }
}).appendTo(stepperNav);
// Fully declarative: columns and their entries nested through the constructor.
const board = new KanbanBoard_1.KanbanBoard({
    heightPercent: 100,
    cards: [
        {
            title: 'To Do',
            entries: [
                { title: 'Design the API' },
                { title: 'Write the tests' }
            ]
        },
        {
            title: 'Doing',
            entries: [
                { title: 'Port Batch 4' }
            ]
        }
    ]
});
board.appendTo('body');
// Demo: v2 Modal (Batch 4b) — button opens a confirm dialog ---------------------------------------------------------
const modalRow = jQuery('<div style="margin: 8px 0;"></div>').appendTo('body');
new ButtonDefault_1.ButtonDefault({
    title: 'Dialog öffnen',
    icon: 'fa-question-circle',
    btnClass: ButtonClass_1.ButtonClass.info,
    click: () => {
        DialogConfirm_1.DialogConfirm.confirm('demoDialog', ModalDialog_1.ModalDialogType.small, 'Bestätigen', 'Möchtest du wirklich fortfahren?', (_event, dialog) => {
            console.log('Dialog: OK geklickt');
            dialog.hide();
        }, (_event, dialog) => {
            console.log('Dialog: Abbrechen geklickt');
            dialog.hide();
        });
    }
}).appendTo(modalRow);
// Demo: v2 Map (OpenLayers) — fully declarative, layers nested via constructor --------------------------------------
const mapRow = jQuery('<div style="max-width: 960px; margin: 24px auto;"></div>').appendTo('body');
const cities = [
    { name: 'München', lon: 11.582, lat: 48.135 },
    { name: 'Berlin', lon: 13.405, lat: 52.520 },
    { name: 'Hamburg', lon: 9.993, lat: 53.551 }
];
const map = new BaseMap_1.BaseMap({
    height: 400,
    initialCenterLonLat: [11.030, 47.739],
    initialZoom: 4,
    layers: [
        new TileMapLayer_1.TileMapLayer({
            name: 'osm',
            title: 'OpenStreetMap',
            base: true
        }),
        new MarkerLayer_1.MarkerLayer({
            name: 'cities',
            title: 'Cities',
            zIndex: 99,
            coordinate: (c) => [c.lon, c.lat],
            content: (c) => `<strong>${c.name}</strong>`,
            items: cities
        })
    ]
});
map.appendTo(mapRow);
// OL needs a size recalculation once the container is in the DOM.
map.updateSize();
const demoTracks = [
    { name: 'Morning Drive', bpm: 120 },
    { name: 'Night Shift', bpm: 128 },
    { name: 'Overdrive', bpm: 140 },
    { name: 'Slow Burn', bpm: 92 }
];
const filterRow = jQuery('<div style="max-width: 960px; margin: 24px auto;"></div>').appendTo('body');
const resultList = jQuery('<ul class="list-group"></ul>');
const bpmFilter = new RangeFilter_1.RangeFilter({
    label: 'BPM',
    min: 0,
    step: 1,
    placeholderMin: 'min',
    placeholderMax: 'max'
});
const toolbar = new FilterToolbar_1.FilterToolbar({
    searchPlaceholder: 'Filter tracks…',
    search: (item, term) => item.name.toLowerCase().includes(term),
    items: demoTracks,
    clearButtonTitle: 'Reset',
    counterFormat: (visible, total) => `${visible} / ${total} tracks`,
    filters: [
        {
            widget: bpmFilter,
            matches: (item) => bpmFilter.matches(item.bpm),
            bind: (notify) => bpmFilter.setOnChange(notify),
            reset: () => bpmFilter.clear()
        }
    ],
    onChange: (filtered) => {
        resultList.empty();
        for (const track of filtered) {
            jQuery(`<li class="list-group-item d-flex justify-content-between"><span>${track.name}</span><span class="text-muted">${track.bpm} BPM</span></li>`).appendTo(resultList);
        }
    }
});
toolbar.appendTo(filterRow);
resultList.appendTo(filterRow);
const pickerRow = jQuery('<div style="max-width: 320px; margin: 24px auto;"></div>').appendTo('body');
let demoCounter = 0;
const picker = new PickerInput_1.PickerInput({
    name: 'position',
    buttonIcon: 'fa-map-marker-alt',
    buttonTitle: 'Pick a position',
    value: { lat: 47.739, lon: 11.030 },
    format: (v) => v === null ? '-' : `${v.lat.toFixed(3)}, ${v.lon.toFixed(3)}`,
    onRequest: (current, accept) => {
        // A real picker would open a map dialog; here we just nudge the value.
        demoCounter++;
        const base = current ?? { lat: 0, lon: 0 };
        accept({ lat: base.lat + demoCounter, lon: base.lon + demoCounter });
    },
    onChange: (value) => {
        console.log('PickerInput value:', JSON.stringify(value));
    }
});
picker.appendTo(pickerRow);
// Demo: v2 InfoDialogLink — make an element open an info dialog on click --------------------------------------------
const infoRow = jQuery('<div style="max-width: 320px; margin: 24px auto;"></div>').appendTo('body');
const infoIcon = jQuery('<span>Framework info <i class="fa fa-info-circle text-info"></i></span>').appendTo(infoRow);
InfoDialogLink_1.InfoDialogLink.attach(infoIcon, {
    title: 'About bambooo',
    hint: 'Click for more information',
    content: () => '<p>bambooo — an AdminLTE TypeScript framework. This dialog was opened via <code>InfoDialogLink.attach</code>.</p>'
});
// Demo: v2 DateRangeButton — presets + onChange (daterangepicker plugin) --------------------------------------------
const dateRow = jQuery('<div style="max-width: 320px; margin: 24px auto;"></div>').appendTo('body');
new DateRangeButton_1.DateRangeButton({
    label: 'Zeitraum wählen',
    onChange: (start, end) => {
        console.log('DateRange:', start ? start.format('YYYY-MM-DD') : null, '-', end ? end.format('YYYY-MM-DD') : null);
    }
}).appendTo(dateRow);
// Demo: v2 CountrySelectMapWidget — multi-country selection (jsvectormap) --------------------------------------------
const countryRow = jQuery('<div style="max-width: 960px; margin: 24px auto;"></div>').appendTo('body');
const countryMap = new CountrySelectMapWidget_1.CountrySelectMapWidget({
    height: 500,
    selected: ['DE', 'FR'],
    onSelected: (selected) => {
        console.log('Selected countries:', selected.join(', '));
    }
});
countryMap.appendTo(countryRow);
countryMap.update();
// Demo: v2 ContextMenu — right-click a target to open a floating menu ----------------------------------------------
const ctxRow = jQuery('<div style="max-width: 320px; margin: 24px auto;"></div>').appendTo('body');
const ctxTarget = jQuery('<div class="p-4 bg-light border text-center">Rechtsklick für Kontextmenü</div>').appendTo(ctxRow);
new ContextMenu_1.ContextMenu({
    target: ctxTarget,
    items: [
        { label: 'Bearbeiten', icon: 'fa fa-pen', onClick: () => console.log('ContextMenu: edit') },
        { label: 'Duplizieren', icon: 'fa fa-copy', onClick: () => console.log('ContextMenu: duplicate') },
        { divider: true },
        { label: 'Gesperrt', icon: 'fa fa-lock', disabled: true },
        { label: 'Löschen', icon: 'fa fa-trash', onClick: () => console.log('ContextMenu: delete') }
    ]
});
// Demo: v2 CameraCaptureWidget — live webcam + capture-to-File ----------------------------------------------------
const cameraRow = jQuery('<div style="max-width: 520px; margin: 24px auto;"></div>').appendTo('body');
const camera = new CameraCaptureWidget_1.CameraCaptureWidget({
    onCapture: (file) => {
        console.log('Captured:', file.name, file.size, 'bytes');
    }
});
camera.appendTo(cameraRow);
// Opening the camera needs a user gesture + permission; wire it to a button.
const cameraStartBtn = new ButtonDefault_1.ButtonDefault({
    title: 'Kamera starten',
    icon: 'fa-video',
    btnClass: ButtonClass_1.ButtonClass.default
});
cameraStartBtn.appendTo(cameraRow);
cameraStartBtn.setOnClickFn(() => {
    void camera.start();
});
// Demo: v2 ImageRegionSelectDialog — pick a crop region + rotation -------------------------------------------------
const regionRow = jQuery('<div style="max-width: 320px; margin: 24px auto;"></div>').appendTo('body');
// A self-contained sample image (local data URI — no foreign-domain loading).
const sampleImage = 'data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='480' height='320'>" +
    "<rect width='480' height='320' fill='#4b6cb7'/>" +
    "<circle cx='240' cy='160' r='90' fill='#ffd54f'/>" +
    "<text x='240' y='168' font-size='28' text-anchor='middle' fill='#fff'>bambooo</text></svg>");
const regionBtn = new ButtonDefault_1.ButtonDefault({
    title: 'Bild-Region wählen',
    icon: 'fa-crop-alt',
    btnClass: ButtonClass_1.ButtonClass.default
});
regionBtn.appendTo(regionRow);
regionBtn.setOnClickFn(() => {
    const dialog = new ImageRegionSelectDialog_1.ImageRegionSelectDialog({
        imageSrc: sampleImage,
        onConfirm: (result) => {
            console.log('Region:', JSON.stringify(result.region), 'rotation:', result.rotation);
        }
    });
    dialog.show();
});
// Demo: v2 Placeholder family — insert {key} tokens via a picker --------------------------------------------------
const placeholderRow = jQuery('<div style="max-width: 640px; margin: 24px auto;"></div>').appendTo('body');
const placeholderGroups = [
    {
        key: 'customer',
        label: 'Kunde',
        placeholders: [
            { key: 'customer_name', label: 'Name', example: 'Max Mustermann' },
            { key: 'customer_email', label: 'E-Mail', example: 'max@example.com' }
        ]
    },
    {
        key: 'order',
        label: 'Bestellung',
        placeholders: [
            { key: 'order_id', label: 'Nummer', example: '4711' },
            { key: 'order_total', label: 'Summe', example: '€ 99,00' }
        ]
    }
];
jQuery('<label class="form-label">Betreff</label>').appendTo(placeholderRow);
new PlaceholderInput_1.PlaceholderInput({
    groups: placeholderGroups,
    placeholder: 'Betreff mit {customer_name} …'
}).appendTo(placeholderRow);
jQuery('<label class="form-label mt-3">Nachricht</label>').appendTo(placeholderRow);
new PlaceholderTextarea_1.PlaceholderTextarea({
    groups: placeholderGroups,
    placeholder: 'Nachricht …',
    rows: 4,
    charCount: true,
    charCountMax: 160,
    charCountLabel: 'Zeichen'
}).appendTo(placeholderRow);
const uploadRow = jQuery('<div style="max-width: 640px; margin: 24px auto;"></div>').appendTo('body');
new DropzoneUpload_1.DropzoneUpload({
    url: '/upload',
    fileLimit: 3,
    maxFileSizeMB: 25,
    acceptedFiles: 'image/*,.pdf',
    dropHint: 'Dateien hier ablegen oder klicken',
    maxFilesText: 'Max {n} Dateien · bis {size} MB',
    validateResponse: (r) => typeof r === 'object' && r !== null && 'filename' in r,
    onFinish: (files) => {
        console.log('Uploaded:', files.length, 'file(s)');
    }
}).appendTo(uploadRow);
const imageFieldRow = jQuery('<div style="max-width: 640px; margin: 24px auto;"></div>').appendTo('body');
new ImageSelect_1.ImageSelect({
    imageUrl: (value) => `/files/${value}`,
    entries: [
        { name: 'front', description: 'Vorne' },
        { name: 'back', description: 'Hinten' }
    ],
    onRequestImage: (_entry, accept) => {
        const dialog = new ImageDialog_1.ImageDialog({
            upload: {
                url: '/upload',
                validateResponse: (r) => typeof r === 'object' && r !== null && 'fileunid' in r
            },
            extractValue: (r) => r.fileunid,
            onFinish: (value) => accept(value)
        });
        dialog.show();
    },
    onUploadFinish: (entry, value) => {
        console.log('Image set:', entry.getName(), '=', value);
    }
}).appendTo(imageFieldRow);
// Demo: v2 PDFDialog — modal PDF viewer (pdfjs-dist) --------------------------------------------------------------
const pdfRow = jQuery('<div style="max-width: 320px; margin: 24px auto;"></div>').appendTo('body');
const pdfBtn = new ButtonDefault_1.ButtonDefault({
    title: 'PDF öffnen',
    icon: 'fa-file-pdf',
    btnClass: ButtonClass_1.ButtonClass.default
});
pdfBtn.appendTo(pdfRow);
pdfBtn.setOnClickFn(() => {
    const dialog = new PDFDialog_1.PDFDialog({
        // Serve the worker yourself (webpack-includable, no CDN).
        workerSrc: '../node_modules/pdfjs-dist/build/pdf.worker.min.mjs',
        url: '/sample.pdf'
    });
    dialog.show();
});
// Demo: v2 AdminLTE-4 widgets — Timeline, ProgressGroup, CardToolButton, DirectChat -------------------------------
const alteRow = jQuery('<div style="max-width: 640px; margin: 24px auto;"></div>').appendTo('body');
new Timeline_1.Timeline({
    entries: [
        { kind: 'label', label: '10. Feb 2026', color: 'text-bg-danger' },
        { icon: 'fas fa-envelope', iconColor: 'text-bg-primary', time: '12:05', header: 'Support Team hat dir geschrieben', body: 'Ist das Template wirklich kostenlos?', footer: 'vor 2 Min.' },
        { icon: 'fas fa-user', iconColor: 'text-bg-success', header: 'Sarah hat deine Anfrage angenommen' }
    ]
}).appendTo(alteRow);
// ProgressGroup inside a Card with collapse/remove tool buttons.
const statsCard = new Card_1.Card({ title: 'Statistik' });
statsCard.appendTo(alteRow);
statsCard.addToolButton(CardToolButton_1.CardToolAction.collapse, 'Einklappen');
statsCard.addToolButton(CardToolButton_1.CardToolAction.remove, 'Entfernen');
new ProgressGroup_1.ProgressGroup({ label: 'Warenkorb', value: '160/200', percent: 80, color: 'text-bg-primary' }).appendTo(statsCard.getBodyElement());
new ProgressGroup_1.ProgressGroup({ label: 'Kauf abschließen', value: '310/400', percent: 75, color: 'text-bg-danger' }).appendTo(statsCard.getBodyElement());
new DirectChat_1.DirectChat({
    title: 'Direct Chat',
    color: 'primary',
    input: true,
    inputPlaceholder: 'Nachricht …',
    sendLabel: 'Senden',
    messages: [
        { name: 'Alexander', timestamp: '2:00', text: 'Ist das Template wirklich gratis?', side: 'start' },
        { name: 'Sarah', timestamp: '2:05', text: 'Ganz sicher!', side: 'end' }
    ],
    onSend: (text) => {
        console.log('DirectChat send:', text);
    }
}).appendTo(alteRow);
// Demo: v2 ScannerCameraDialog — barcode/QR scanner (barcode-detector + zxing) ------------------------------------
const scanRow = jQuery('<div style="max-width: 320px; margin: 24px auto;"></div>').appendTo('body');
const scanBtn = new ButtonDefault_1.ButtonDefault({
    title: 'Scanner öffnen',
    icon: 'fa-barcode',
    btnClass: ButtonClass_1.ButtonClass.default
});
scanBtn.appendTo(scanRow);
scanBtn.setOnClickFn(() => {
    const dialog = new ScannerCameraDialog_1.ScannerCameraDialog({
        scanner: {
            // Self-hosted WASM for the fallback (no CDN).
            wasmAssetUrl: '../node_modules/zxing-wasm/dist/reader/zxing_reader.wasm',
            showLog: true
        },
        onCodeEvent: (code, format) => {
            console.log('Scanned', format, code);
        }
    });
    dialog.show();
});
