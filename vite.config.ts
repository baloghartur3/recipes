import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export default defineConfig({plugins:[react(),{name:'version-service-worker',writeBundle(options,bundle){const version=createHash('sha256').update(Object.keys(bundle).sort().join('|')).digest('hex').slice(0,12);const path=`${options.dir??'dist'}/sw.js`;writeFileSync(path,readFileSync(path,'utf8').replace('__BUILD__',version))}}],base:process.env.GITHUB_REPOSITORY ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}/` : './'});
