import { cookies } from "next/headers";
const cookieName="aurora_admin_session";
async function config(){return {id:process.env.AURORA_ADMIN_ID,hash:process.env.AURORA_ADMIN_PASSWORD_HASH,secret:process.env.AURORA_SESSION_SECRET}}
const bytes=(s:string)=>new TextEncoder().encode(s);
const hex=(buffer:ArrayBuffer)=>Array.from(new Uint8Array(buffer),n=>n.toString(16).padStart(2,"0")).join("");
export async function passwordHash(password:string,salt:string){const key=await crypto.subtle.importKey("raw",bytes(password),"PBKDF2",false,["deriveBits"]);return hex(await crypto.subtle.deriveBits({name:"PBKDF2",salt:bytes(salt),iterations:100000,hash:"SHA-256"},key,256))}
function equal(a:string,b:string){if(a.length!==b.length)return false;let mismatch=0;for(let i=0;i<a.length;i++)mismatch|=a.charCodeAt(i)^b.charCodeAt(i);return mismatch===0}
async function signature(payload:string,secret:string){const key=await crypto.subtle.importKey("raw",bytes(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);return hex(await crypto.subtle.sign("HMAC",key,bytes(payload)))}
export async function checkCredentials(id:string,password:string){const c=await config();if(!c.id||!c.hash||!c.secret)return false;const [salt,expected]=c.hash.split(":");const actual=await passwordHash(password,salt);return equal(id,c.id)&&equal(actual,expected)}
export async function createSession(){const c=await config();if(!c.secret)throw Error("Admin credentials are not configured");const payload=String(Date.now()+8*60*60*1000)+"-"+crypto.randomUUID();return payload+"."+await signature(payload,c.secret)}
export async function isAdmin(){const token=(await cookies()).get(cookieName)?.value;if(!token)return false;const c=await config();if(!c.secret)return false;const [payload,sig]=token.split(".");return !!sig&&Number(payload.split("-")[0])>Date.now()&&equal(sig,await signature(payload,c.secret))}
export {cookieName};
