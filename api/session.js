import {session,login,logout,sameOrigin} from '../lib/session.mjs';
import {authenticate} from '../lib/identity.mjs';
export default async function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  if(req.method==='GET'){
    try{
      const s=req.headers.authorization?.startsWith('Bearer ')?await authenticate(req):session(req);
      return res.json({authenticated:!!s,user:s?.sub||null,scopes:s?.scopes||[]});
    }catch{return res.status(503).json({error:'Registro de identidades no disponible'});}
  }
  if(req.method!=='POST')return res.status(405).end();
  if(!sameOrigin(req)||!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(403).json({error:'Origen no permitido'});
  if(req.body?.action==='logout'){logout(res);return res.json({ok:true});}
  if(!login(req,res))return res.status(401).json({error:'Acceso no disponible o credenciales incorrectas'});
  return res.json({ok:true});
}
