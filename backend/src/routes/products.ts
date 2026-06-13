import {Router} from 'express';import Product from '../models/Product.js';const r=Router();
r.get('/',async(req,res)=>{const q:any={};['category','collection','fabric','occasion'].forEach(k=>{if(req.query[k])q[k]=req.query[k]});res.json(await Product.find(q).limit(100))});
r.post('/',async(req,res)=>res.json(await Product.create(req.body)));r.get('/:id',async(req,res)=>res.json(await Product.findById(req.params.id)));export default r;
