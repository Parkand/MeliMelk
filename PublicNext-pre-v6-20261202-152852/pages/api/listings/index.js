import {listings,fresh} from '../../../lib/data.mjs';export default async function handler(req,res){fresh(res);if(req.method!=='GET')return res.status(405).end();res.json(await listings(req))}
