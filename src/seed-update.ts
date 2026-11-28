import type {Recipe} from './types';
import type {RecipeRepository} from './db';

// Compare the complete record, including timestamps, before applying a seed update.
// Object key order can change during import, so normalize it recursively.
function canonical(value:unknown):unknown {
  if(Array.isArray(value))return value.map(canonical);
  if(value!==null && typeof value==='object')return Object.fromEntries(Object.entries(value).sort(([a],[b])=>a.localeCompare(b)).map(([key,item])=>[key,canonical(item)]));
  return value;
}
export function isUnmodifiedSeed(stored:Recipe,previous:Recipe):boolean {
  return JSON.stringify(canonical(stored))===JSON.stringify(canonical(previous));
}

export async function updateSeeds(repository:RecipeRepository,next:Recipe[],old:Recipe[]):Promise<void> {
  const existing=new Map((await repository.list()).map(r=>[r.id,r]));
  const previous=new Map(old.map(r=>[r.id,r]));
  for(const recipe of next){
    const stored=existing.get(recipe.id);
    const baseline=previous.get(recipe.id);
    if(!stored||(baseline&&isUnmodifiedSeed(stored,baseline)))await repository.save(recipe);
  }
}
