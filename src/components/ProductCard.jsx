import { useNavigate } from "react-router-dom";
import { getRatingStars } from "../utils";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`/product/${product.id}`);
  };
  const stars = getRatingStars(product.rating);
  
  return (
    <div className="product-card" onClick={handleClick}>
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <span className="price">${product.price}</span>
       <div className="stars">
        <span className="star-icons">
          {stars.filled}{stars.empty}
        </span>
        <span className="rating-value">
          {product.rating.toFixed(1)}
        </span>
      </div>
    </div>
  );
};
export default ProductCard;
