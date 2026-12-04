const fs = require('fs'); //file system: Included in Node.js, Saving PDFs, reading them for download, deleting them
const path = require('path'); //built-in node.js, Building the storage folder path (including inside Docker)
const { markdownToPdf } = require('./src/services/markdownToPdf');

const sample = [
  '# My Test Document',
  '',
  'This is a paragraph with **bold**, *italic*, and `inline code`.',
  '',
  '## A list',
  '',
  '- First item',
  '- Second item',
  '',
  '1. Step one',
  '2. Step two',
  '',
  '## A table',
  '',
  '| Name | Role |',
  '|------|------|',
  '| Asha | Developer |',
  '| Ravi | Designer |',
  '',
  '## A code block',
  '',
  '```js',
  'console.log("Hello PDF");',
  '```',
  '',
  '[Visit Anthropic](https://www.anthropic.com)',
].join('\n');//add in new line after each sentence of line and ' ' mean: blank line

async function main() {
  const pdf = await markdownToPdf(sample);

  fs.mkdirSync(path.join(__dirname, 'storage'), { recursive: true }); //storage is folder and recursive mean don't complain about already exists 
  const out = path.join(__dirname, 'storage', 'test.pdf');// full path ../backend/storage/test.pdf
  fs.writeFileSync(out, pdf);//before write pdf store in memory and after write pdf byte store on disk so we can open, download it 

  console.log(`PDF created: ${out} (${pdf.length} bytes)`);
}

main().catch((err) => {
  console.error('Conversion failed:', err);
});//run and catch error
