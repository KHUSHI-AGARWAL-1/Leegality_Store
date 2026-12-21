import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductsbyId } from "../services/api";
import { getRatingStars } from "../utils";
import Header from "../components/Header";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProductDetail = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getProductsbyId(id);
        setProduct(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProductDetail();
  }, [id]);

  if (loading) return <h2>Loading product details...</h2>;

  if (error) return <h2>Error: {error}</h2>;

  if (!product) return <h2>Product not found</h2>;

  const stars = getRatingStars(product.rating);

  return (
    <>
      <Header />
      <div className="detail-container">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <div className="product-detail">
          <div className="detail-image">
            <img src={product.thumbnail} alt={product.title} />
          </div>
          <div className="detail-info">
            <h1>{product.title}</h1>
            <div className="price-rating">
              <h2 className="detail-price">${product.price}</h2>
              <div className="detail-rating">
                <span className="star-icons">
                  {stars.filled}
                  {stars.empty}
                </span>
                <span className="rating-value">({product.rating})</span>
              </div>
            </div>
            <div className="product-meta">
              <p>
                <strong>Brand:</strong> {product.brand || "N/A"}
              </p>
              <p>
                <strong>Category:</strong> {product.category}
              </p>
            </div>
            <div className="description-section">
              <h4>Description</h4>
              <p>{product.description}</p>
            </div>
            <div className="reviews-section">
              <h4>Reviews</h4>
              {product.reviews?.map((review, index) => (
                <div className="review" key={index}>
                  <div className="review-heading">
                    <strong>{review.reviewerName}</strong>
                    <span className="review-rating">
                      {"★".repeat(review.rating)}
                      {"☆".repeat(5 - review.rating)}
                    </span>
                    <span className="rating-value">({review.rating})</span>
                  </div>
                  <p>{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetail;