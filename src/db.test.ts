import 'fake-indexeddb/auto';
import {describe,it,expect} from 'vitest';
import {IndexedRepository,saveUser,getUser,defaultUser} from './db';
import seed from './seed.json';
import type {Recipe} from './types';
describe('IndexedDB persistence',()=>{it('retains edits and user data on a fresh repository instance',async()=>{const r={...(seed[0] as Recipe),name:'Módosított'};await new IndexedRepository().save(r);await saveUser({...defaultUser(),favorites:[r.id]});expect((await new IndexedRepository().list()).find(x=>x.id===r.id)?.name).toBe('Módosított');expect((await getUser()).favorites).toContain(r.id)})});
