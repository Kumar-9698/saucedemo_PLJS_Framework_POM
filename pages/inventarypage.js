import { BaseClass } from './baseclass.js';

export class InventoryPage extends BaseClass {
    constructor(page) {
        //console.log(1)
        super(page)
        this.page = page;
        this.openMenu = page.getByText("Open Menu");
        this.dynamiccatalog = page.getByText("Dynamic Catalog");
        this.slider = page.getByText("Slider");
        this.print = page.getByText("Dynamic Catalog - Slider");
        this.logout = page.getByText("Logout");

    }
    //methodName(){
    //console.log('2')
    // }
    // async InventoryPage() {
    //     await this.menu.click();
    //     await this.dynamiccatalog.click();
    //     await this.slider.click();
    //     let slider= await this.print.textContent();
    //     console.log(slider);
    //     await this.page.goBack();
    //     await this.menu.click();
    //     await this.logout.click();
    // }

    async menu(){
        // await this.openMenu.click();
        await this.ClickElement(this.openMenu);

    }

    async catalog(){
        // await this.dynamiccatalog.click();
        await this.ClickElement(this.dynamiccatalog);
    
    }

    async slide(){
        // await this.slider.click();
        await this.ClickElement(this.slider);
        let slider=await this.getText(this.print);
        // let slider=await this.print.textContent();
        console.log(slider);
    }

    async back(){
        await this.page.goBack();
        

    }

    // async about(){
    //     await this.about().click();
    // }
    async logOut(){
        // await this.logout.click();
        await this.ClickElement(this.logout);        

    }

}
