import "./Footer.css";
import { useFadeInOnScroll } from "../hooks/useFadeInOnScroll";

export function Footer() {
  const ref = useFadeInOnScroll();

  return (
    <footer ref={ref} className="fade-in-section footer">
      <p>&copy; 2025 Doaa Khashab. All rights reserved.</p>
    </footer>
  );
}
