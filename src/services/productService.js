import API from "./api";


// ==========================================
// GET ALL PRODUCTS
// ==========================================

export const getProducts = async () => {

  const { data } = await API.get(
    "/products"
  );

  return data;

};





// ==========================================
// GET SINGLE PRODUCT
// ==========================================

export const getProduct = async (id) => {

  const { data } = await API.get(
    `/products/${id}`
  );

  return data;

};







// ==========================================
// ADD PRODUCT
// ADMIN + CLOUDINARY IMAGE UPLOAD
// ==========================================

export const addProduct = async (productData) => {


  const { data } = await API.post(

    "/products",

    productData,

    {
      headers:{
        "Content-Type":
        "multipart/form-data"
      }
    }

  );


  return data;

};








// ==========================================
// UPDATE PRODUCT
// ADMIN + CLOUDINARY IMAGE UPDATE
// ==========================================

export const updateProduct = async (
  id,
  productData
) => {


  const { data } = await API.put(

    `/products/${id}`,

    productData,

    {
      headers:{
        "Content-Type":
        "multipart/form-data"
      }
    }

  );


  return data;

};








// ==========================================
// DELETE PRODUCT
// ==========================================

export const deleteProduct = async (id) => {


  const { data } = await API.delete(

    `/products/${id}`

  );


  return data;

};