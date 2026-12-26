export type Category = 'Torták'|'Desszertek'|'Péksütemények'|'Kenyerek'|'Reggelik'|'Sós ételek'|'Egyéb';
export interface Nutrition { carbs?: number; calories?: number; protein?: number; fat?: number; fibre?: number; verified: boolean }
export interface Ingredient { id:string; name:string; quantity:number|null; quantityMax?:number; unit:string; uncertain?:boolean; note?:string; nutrition?:Nutrition; weightGrams?:number }
export interface Group { id:string; name:string; ingredients:Ingredient[] }
export interface Recipe { schemaVersion:1; id:string; name:string; slug:string; description:string; category:Category; tags:string[]; coverImage?:string; sourceImages:string[]; servings:number; yieldUnit:string; panDiameter?:number; prepMinutes?:number; restMinutes?:number; bakingStages:{temperature?:number; minutes?:number; note?:string}[]; groups:Group[]; steps:string[]; notes:string; transcriptionNotes:string; verified:boolean; finishedWeight?:number; createdAt:string; updatedAt:string }
export interface UserData { favorites:string[]; ratings:Record<string,number>; recent:string[]; shopping:ShoppingItem[]; nutrition:Record<string,Nutrition>; dark:boolean }
export interface ShoppingItem { id:string; name:string; quantity:number|null; unit:string; category:string; checked:boolean }
export const categories:Category[]=['Torták','Desszertek','Péksütemények','Kenyerek','Reggelik','Sós ételek','Egyéb'];
export const uid=()=>crypto.randomUUID();
