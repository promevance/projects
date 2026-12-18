import type * as React from 'react';

/** The apromée logo, drawn inline from the real outlines. */
export interface LogoProps {
  /** wordmark (default) or the open-o symbol. */
  kind?: 'wordmark' | 'symbol';
  /** primary: Deep Green + Tangerine (light grounds). reversed: Sunshine + Tangerine (on Deep Green). mono: one colour, set by `color`. */
  variant?: 'primary' | 'reversed' | 'mono';
  /** Ink for the mono variant. Default #3d664c. */
  color?: string;
  /** Small-size drawing: opened spacing (wordmark) or heavier ring (symbol). Use under 120 px / 48 px. */
  small?: boolean;
  /** Height in px. Default 40 (wordmark) or 48 (symbol). */
  height?: number;
  /** Accessible name. Default "apromée"; pass "" when decorative. */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Logo(props: LogoProps): React.ReactElement;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary: the action colour (Deep Green, Sunshine in the dark theme), once per view. brand: Sunshine. ghost: outlined in the text colour. */
  variant?: 'primary' | 'brand' | 'ghost';
  /** md: 44px tall (default). lg: 56px, for kiosks and heroes. */
  size?: 'md' | 'lg';
}
export declare function Button(props: ButtonProps): React.ReactElement;

export interface TagProps {
  /** sunshine, cream (default), green, or spark (tangerine-deep, for "new"). */
  tone?: 'sunshine' | 'cream' | 'green' | 'spark';
  children?: React.ReactNode;
  className?: string;
}
export declare function Tag(props: TagProps): React.ReactElement;

export interface MenuCardProps {
  name: string;
  description?: string;
  /** Pre-formatted price, e.g. "[PRICE]". */
  price: string;
  /** Optional tag above the name, e.g. "New". */
  tag?: string;
  tagTone?: TagProps['tone'];
  /** Product photo; without one the card shows the symbol on Sunshine. */
  imageSrc?: string;
  imageAlt?: string;
  /** Button label. Default "Add". */
  actionLabel?: string;
  onAdd?: () => void;
  className?: string;
}
export declare function MenuCard(props: MenuCardProps): React.ReactElement;

declare global { interface Window { Apromee: { Logo: typeof Logo; Button: typeof Button; Tag: typeof Tag; MenuCard: typeof MenuCard } } }
