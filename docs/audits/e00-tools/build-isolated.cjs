/* eslint-disable @typescript-eslint/no-require-imports */
// Build the unchanged source in a separate directory, with synthetic environment.
const fs=require('node:fs');
const path=require('node:path');
const {spawn}=require('node:child_process');
const root=path.resolve(__dirname,'../../..');
const dest=path.join(root,'.next-e00-validation');
fs.mkdirSync(dest,{recursive:true});
const files=['app','lib','prisma','public','package.json','package-lock.json','next.config.ts','tsconfig.json','next-env.d.ts','postcss.config.mjs','prisma.config.ts','middleware.ts'];
for(const file of files) fs.cpSync(path.join(root,file),path.join(dest,file),{recursive:true,filter:src=>!path.basename(src).startsWith('.env')});
if(!fs.existsSync(path.join(dest,'node_modules'))) fs.symlinkSync(path.join(root,'node_modules'),path.join(dest,'node_modules'),'junction');
const env={};
for(const [k,v] of Object.entries(process.env)) if(['path','systemroot','windir','temp','tmp','comspec','pathext','appdata','localappdata','userprofile','programfiles','programfiles(x86)'].includes(k.toLowerCase()))env[k]=v;
Object.assign(env,{DATABASE_URL:'postgresql://audit:audit@127.0.0.1:9/audit?connect_timeout=1',DIRECT_URL:'postgresql://audit:audit@127.0.0.1:9/audit?connect_timeout=1',
  NEXT_PUBLIC_SUPABASE_URL:'https://e00.invalid',NEXT_PUBLIC_SUPABASE_ANON_KEY:'synthetic-public-key',NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME:'e00-synthetic',
  NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET:'e00-synthetic',RESERVA_WHATSAPP_ENABLED:'false',NEXT_TELEMETRY_DISABLED:'1',NODE_USE_SYSTEM_CA:'1'});
const args=process.argv.includes('--next-only')?'node node_modules/next/dist/bin/next build'+(process.argv.includes('--webpack')?' --webpack':''):(process.argv.includes('--webpack')?'npm.cmd run build -- --webpack':'npm.cmd run build');
const log=path.join(root,'docs/audits',process.argv.includes('--next-only')?(process.argv.includes('--webpack')?'E00-NEXT-WEBPACK.log':'E00-NEXT-BUILD.log'):(process.argv.includes('--webpack')?'E00-BUILD-WEBPACK.log':'E00-BUILD.log'));
fs.writeFileSync(log,`Isolated directory: .next-e00-validation\nCommand: ${args}\nSynthetic environment; root .env not loaded.\n`);
const child=spawn(args,{cwd:dest,env,shell:true,windowsHide:true});
for(const stream of [child.stdout,child.stderr]) stream.on('data',data=>{fs.appendFileSync(log,data);process.stdout.write(data);});
child.on('close',code=>{fs.appendFileSync(log,`\nExit: ${code}\n`);process.exitCode=code||0;});
