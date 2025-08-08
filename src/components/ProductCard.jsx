import React from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { addCart } from "../redux/action";
import { useDispatch } from "react-redux";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const isOutOfStock = (product.availabilityStatus !== 'In Stock') || product.stock <= 0;

  const addProduct = (product) => {
    dispatch(addCart(product));
  };

  return (
    <div className="col-lg-4 col-md-6 col-xs-8 col-12 mb-4">
      <div className="card text-center h-100">
        {isOutOfStock && <div
          className="d-flex justify-content-center align-items-center bg-light position-absolute z-1 h-100 w-100 bg-opacity-75">
          <h4>Out Of Stock</h4>
        </div>}

        <div className="card-body d-flex justify-content-between">
          <span>Rating: {product.rating}</span>
          <span>Category: {product.category.toUpperCase()}</span>
        </div>

        <div style={{height: 300, display: "flex", justifyContent: "center"}}>
          <img
            className="card-img-top"
            src={product.thumbnail}
            alt="Card"
            style={{height: "auto", width: "auto", maxHeight: 300}}
          />
        </div>

        <div className="card-body">
          <h5 className="card-title">
            <strong>{product.title}</strong>
          </h5>
          <p className="card-text">
            {product.description.substring(0, 90)}...
          </p>
        </div>

        <div className="card-body d-flex justify-content-between align-items-center">
          <h5 className="list-group-item lead">$ {product.price}</h5>
          <select className="form-select w-50" id={`article-color_${product.id}`}>
            <option>Select color...</option>
            <option value="red">Red</option>
            <option value="blue">Blue</option>
            <option value="green">Green</option>
          </select>
        </div>

        <div className="card-body">
          <Link
            to={"/product/" + product.id}
            className="btn btn-dark m-1"
          >
            Buy Now
          </Link>
          <button
            className="btn btn-dark m-1"
            onClick={() => {
              toast.success("Added to cart");
              addProduct(product);
            }}
            disabled={isOutOfStock}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
