import type {Recipe} from './types';
import publishedCovers from './published-covers.json';

export function recipeCover(recipe:Recipe,base:string):string|undefined {
  if(recipe.coverImage)return recipe.coverImage;
  const path=(publishedCovers as Record<string,string>)[recipe.id];
  return path?`${base}${path}`:undefined;
}
