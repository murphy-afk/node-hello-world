import chalk from 'chalk';
import fs from 'fs';

const user = process.argv[2];

const date = new Date();

const newLog = `${user !== undefined ? user : 'anon'} - ${date} \n`;

const logs = fs.readFileSync('logs.txt', 'utf-8');

fs.writeFileSync('logs.txt', (logs + newLog));

console.log(chalk.bgGreenBright(`Hello ${user !== undefined ? user : 'Boolean'}`));
