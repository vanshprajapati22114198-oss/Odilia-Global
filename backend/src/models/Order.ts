import mongoose from 'mongoose';
export default mongoose.model('Order',new mongoose.Schema({user:String,items:[{product:String,qty:Number,price:Number}],currency:{type:String,default:'EUR'},vat:Number,total:Number,status:{type:String,default:'pending'},shipping:Object,paymentProvider:String},{timestamps:true}));
