import {describe,expect,it} from 'vitest';
import {readFileSync} from 'node:fs';
import recipes from './seed.json';
import sources from './published-sources.json';

describe('published handwritten sources',()=>{
  it('links each source to a known recipe and includes actual image bytes',()=>{
    const ids=new Set(recipes.map(recipe=>recipe.id));
    for(const [id,paths] of Object.entries(sources)){
      expect(ids.has(id),`unknown recipe ${id}`).toBe(true);
      for(const path of paths){
        expect(path).toMatch(/^handwritten-sources\/[a-z0-9-]+\.jpg$/);
        const image=readFileSync(`public/${path}`);
        expect(image.subarray(0,2)).toEqual(Buffer.from([0xff,0xd8]));
      }
    }
  });
  it('keeps the two granola recipes distinct',()=>{
    expect(recipes.some(r=>r.id==='granola')).toBe(true);
    expect(recipes.some(r=>r.id==='kakaos-granola')).toBe(true);
    expect(sources.granola).not.toEqual(sources['kakaos-granola']);
  });
});
