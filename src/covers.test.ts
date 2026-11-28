import {describe,expect,it} from 'vitest';
import {readFileSync} from 'node:fs';
import recipes from './seed.json';
import covers from './published-covers.json';
import {recipeCover} from './covers';
import type {Recipe} from './types';

describe('recipe covers',()=>{
  it('links published recipes to real JPEGs that can be deployed',()=>{
    const ids=new Set(recipes.map(r=>r.id));
    for(const [id,path] of Object.entries(covers)){
      expect(ids.has(id)).toBe(true);
      expect(path).toMatch(/^recipe-covers\/[a-z0-9-]+\.jpg$/);
      expect(readFileSync(`public/${path}`).subarray(0,2)).toEqual(Buffer.from([0xff,0xd8]));
    }
  });
  it('resolves under a Pages subpath and gives a local upload precedence',()=>{
    const r=recipes.find(r=>r.id==='choux-craquelin') as Recipe;
    expect(recipeCover(r,'/recipes/')).toBe(`/recipes/${covers['choux-craquelin']}`);
    expect(recipeCover({...r,coverImage:'data:image/jpeg;base64,abc'},'/recipes/')).toBe('data:image/jpeg;base64,abc');
    expect(recipeCover({...r,id:'unmatched'},'/recipes/')).toBeUndefined();
  });
});
