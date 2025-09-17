/** Command-line tool to generate Markov text.
 * 
 * Khim's Magical Text Generator™ - Where random words become art
 * (or at least something hilariously incoherent)
 */

const fs = require('fs');
const axios = require('axios');
const MarkovMachine = require('./markov');
const process = require('process');


/** 
 * Takes boring text and makes it ~fabulous~ 
 * Because who needs coherent sentences anyway?
 */
function generateText(data) {
    let mm = new MarkovMachine(data);
    console.log("✨ Khim's Text Generator says... ✨");
    console.log(mm.makeText());
    console.log("✨ ...mic drop ✨");
}


/** 
 * Reading files like it's 2025 and not 1995
 * Spoiler alert: fs.readFile still looks the same
 */
function makeTextFromFile(path) {
    console.log(`Getting ready to transform "${path}" into pure chaotic poetry...`);
    fs.readFile(path, 'utf8', (err, data) => {
        if (err) {
            console.error(`Well that's embarrassing... couldn't read ${path}: ${err}`);
            console.error("Did you forget how to type a filename? It happens to the best of us.");
            process.exit(1);
        }
        generateText(data);
    });
}

/**
 * swiping text from the internet because why write your own?
 * The beauty of modern laziness, by yours truly - Khim
 */
async function makeTextFromURL(url) {
    console.log(`Stealing content from ${url}... I mean, ethically borrowing...`);
    try {
        const response = await axios.get(url);
        generateText(response.data);
    } catch (err) {
        console.error(`Epic fail! Couldn't fetch ${url}: ${err}`);
        console.error("Is your internet working? Are you sure that URL exists? Life is full of questions.");
        process.exit(1);
    }
}

// If you can't follow these instructions, I can't help you
if (process.argv.length !== 4) {
    console.error('USAGE: node makeText.js [file/url] [path]');
    console.error('EXAMPLE: node makeText.js file mytext.txt');
    console.error('EXAMPLE: node makeText.js url http://www.somewebsite.com/text');
    console.error('Seriously, it\'s not that complicated...');
    process.exit(1);
}

const method = process.argv[2].toLowerCase();
const path = process.argv[3];

// Decision time! What kind of chaos are we creating today?
if (method === 'file') {
    makeTextFromFile(path);
} else if (method === 'url') {
    makeTextFromURL(path);
} else {
    console.error('Invalid method. Use "file" or "url"');
    console.error('Did you typo? Maybe you need more coffee? Same.');
    process.exit(1);
}

// Khim was here 🔥