import { useRef, useState, useLayoutEffect } from "react";

export const usePosition = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({});

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const handleResize = () => {
      setPosition(node.getBoundingClientRect());
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return [ref, position];
};
