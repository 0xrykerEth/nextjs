const ProductDetails = async({ params }) => {
  const {productId} = await params;
  console.log(productId);
  return (
    <h1>Product ID: {productId} Coming Soon</h1>
  );
}

export default ProductDetails;