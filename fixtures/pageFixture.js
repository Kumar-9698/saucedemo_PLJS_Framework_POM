import {test as base} from '@playwright/test';
import { LoginPage } from '../pages/loginpage';
import { InventoryPage } from '../pages/inventarypage';

export const test = base.extend({  //base.extend({...}) creates a customized version of Playwright’s test.
    loginPage : async({page},use) =>{
       await use(new LoginPage(page));  //new LoginPage(page) creates your page object and gives it the browser page.
    },
    inventoryPage : async({page},use) =>{
        await use(new InventoryPage(page));
    }
    
})
