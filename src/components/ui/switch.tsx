'use client';

import type { ChangeEventHandler, ComponentProps } from 'react';
import { cn } from 'cn';

type SwitchProps = Omit<ComponentProps<'input'>, 'size' | 'type'> & {
  size?: 'sm' | 'default';
  onCheckedChange?: (checked: boolean) => void;
};

export const Switch = ({
  size = 'default',
  onChange,
  onCheckedChange,
  className,
  ...props
}: SwitchProps) => {
  const handleChange: ChangeEventHandler<HTMLInputElement> = event => {
    onChange?.(event);
    onCheckedChange?.(event.currentTarget.checked);
  };

  return (
    <input
      type='checkbox'
      role='switch'
      data-slot='switch'
      data-size={size}
      onChange={handleChange}
      className={cn(
        "peer relative inline-flex shrink-0 appearance-none items-center rounded-full border-2 border-transparent bg-input/90 transition-all outline-none group-has-focus-visible/field-label:border-transparent group-has-focus-visible/field-label:ring-0 before:absolute before:-inset-x-3 before:-inset-y-2 before:content-[''] checked:border-primary checked:bg-primary group-has-focus-visible/field-label:checked:border-primary focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-6 data-[size=default]:w-11 data-[size=sm]:h-4 data-[size=sm]:w-7 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        // Thumb
        "after:pointer-events-none after:absolute after:inset-s-0 after:top-0 after:block after:shrink-0 after:rounded-full after:bg-background after:shadow-sm after:ring-0 after:transition-[inset-inline-start] after:content-[''] data-[size=default]:after:size-5 data-[size=default]:checked:after:inset-s-5 data-[size=sm]:after:size-3 data-[size=sm]:checked:after:inset-s-3 dark:after:bg-foreground dark:checked:after:bg-primary-foreground",
        className
      )}
      {...props}
    />
  );
};
