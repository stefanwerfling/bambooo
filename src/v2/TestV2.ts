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
import {Table} from './Base/Content/Table/Table';
import {Td} from './Base/Content/Table/Td';
import {Th} from './Base/Content/Table/Th';
import {Tr} from './Base/Content/Table/Tr';
import {MainSidebar} from './Base/MainSidebar';
import {Navbar} from './Base/Navbar/Navbar';
import {Preloader} from './Base/Preloader';
import {SidebarLogo} from './Base/Sidebar/SidebarLogo';
import {Wrapper} from './Base/Wrapper';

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

// Demo: v2 structure widgets (Batch 3) --------------------------------------------------------------------------------

const card = new Card({
    title: 'Users',
    cardType: CardType.primary,
    bodyType: CardBodyType.none
});

// Table with a header row and two data rows
const table = new Table({striped: true});

new Tr({
    children: [
        new Th({value: 'Name'}),
        new Th({value: 'Role'})
    ]
}).appendTo(table.getThead());

for (const user of [{name: 'Alice', role: 'Administrator'}, {name: 'Bob', role: 'User'}]) {
    new Tr({
        children: [
            new Td({value: user.name}),
            new Td({value: user.role})
        ]
    }).appendTo(table.getTbody());
}

table.appendTo(card.getBodyElement());

// Progressbar
new Progressbar({
    color: ProgressbarColor.blue,
    percent: 70,
    label: 'Loading'
}).appendTo(card.getBodyElement());

// Description list
const descriptionList = new DescriptionList({type: DescriptionListType.horizontal});
const statusEntry = descriptionList.createEntry(DescriptionListEntryType.col_4_8);
statusEntry.setLabel('Status');
statusEntry.getElement().append('Active');
descriptionList.appendTo(card.getBodyElement());

// Nav tabs
const navTab = new NavTab();
navTab.addTab('Tab A').body.append('Content A');
navTab.addTab('Tab B').body.append('Content B');
navTab.appendTo(card.getBodyElement());

card.appendTo('body');
