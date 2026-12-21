import dotenv from 'dotenv';
// import dotenv is a refernce name - from dotenv is a library
const environment = process.env.ENV || 'qa';  // or operator || is used to give condition if ENV is not defined load qa

// ENV = staging
dotenv.config({
  //  path : `.env.qa`
    path : `.env.${environment}`
})

export const config = {
    baseUrl : process.env.Base_URL ,
    user_Name: process.env.USER_NAME,
    passwd: process.env.PASSWORD

}

//import {config} from '../config/envConfig.js'    - add this line in hooks
//config.baseURL