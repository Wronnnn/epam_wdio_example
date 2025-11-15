
import { DashboardPage, DoctorsPage } from "./../po";

const dashboardPage = new DashboardPage();
const doctorsPage = new DoctorsPage();

describe("Doctors page", () => {
    beforeEach(async () => {
        await dashboardPage.open();
    })

    it("Check page title" , async () => {
        const title = await browser.getTitle();
        console.log(title);

        await expect(browser).toHaveTitle("Appointment Planner - Syncfusion Angular Components Showcase App");
    })

    it("Open modal window for adding a new doctor", async () => {
        // const doctorsLinkButton = await $("div[routerlink='/doctors']");
        // await doctorsLinkButton.click();

        await dashboardPage.sideMenu.item("doctors").click();

        await doctorsPage.doctorListHeader.addNewDoctorBtn.click();


        const addDoctorDialog = await $("ejs-dialog[id='dialog_757320498_0']")
        await doctorsPage.addDoctorModal.rootEl.waitForDisplayed({
            timeout: 1000,
            reverse: false,
            timeOutMsg: "'New Doctor' dialog windows doesnt exists'",
            interval: 100
        })

    })

    it("Add a new doctor", async () => {

        await dashboardPage.sideMenu.item("doctors").click();

        await doctorsPage.doctorListHeader.addNewDoctorBtn.click();

        const addDoctorDialog = await $("ejs-dialog[id='dialog_757320498_0']");

        await doctorsPage.addDoctorModal.input("name").setValue("Gregory House");

        await $("label[for='patientCheckMale']").click();

        await doctorsPage.addDoctorModal.input("phone").setValue("9998887777");

        await doctorsPage.addDoctorModal.input("email").setValue("example@gamil.com");

        await $("div[aria-labelledby='Specialization_hidden']").click();

        // const popup = await $("input[id='Specialization_popup']");

        //
        // const children = await popup.$$("/*");
        //
        // // console.log(pop);
        //
        // console.log("LOGGING ALL CHILDREN");
        //
        // for (const x of children) {
        //     const name = await x.getTagName();
        //     const value = await x.getText();
        //     console.log(name + ' ' + value);
        // }

        await doctorsPage.addDoctorModal.input("email").setValue("Some education");

        await doctorsPage.addDoctorModal.input("email").setValue("Some designation");

        await doctorsPage.addDoctorModal.saveBtn.click();

        await expect(doctorsPage.addDoctorModal.rootEl).not.toBeDisabled();

        // await $("//div[@class='specialist-display']/div/div");

        // const name = await $("//div[@class='specialist-display']/div/div/div[@class='specialist-detail']/[text()='Gregory House']").getText();

        // chaiExpect(name).to.be.equal("Gregory House");

        // await ().toEqual("Gregory House");

    })
})