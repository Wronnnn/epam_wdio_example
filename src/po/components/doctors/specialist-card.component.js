import {BasePage} from "../../pages/base.page";

export class SpecialistCardComponent extends BasePage{

    get name(){
        return this.rootEl.$("");
    }
}