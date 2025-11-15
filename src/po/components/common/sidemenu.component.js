import {BaseComponent} from "./base.component";

export class SideMenuComponent extends BaseComponent {

    constructor() {
        super("#plannerSiderBar");
    }

    get name() {
        return this.rootEl.$(".name");
    }

    item(param){
        const selectors = {
            dashboard: "div[routerlink='/dashboard']",
            schedule: "div[routerlink='/calendar']",
            doctors: "div[routerlink='/doctors']"
        };
        return this.rootEl.$(`${selectors[param.toLowerCase()]}`)
    }
}