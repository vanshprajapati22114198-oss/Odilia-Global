import mongoose from 'mongoose';
export default mongoose.model('Product',new mongoose.Schema({name:String,slug:String,category:String,price:Number,currency:{type:String,default:'EUR'},images:[String],sizes:[String],colors:[String],fabric:String,stock:Number,collection:String,occasion:String,isBestSeller:Boolean,isNew:Boolean},{timestamps:true}));
