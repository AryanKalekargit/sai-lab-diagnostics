const {list,put}=require('@vercel/blob');
const crypto=require('crypto');
const path='sai-lab-branding.json';
function valid(v){return typeof v==='string' && v.length<=550000 && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v);}
function equal(a,b){const x=crypto.createHash('sha256').update(a).digest(),y=crypto.createHash('sha256').update(b).digest();return crypto.timingSafeEqual(x,y);}
module.exports=async(req,res)=>{res.setHeader('Cache-Control','no-store');
if(!process.env.BLOB_READ_WRITE_TOKEN)return res.status(503).json({error:'Configure BLOB_READ_WRITE_TOKEN in Vercel first.'});
try{
if(req.method==='GET'){const {blobs}=await list({prefix:path,limit:100});const b=blobs.find(x=>x.pathname===path);if(!b)return res.status(200).json({});const r=await fetch(b.url,{cache:'no-store'});if(!r.ok)throw Error('Storage read failed');return res.status(200).json(await r.json());}
if(req.method!=='POST'){res.setHeader('Allow','GET, POST');return res.status(405).json({error:'Method not allowed'});}
if(!process.env.ADMIN_BRAND_PASSWORD)return res.status(503).json({error:'Configure ADMIN_BRAND_PASSWORD in Vercel first.'});
if(!equal(req.headers.authorization||'','Bearer '+process.env.ADMIN_BRAND_PASSWORD))return res.status(401).json({error:'Invalid publishing password'});
const b=req.body;if(!b||!valid(b.logo)||!valid(b.icon))return res.status(400).json({error:'Upload both logo and favicon before publishing.'});
await put(path,JSON.stringify({logo:b.logo,icon:b.icon}),{access:'public',addRandomSuffix:false,allowOverwrite:true,contentType:'application/json',cacheControlMaxAge:60});return res.status(200).json({ok:true});
}catch(e){return res.status(500).json({error:'Storage operation failed. Check Vercel logs.'});}
};
