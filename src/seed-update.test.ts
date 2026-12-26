import {describe,expect,it} from 'vitest';
import previous from './previous-image-only-seed.json';
import previousSeed from './previous-seed-2026-12-23.json';
import previousSeedDecember26 from './previous-seed-2026-12-26.json';
import latest from './seed.json';
import {isUnmodifiedSeed,updateSeeds} from './seed-update';
import {IndexedRepository} from './db';
import 'fake-indexeddb/auto';
import type {Recipe} from './types';

describe('image-only seed upgrade',()=>{
  it('updates unchanged placeholders while preserving any local edits',()=>{
    const baseline=previous[0] as Recipe;
    expect(isUnmodifiedSeed(structuredClone(baseline),baseline)).toBe(true);
    expect(isUnmodifiedSeed({...baseline,notes:'My note'},baseline)).toBe(false);
    expect(isUnmodifiedSeed({...baseline,name:'My recipe'},baseline)).toBe(false);
    expect(isUnmodifiedSeed({...baseline,updatedAt:'edited'},baseline)).toBe(false);
    expect(isUnmodifiedSeed({...baseline,sourceImages:['data:image/jpeg;base64,abc']},baseline)).toBe(false);
  });
  it('persists upgrades without overwriting edited recipes',async()=>{
    const repo=new IndexedRepository();
    const old=structuredClone(previous[0]) as Recipe;
    const modified=structuredClone(previous[1]) as Recipe;
    modified.notes='Saját jegyzet';
    const userCreated={...structuredClone(old),id:'user-created-recipe',name:'Saját recept'};
    await repo.save(old);await repo.save(modified);await repo.save(userCreated);
    await updateSeeds(repo,latest as Recipe[],previous as Recipe[]);
    const stored=await repo.list();
    expect(stored.find(r=>r.id===old.id)?.groups.length).toBeGreaterThan(0);
    expect(stored.find(r=>r.id===modified.id)?.notes).toBe('Saját jegyzet');
    expect(stored.find(r=>r.id===modified.id)?.groups).toEqual(modified.groups);
    expect(stored.find(r=>r.id===userCreated.id)?.name).toBe('Saját recept');
  });
  it('upgrades from either baseline but keeps user edits',async()=>{
    const repo=new IndexedRepository();
    const ids=previousSeed.map(r=>r.id);
    const placeholder=structuredClone(previous.find(r=>r.id==='pizza')) as Recipe;
    const unmodified=structuredClone(previousSeed.find(r=>r.id==='gundel-palacsinta')) as Recipe;
    const edited={...structuredClone(previousSeed.find(r=>r.id==='naan-kenyer')) as Recipe,notes:'Saját jegyzet'};
    expect(ids).toEqual(expect.arrayContaining(['pizza','gundel-palacsinta','naan-kenyer']));
    await repo.save(placeholder);await repo.save(unmodified);await repo.save(edited);
    await updateSeeds(repo,latest as Recipe[],previous as Recipe[],previousSeed as Recipe[]);
    const stored=new Map((await repo.list()).map(r=>[r.id,r]));
    const published=new Map((latest as Recipe[]).map(r=>[r.id,r]));
    expect(stored.get('pizza')).toEqual(published.get('pizza'));
    expect(stored.get('gundel-palacsinta')).toEqual(published.get('gundel-palacsinta'));
    expect(stored.get('naan-kenyer')).toEqual(edited);
  });
  it('removes withdrawn recipes unless they were edited',async()=>{
    const repo=new IndexedRepository();
    const get=(id:string)=>structuredClone(previousSeedDecember26.find(r=>r.id===id)) as Recipe;
    const edited={...get('bejgli-ket-rud-dios'),notes:'Saját jegyzet'};
    await repo.save(get('brownie-batch2'));await repo.save(edited);
    await updateSeeds(repo,latest as Recipe[],previous as Recipe[],previousSeed as Recipe[],previousSeedDecember26 as Recipe[]);
    const ids=(await repo.list()).map(r=>r.id);
    expect(ids).not.toContain('brownie-batch2');
    expect(ids).toContain('bejgli-ket-rud-dios');
    expect(ids).toContain('brownie-keksz');
  });
  it('transcribes all previous image-only entries',()=>{
    const withdrawn=['brownie-batch2','bejgli-ket-rud-dios','bejgli-ket-rud-makos'];
    for(const old of previous.filter(r=>!withdrawn.includes(r.id))){const current=latest.find(r=>r.id===old.id);expect(current).toBeDefined();expect(current!.groups.length).toBeGreaterThan(0);expect(current!.tags).not.toContain('átírásra vár');}
  });
});
