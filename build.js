const fs=require('fs');
fs.rmSync('www',{recursive:true,force:true});fs.mkdirSync('www');
for(const f of['style.css','script.js'])fs.copyFileSync(f,'www/'+f);
fs.copyFileSync('node_modules/three/build/three.min.js','www/three.min.js');
fs.writeFileSync('www/index.html',fs.readFileSync('index.html','utf8').replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','three.min.js'));
