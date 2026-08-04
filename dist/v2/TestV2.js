"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ButtonClass_1 = require("./Base/Content/Button/ButtonClass");
const ButtonDefault_1 = require("./Base/Content/Button/ButtonDefault");
const CheckBox_1 = require("./Base/Content/Form/CheckBox");
const Form_1 = require("./Base/Content/Form/Form");
const FormGroup_1 = require("./Base/Content/Form/FormGroup");
const FormRow_1 = require("./Base/Content/Form/FormRow");
const Input_1 = require("./Base/Content/Form/Input");
const Radio_1 = require("./Base/Content/Form/Radio");
const Select_1 = require("./Base/Content/Form/Select");
const Switch_1 = require("./Base/Content/Form/Switch");
const Textarea_1 = require("./Base/Content/Form/Textarea");
const MainSidebar_1 = require("./Base/MainSidebar");
const Navbar_1 = require("./Base/Navbar/Navbar");
const Preloader_1 = require("./Base/Preloader");
const SidebarLogo_1 = require("./Base/Sidebar/SidebarLogo");
const Wrapper_1 = require("./Base/Wrapper");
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
