// Rasteriza el emblema circular del logo PUCP (viewBox 0..60) en blanco y negro: disco negro, carabela/estrella/olas blancas
const fs=require('fs');const {chromium}=require('playwright');
const [src,dst]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:1200}});
let s=fs.readFileSync(src,'utf8').replace(/width="183" height="60" viewBox="0 0 183 60"/,'width="1200" height="1200" viewBox="0.9 0.6 58.4 58.4"').replace(/#042354/g,'#000').replace(/fill="white"/g,'fill="#fff"');
await p.setContent(`<body style="margin:0">${s}</body>`);
await p.screenshot({path:dst,omitBackground:true,clip:{x:0,y:0,width:1200,height:1200}});await b.close()})();
