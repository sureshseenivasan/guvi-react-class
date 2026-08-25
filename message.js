const fs = require('fs');


fs.writeFile('message.txt', 'Node.js file exercise complete!', (err) => {
    if (err) throw err;
    console.log('Print a success message after writing to the file');
});