import { waitForElement } from "../utils/waitUtil";

export class BaseClass{
    constructor(page){
        this.page = page;
    }

    async ClickElement(locator){
        await waitForElement(locator)
        await locator.click();
    
    }
    async filltext(locator,value){
        await waitForElement(locator)
        await locator.fill(value);
    }

    async getText(locator){
        await waitForElement(locator)
        return await locator.textContent();
    }
}