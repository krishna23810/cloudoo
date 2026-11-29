import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * ScrollToTop component
 * Automatically resets the window scroll position to the top
 * on every page navigation.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}
