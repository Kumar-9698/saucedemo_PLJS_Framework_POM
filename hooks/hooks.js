import {test} from '@playwright/test';
import { logger } from '../utils/loggerUtils';
import {config} from '../config/envConfig.js'

//beforAll
//beforeEach
//afterAll
//afterEach

test.beforeAll(async()=>{
   // console.log('Execution Started');
    logger('Execution Started');
})

test.beforeEach(async({page})=>{
    console.log('Launching the URL');
   // await page.goto('https://www.saucedemo.com/');
   await page.goto(config.baseUrl);
})

test.afterEach(async({page}, testInfo)=>{
    if(testInfo.status !=testInfo.expectedStatus){
        await page.screenshot({
            path: `screenshots/${testInfo.title}.png`
        })
    }
})

test.afterAll(async()=>{
    console.log('test Completed');
})