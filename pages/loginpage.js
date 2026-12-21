import{waitForElement} from '../utils/waitUtil.js';
import { BaseClass } from './baseclass.js';

export class LoginPage extends BaseClass{

    constructor(page) {
        //console.log(1)
        super(page)     //const base = new baseClass(page)  super(page) calls the constructor of BaseClass and passes it the Playwright page object.
        this.page = page;
        this.userInput = page.getByPlaceholder("Username");
        this.password = page.getByPlaceholder("Password");
        this.loginbutton = page.locator('//input[@id="login-button"]');
    }
    //methodName(){
    //console.log('2')
    // }
    async navigate(){
        await this.page.goto('/');
    }

    async login(username, password) {
        await waitForElement(this.userInput);
        //await this.userInput.fill(username);
        await this.filltext(this.userInput,username);
        await this.filltext(this.password,password);
        //await this.loginBtn.click();
        await this.ClickElement(this.loginbutton);
    }
}
