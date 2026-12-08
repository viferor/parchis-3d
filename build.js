const fs=require('fs');
fs.rmSync('www',{recursive:true,force:true});fs.mkdirSync('www');
for(const f of['style.css','script.js'])fs.copyFileSync(f,'www/'+f);
fs.copyFileSync('node_modules/three/build/three.min.js','www/three.min.js');
fs.copyFileSync('node_modules/cannon/build/cannon.min.js','www/cannon.min.js');
fs.writeFileSync('www/index.html',fs.readFileSync('index.html','utf8').replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','three.min.js').replace('https://cdn.jsdelivr.net/npm/cannon@0.6.2/build/cannon.min.js','cannon.min.js').replace('Versión web (prueba)',process.env.BN?'Versión 1.'+process.env.BN+' (build '+process.env.BN+')':'Versión web (prueba)'));
