import type {Recipe,UserData} from './types';
export const defaultUser=():UserData=>({favorites:[],ratings:{},recent:[],shopping:[],nutrition:{},dark:false});
export interface RecipeRepository { list():Promise<Recipe[]>; save(recipe:Recipe):Promise<void>; remove(id:string):Promise<void> }
export class StaticRepository implements RecipeRepository { constructor(private recipes:Recipe[]){} async list(){return structuredClone(this.recipes)} async save(){throw new Error('Read only')} async remove(){throw new Error('Read only')} }
export interface RemoteRepository extends RecipeRepository { sync():Promise<void> }
export function openDatabase():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const request=indexedDB.open('asztalunk',1); request.onupgradeneeded=()=>{const db=request.result; if(!db.objectStoreNames.contains('recipes'))db.createObjectStore('recipes',{keyPath:'id'}); if(!db.objectStoreNames.contains('settings'))db.createObjectStore('settings');};request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});}
async function op<T>(store:string, mode:IDBTransactionMode, action:(s:IDBObjectStore)=>IDBRequest<T>):Promise<T>{const db=await openDatabase();return new Promise((resolve,reject)=>{const tx=db.transaction(store,mode);const req=action(tx.objectStore(store));tx.oncomplete=()=>{db.close();resolve(req.result)};tx.onerror=()=>{db.close();reject(tx.error)};tx.onabort=()=>{db.close();reject(tx.error)}})}
export class IndexedRepository implements RecipeRepository {list(){return op<Recipe[]>('recipes','readonly',s=>s.getAll())} async save(recipe:Recipe){await op('recipes','readwrite',s=>s.put(recipe))} async remove(id:string){await op('recipes','readwrite',s=>s.delete(id))}}
export const getUser=async():Promise<UserData> => (await op<UserData|undefined>('settings','readonly',s=>s.get('user')))??defaultUser();
export const saveUser=async(user:UserData)=>{await op('settings','readwrite',s=>s.put(user,'user'))};
