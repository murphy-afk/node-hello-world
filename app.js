import chalk from 'chalk'

const user = process.argv[2];

console.log(chalk.bgGreenBright(`Hello ${user !== undefined ? user : 'Boolean'}`));
