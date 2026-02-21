const PLACEHOLDER = "https://via.placeholder.com/200?text=No+Image";

export default function ProductImage({ src, alt, ...props }) {
  return (
    <img
      src={src}
      alt={alt}
      onError={(e) => {
        e.currentTarget.src = PLACEHOLDER;
      }}
      {...props}
    />
  );
}