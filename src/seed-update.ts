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

export async function updateSeeds(repository:RecipeRepository,next:Recipe[],...baselines:Recipe[][]):Promise<void> {
  const existing=new Map((await repository.list()).map(r=>[r.id,r]));
  const previous=baselines.flat();
  for(const recipe of next){
    const stored=existing.get(recipe.id);
    // Any earlier published version counts as unedited; everything else is the user's own.
    if(!stored||previous.some(baseline=>baseline.id===recipe.id&&isUnmodifiedSeed(stored,baseline)))await repository.save(recipe);
  }
  // Recipes dropped from the published set are removed too, unless the user edited them.
  const published=new Set(next.map(r=>r.id));
  for(const stored of existing.values()){
    if(!published.has(stored.id)&&previous.some(baseline=>baseline.id===stored.id&&isUnmodifiedSeed(stored,baseline)))await repository.remove(stored.id);
  }
}
