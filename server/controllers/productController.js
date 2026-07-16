const Product = require("../models/Product");


// ======================================
// GET ALL PRODUCTS
// ======================================

const getProducts = async (req, res) => {

  try {

    const products = await Product.find()
      .sort({
        createdAt: -1
      });


    res.status(200).json({

      success: true,

      count: products.length,

      products

    });


  } catch(error) {

    res.status(500).json({

      success:false,

      message:error.message

    });

  }

};





// ======================================
// GET SINGLE PRODUCT
// ======================================

const getProduct = async(req,res)=>{

  try {


    const product =
    await Product.findById(req.params.id);



    if(!product){

      return res.status(404).json({

        success:false,

        message:"Product Not Found"

      });

    }



    res.status(200).json({

      success:true,

      product

    });



  } catch(error){


    res.status(500).json({

      success:false,

      message:error.message

    });


  }

};







// ======================================
// ADD PRODUCT
// ======================================

const addProduct = async(req,res)=>{


try{


const product = await Product.create({

  productCode:
  req.body.productCode,


  name:
  req.body.name,


  category:
  req.body.category,


  price:
  Number(req.body.price),


  stock:
  Number(req.body.stock),



  image:

  req.file
  ?
  req.file.path
  :
  ""

});




res.status(201).json({

success:true,

message:
"Product Added Successfully",

product

});



}catch(error){


res.status(500).json({

success:false,

message:error.message

});


}


};









// ======================================
// UPDATE PRODUCT
// ======================================

const updateProduct = async(req,res)=>{


try{


const updateData = {


  ...req.body,


  price:
  req.body.price
  ?
  Number(req.body.price)
  :
  undefined,


  stock:
  req.body.stock
  ?
  Number(req.body.stock)
  :
  undefined

};




// New Image Upload

if(req.file){

  updateData.image =
  req.file.path;

}




const product =

await Product.findByIdAndUpdate(

req.params.id,

updateData,

{

new:true,

runValidators:true

}

);





if(!product){


return res.status(404).json({

success:false,

message:"Product Not Found"

});


}





res.status(200).json({

success:true,

message:
"Product Updated Successfully",

product

});





}catch(error){


res.status(500).json({

success:false,

message:error.message

});


}


};










// ======================================
// DELETE PRODUCT
// ======================================

const deleteProduct = async(req,res)=>{


try{


const product =

await Product.findByIdAndDelete(
req.params.id
);




if(!product){


return res.status(404).json({

success:false,

message:"Product Not Found"

});


}




res.status(200).json({

success:true,

message:
"Product Deleted Successfully"

});





}catch(error){


res.status(500).json({

success:false,

message:error.message

});


}



};







module.exports = {


getProducts,

getProduct,

addProduct,

updateProduct,

deleteProduct


};