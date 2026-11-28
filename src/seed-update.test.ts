import {describe,expect,it} from 'vitest';
import previous from './previous-image-only-seed.json';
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
  it('transcribes all previous image-only entries',()=>{
    for(const old of previous){const current=latest.find(r=>r.id===old.id);expect(current).toBeDefined();expect(current!.groups.length).toBeGreaterThan(0);expect(current!.tags).not.toContain('átírásra vár');}
  });
});
