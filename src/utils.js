 export const getRatingStars = (rating) => {
  const filledStars = Math.round(rating);
  return {
    filled: "★".repeat(filledStars),
    empty: "☆".repeat(5 - filledStars),
  };
};