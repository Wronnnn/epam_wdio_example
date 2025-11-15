import {BaseComponent} from "../common/base.component";

export class AddDoctorComponent extends BaseComponent {

    constructor(rootSelector) {
        super(".new-doctor-dialog");
    }

    get saveBtn(){
        return this.rootEl.$("//*[text() = 'Save']")
    }

    /**
     * @param name {'name' | 'phone' | 'email' | 'education' | 'designation'}
     * @returns {ChainablePromiseElement}
     */

    input(name){
        const selectors = {
            name: "input[name='Name']",
            phone: "input[id='DoctorMobile']",
            email: "input[name='Email']",
            education: "input[name='Education']",
            designation: "input[name='Designation']"
        }

        return this.rootEl.$(selectors[name.toLowerCase()]);
    }

}