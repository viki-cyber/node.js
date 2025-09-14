const fs = require('fs');
try{
const data= fs.readFileSync('.vscode/data.txt', 'utf-8');
console.log(data);
console.log('hello, this file is successfully read');
}catch(err) {
  console.error('Error reading file:', err.message);
}