'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const ROOT=path.resolve(__dirname,'..'),reserve=53687091200,peak=104857600;
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
function local(file){const p=path.resolve(ROOT,file);if(!p.startsWith(ROOT+path.sep))throw Error('Outside workspace: '+file);return p;}
function guard(){const s=fs.statfsSync(ROOT),free=s.bavail*s.bsize;if(free-peak<reserve)throw Error('50 GiB reserve would be crossed');return {freeBytes:free,reserveBytes:reserve,peakAdditionalBytes:peak};}
function preserve(file){guard();const src=local(file),dest=local('review/closeout-before/'+file);if(fs.existsSync(src)&&!fs.existsSync(dest)){fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(src,dest);}}
function write(file,value){preserve(file);fs.mkdirSync(path.dirname(local(file)),{recursive:true});fs.writeFileSync(local(file),value);}
function edit(file,fn){const before=fs.readFileSync(local(file),'utf8'),after=fn(before);if(after!==before)write(file,after);}
module.exports={ROOT,local,sha,guard,preserve,write,edit};
