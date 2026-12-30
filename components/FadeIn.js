/* A block that comes in while scrolling. The movement is in components/ScrollMotion.js. */
export default function FadeIn({ children, className = '' }) {
  return <div className={`fadeIn ${className}`.trim()}>{children}</div>;
}
