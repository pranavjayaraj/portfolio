import { useState } from 'react';

interface HoverHandlers {
  isHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export function useHover(): HoverHandlers {
  const [isHovered, setIsHovered] = useState(false);

  return {
    isHovered,
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
  };
}
