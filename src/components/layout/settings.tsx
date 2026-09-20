import type { ComponentProps, PropsWithChildren } from 'react';
import { cn } from 'cn';

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from '@/components/ui/field';

import { Card, CardContent } from '../ui/card';

type SettingRowProps = Pick<
  ComponentProps<typeof Field>,
  'orientation' | 'children'
> & {
  description?: string;
  descriptionId?: string;
  htmlFor?: string;
  title: string;
  titleId?: string;
};

export const SettingsRow = ({
  orientation = 'responsive',
  description,
  descriptionId,
  htmlFor,
  title,
  titleId,
  children,
}: SettingRowProps) => (
  <FieldLabel htmlFor={htmlFor}>
    <Field orientation={orientation}>
      <FieldContent>
        <FieldTitle id={titleId}>{title}</FieldTitle>
        {description && (
          <FieldDescription id={descriptionId}>{description}</FieldDescription>
        )}
      </FieldContent>
      {children}
    </Field>
  </FieldLabel>
);

export const SettingsSection = ({ children }: PropsWithChildren) => (
  <Card>
    <CardContent>
      <FieldGroup className='gap-5'>{children}</FieldGroup>
    </CardContent>
  </Card>
);

export const SettingsPageTitle = ({
  className,
  ...props
}: ComponentProps<'h1'>) => (
  <h1
    {...props}
    className={cn('mb-4 text-3xl font-bold tracking-tight', className)}
  />
);

export const SettingsSectionTitle = ({
  className,
  ...props
}: ComponentProps<'h2'>) => (
  <h2
    {...props}
    className={cn(
      'mb-2 text-base font-medium not-first-of-type:mt-6',
      className
    )}
  />
);
