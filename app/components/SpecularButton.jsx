'use client';

import { useCallback, useRef } from 'react';
import './SpecularButton.css';

const SpecularButton = ({
  children = 'Get Started',
  size = 'lg',
  radius = 999,
  tint = '#ffffff',
  tintOpacity = 0.04,
  blur = 0,
  textColor = '#f5f5f5',
  lineColor = '#ffffff',
  baseColor = '#525252',
  intensity: _intensity,
  idleIntensity: _idleIntensity,
  shineSize: _shineSize,
  shineFade: _shineFade,
  thickness: _thickness,
  glow: _glow,
  speed: _speed,
  followMouse = true,
  proximity: _proximity,
  autoAnimate: _autoAnimate,
  disabled = false,
  onClick,
  href,
  className = '',
  type = 'button',
  style,
  ...rest
}) => {
  const ref = useRef(null);

  const handlePointerMove = useCallback(
    event => {
      if (!followMouse || disabled) return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--sb-mx', `${event.clientX - rect.left}px`);
      el.style.setProperty('--sb-my', `${event.clientY - rect.top}px`);
      el.style.setProperty('--sb-hover', '1');
    },
    [followMouse, disabled]
  );

  const handlePointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--sb-hover', '0');
  }, []);

  const sharedProps = {
    ref,
    onClick,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    className: `specular-button specular-button--${size}${className ? ` ${className}` : ''}`,
    style: {
      '--sb-radius': `${radius}px`,
      '--sb-tint': tint,
      '--sb-tint-opacity': tintOpacity,
      '--sb-blur': `${blur}px`,
      '--sb-text-color': textColor,
      '--sb-line-color': lineColor,
      '--sb-base-color': baseColor,
      ...style
    },
    ...rest
  };

  if (href) {
    return (
      <a href={href} {...sharedProps}>
        <span className="specular-button__rim" aria-hidden="true" />
        <span className="specular-button__label">{children}</span>
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} {...sharedProps}>
      <span className="specular-button__rim" aria-hidden="true" />
      <span className="specular-button__label">{children}</span>
    </button>
  );
};

export default SpecularButton;
