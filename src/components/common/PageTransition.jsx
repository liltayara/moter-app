/**
 * يُغلّف كل شاشة لإعطائها حركة دخول موحّدة (fade + slide-up خفيف)
 * بدل الانتقال المفاجئ بين الشاشات. استخدمه في جذر كل شاشة:
 *   <PageTransition><...محتوى الشاشة.../></PageTransition>
 */
export default function PageTransition({ children, className = "" }) {
  return <div className={`page-enter ${className}`}>{children}</div>;
}
