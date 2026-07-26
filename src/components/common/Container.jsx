/**
 * Consistent max-width + horizontal padding wrapper used by every section,
 * so section content never collides with viewport edges on small screens.
 */
export default function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
