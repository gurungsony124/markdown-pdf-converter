const {marked} = require('marked');
const puppeteer = require('puppeteer');

// CSS that controls how the PDF looks
// code: gray highlight behind text, pre: preformatted, a :link, 
const STYLES = `
  body { font-family: Helvetica, Arial, sans-serif; line-height: 1.6; color: #222; }
  h1, h2, h3 { margin-top: 1.2em; }
  table { border-collapse: collapse; width: 100%; margin: 1em 0; }
  th, td { border: 1px solid #999; padding: 6px 10px; text-align: left; }
  th { background: #f0f0f0; }
  code { background: #f4f4f4; padding: 2px 5px; border-radius: 3px; font-family: monospace; }
  pre { background: #f4f4f4; padding: 12px; border-radius: 4px; overflow-x: auto; }
  pre code { background: none; padding: 0; }
  img { max-width: 100%; }
  a { color: #2563eb; }
`;

async function markdownToPdf(markdown){
  const body = marked.parse(markdown);//convert markdown to html
  
  //wrap in full web page
   const html = `<!DOCTYPE html>
   <html>
    <head><meta charset="utf-8"><style>${STYLES}</style></head>
    <body>${body}</body>
   </html>`;

   let browser;
   try{
    //launch starts hidden browser and --no-sandbox mean turn off chromium security feature
    browser = await puppeteer.launch({args: [`--no-sandbox`]});
    const page = await browser.newPage();
    await page.setJavaScriptEnabled(false);//don't run any javaScript on this page;

    await page.setContent(html, { waitUntil: 'load' });//wait until the load , after loaded then display
    const pdf = await page.pdf({
     format: 'A4',
     printBackground: true,
     margin: { top: '20mm', bottom: '20mm', left: '15mm', right: '15mm' },
    });
    return Buffer.from(pdf);//send raw file data instead of saving from memory 
  }
  finally{
    if(browser) await browser.close();//run the finnaly part even if an error happened in try.
  }
} 
module.export = {markdownToPdf};
