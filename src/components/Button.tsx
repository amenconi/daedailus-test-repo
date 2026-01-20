/**
 * Button Component
 * Convention: Components use PascalCase
 * Convention: Props interface with 'Props' suffix
 * Convention: One component per file
 */

// Note: This is a simplified React-like component for testing purposes
// In a real project, this would import React

export interface IButtonProps {
  /** Button label text */
  label: string;
  /** Click handler */
  onClick?: () => void;
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'danger';
  /** Disabled state */
  disabled?: boolean;
  /** Loading state */
  loading?: boolean;
  /** Additional CSS classes */
  className?: string;
  /** Button type */
  type?: 'button' | 'submit' | 'reset';
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Gets the CSS classes for the button variant
 */
function getVariantClasses(variant: IButtonProps['variant']): string {
  switch (variant) {
    case 'primary':
      return 'bg-blue-600 text-white hover:bg-blue-700';
    case 'secondary':
      return 'bg-gray-200 text-gray-800 hover:bg-gray-300';
    case 'danger':
      return 'bg-red-600 text-white hover:bg-red-700';
    default:
      return 'bg-blue-600 text-white hover:bg-blue-700';
  }
}

/**
 * Gets the CSS classes for the button size
 */
function getSizeClasses(size: IButtonProps['size']): string {
  switch (size) {
    case 'sm':
      return 'px-3 py-1.5 text-sm';
    case 'lg':
      return 'px-6 py-3 text-lg';
    case 'md':
    default:
      return 'px-4 py-2 text-base';
  }
}

/**
 * Button component for user interactions
 *
 * @example
 * ```tsx
 * <Button
 *   label="Click me"
 *   variant="primary"
 *   onClick={() => console.log('clicked')}
 * />
 * ```
 */
// eslint-disable-next-line @typescript-eslint/naming-convention
export function Button(props: IButtonProps): IButtonElement {
  const {
    label,
    onClick,
    variant = 'primary',
    disabled = false,
    loading = false,
    className = '',
    type = 'button',
    size = 'md',
  } = props;

  const variantClasses = getVariantClasses(variant);
  const sizeClasses = getSizeClasses(size);
  const disabledClasses = disabled || loading ? 'opacity-50 cursor-not-allowed' : '';

  const combinedClasses = [
    'rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2',
    variantClasses,
    sizeClasses,
    disabledClasses,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return {
    type: 'button',
    props: {
      type,
      className: combinedClasses,
      disabled: disabled || loading,
      onClick: disabled || loading ? undefined : onClick,
    },
    children: loading ? 'Loading...' : label,
  };
}

/**
 * Button element representation
 * (Simplified for testing - in real React this would be JSX.Element)
 */
export interface IButtonElement {
  type: string;
  props: {
    type: 'button' | 'submit' | 'reset';
    className: string;
    disabled: boolean;
    onClick?: () => void;
  };
  children: string;
}

export default Button;
