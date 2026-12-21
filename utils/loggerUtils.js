import fs  from 'fs'
export function logger(message){

    //mkdirSync - creates new directory
    //recursive - to avoid confilct during folder creation - if folder / file already exists - uplods latest content in the existing file

fs.mkdirSync('logs', {recursive:true});

    const time = new Date().toLocaleDateString();

    const msg = `${time} - ${message}`;

    console.log(msg);

   fs.appendFileSync('logs/execution.log', msg + '\n');


    //fs - fileSystem
    //appendFileSync - to create a file and store the message
}