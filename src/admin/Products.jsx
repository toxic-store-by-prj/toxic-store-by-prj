import { useEffect, useState } from "react";

import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct
} from "../services/productService";

import "../styles/admin.css";


function AdminProducts(){


const initialForm={

name:"",
category:"",
price:"",
stock:"",
image:null

};



const [products,setProducts]=useState([]);

const [form,setForm]=useState(initialForm);

const [imagePreview,setImagePreview]=useState("");

const [editId,setEditId]=useState(null);

const [loading,setLoading]=useState(false);






// ======================================
// LOAD PRODUCTS
// ======================================

useEffect(()=>{

loadProducts();

},[]);





const loadProducts=async()=>{

try{


const data=await getProducts();


setProducts(
data.products || []
);


}catch(error){

console.log(error);

}

};









// ======================================
// INPUT CHANGE
// ======================================

const handleChange=(e)=>{


setForm({

...form,

[e.target.name]:
e.target.value

});


};










// ======================================
// IMAGE SELECT
// ======================================

const handleImage=(e)=>{


const file=e.target.files[0];


if(!file) return;



setForm({

...form,

image:file

});



setImagePreview(

URL.createObjectURL(file)

);


};










// ======================================
// RESET
// ======================================

const resetForm=()=>{


setForm(initialForm);

setImagePreview("");

setEditId(null);


};









// ======================================
// ADD / UPDATE
// ======================================


const handleSubmit=async(e)=>{


e.preventDefault();



if(
!form.name ||
!form.category ||
!form.price ||
!form.stock ||
(!editId && !form.image)
){

alert(
"Please fill all fields"
);

return;

}



try{


setLoading(true);



const formData=new FormData();



formData.append(
"name",
form.name
);


formData.append(
"category",
form.category
);


formData.append(
"price",
form.price
);


formData.append(
"stock",
form.stock
);




if(form.image){

formData.append(
"image",
form.image
);

}





if(editId){


await updateProduct(

editId,

formData

);


alert(
"Product Updated Successfully"
);



}else{


await addProduct(

formData

);



alert(
"Product Added Successfully"
);


}





await loadProducts();


resetForm();



}catch(error){


console.log(error);


alert(
"Product operation failed"
);



}

finally{


setLoading(false);


}



};









// ======================================
// EDIT
// ======================================


const editProduct=(product)=>{


setEditId(
product._id
);



setForm({

name:product.name,

category:product.category,

price:product.price,

stock:product.stock,

image:null

});



setImagePreview(
product.image
);



};









// ======================================
// DELETE
// ======================================


const removeProduct=async(id)=>{


const confirmDelete=
window.confirm(
"Delete Product?"
);



if(!confirmDelete)
return;



try{


await deleteProduct(id);



loadProducts();



}catch(error){


console.log(error);


}



};









return (

<div className="admin-page">


<h1>
Manage Products
</h1>





<form
className="product-form"
onSubmit={handleSubmit}
>



<input

type="text"

name="name"

placeholder="Product Name"

value={form.name}

onChange={handleChange}

/>







<select

name="category"

value={form.category}

onChange={handleChange}

>


<option value="">
Select Category
</option>


<option value="shirts">
Shirts
</option>


<option value="tshirts">
T-Shirts
</option>


<option value="jeans">
Jeans
</option>


<option value="baggy">
Baggy
</option>


<option value="jorts">
Jorts
</option>


<option value="shoes">
Shoes
</option>


</select>







<input

type="number"

name="price"

placeholder="Price"

value={form.price}

onChange={handleChange}

/>






<input

type="number"

name="stock"

placeholder="Stock"

value={form.stock}

onChange={handleChange}

/>







<input

type="file"

accept="image/*"

onChange={handleImage}

/>







{
imagePreview &&

<img

src={imagePreview}

width="120"

alt="preview"

/>

}







<button

type="submit"

disabled={loading}

>

{

loading

?

"Saving..."

:

editId

?

"Update Product"

:

"Add Product"

}


</button>



</form>









<table className="product-table">


<thead>

<tr>

<th>Image</th>

<th>Code</th>

<th>Name</th>

<th>Category</th>

<th>Price</th>

<th>Stock</th>

<th>Action</th>

</tr>


</thead>





<tbody>


{

products.length===0 ?


<tr>

<td colSpan="7">

No Products Found

</td>

</tr>


:


products.map(product=>(


<tr key={product._id}>


<td>

<img

src={product.image}

alt={product.name}

width="60"

/>

</td>




<td>

{product.productCode}

</td>




<td>

{product.name}

</td>




<td>

{product.category}

</td>




<td>

₹ {product.price}

</td>




<td>

{product.stock}

</td>




<td>


<button

onClick={()=>editProduct(product)}

>

Edit

</button>




<button

onClick={()=>removeProduct(product._id)}

>

Delete

</button>


</td>



</tr>


))


}



</tbody>



</table>




</div>


);


}


export default AdminProducts;