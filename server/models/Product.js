const mongoose = require("mongoose");


const productSchema = new mongoose.Schema(

{

// ======================================
// PRODUCT CODE
// ======================================

productCode: {

type:String,

unique:true,

uppercase:true,

trim:true

},



// ======================================
// BASIC DETAILS
// ======================================

name: {

type:String,

required:true,

trim:true

},



brand: {

type:String,

default:"TOXIC STORE BY PRJ",

trim:true

},




category: {

type:String,

required:true,

lowercase:true,

trim:true

},




description: {

type:String,

default:"",

trim:true

},






// ======================================
// PRICE
// ======================================


price: {

type:Number,

required:true,

min:0

},



discount: {

type:Number,

default:0,

min:0,

max:100

},





// ======================================
// STOCK
// ======================================


stock: {

type:Number,

default:0,

min:0

},






// ======================================
// IMAGES
// ======================================


image: {

type:String,

required:true,

trim:true

},



images:[

String

],






// ======================================
// VARIANTS
// ======================================


sizes:[

String

],



colors:[

String

],






// ======================================
// REVIEWS
// ======================================


rating:{

type:Number,

default:0,

min:0,

max:5

},



reviewCount:{

type:Number,

default:0

},






// ======================================
// SALES
// ======================================


sold:{

type:Number,

default:0

},





// ======================================
// STATUS
// ======================================


featured:{

type:Boolean,

default:false

},



active:{

type:Boolean,

default:true

}



},

{

timestamps:true

}



);




// ======================================
// AUTO PRODUCT CODE
// ======================================

productSchema.pre(
"save",
function(next){

if(!this.productCode){

this.productCode =
"TX" +
Date.now()
.toString()
.slice(-6);

}


next();

});




module.exports =
mongoose.model(
"Product",
productSchema
);