import {Router} from 'express';import Stripe from 'stripe';import Order from '../models/Order.js';const r=Router();const stripe=new Stripe(process.env.STRIPE_SECRET_KEY||'sk_test_x');
r.post('/create-checkout',async(req,res)=>{const {items,total}=req.body;const order=await Order.create({items,total,vat:total*.2,paymentProvider:'stripe'});res.json({orderId:order.id,message:'Stripe/PayPal/Apple Pay/Google Pay checkout integration point'})});
r.get('/track/:id',async(req,res)=>res.json(await Order.findById(req.params.id)));export default r;
