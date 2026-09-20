'use client';

import {
  type ComponentProps,
  useCallback,
  useState,
  useTransition,
} from 'react';
import { cn } from 'cn';
import { CheckIcon, CopyIcon, EyeIcon, EyeOffIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Field, FieldContent } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import { toast } from '@/components/ui/toast';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { SettingsRow } from '@/components/layout/settings';
import { updateStreamSettings } from '@/actions/stream';

type SettingsItemProps = {
  field?: string;
  title: string;
  description?: string;
  orientation?: 'horizontal' | 'vertical';
};

type InputSettingsItemProps = SettingsItemProps &
  ComponentProps<typeof Input> & { canCopy?: boolean; secret?: boolean };

export const InputSettingsItem = ({
  field,
  title,
  description,
  value,
  canCopy,
  secret,
  ...props
}: InputSettingsItemProps) => {
  const [hidden, setHidden] = useState(true);

  return (
    <SettingsRow
      title={title}
      description={description}
      descriptionId={`${field}-description`}
      htmlFor={field}
      orientation='vertical'
    >
      <div className='relative'>
        <Input
          id={field}
          aria-describedby={`${field}-description`}
          type={secret && hidden ? 'password' : 'text'}
          className={cn(
            'w-full',
            (canCopy || secret) && 'pe-10',
            canCopy && secret && 'pe-19.5'
          )}
          value={value}
          {...props}
        />
        {(canCopy || secret) && (
          <div className='absolute inset-e-0 top-0 space-x-0.5'>
            {secret && (
              <SettingsHideButton
                value={hidden}
                onToggle={setHidden}
                disabled={!value}
              />
            )}
            {canCopy && <SettingsCopyButton value={value} />}
          </div>
        )}
      </div>
    </SettingsRow>
  );
};

type SwitchSettingsItemProps = Omit<SettingsItemProps, 'children'> &
  ComponentProps<typeof Switch>;

export const SwitchSettingsItem = ({
  field,
  title,
  description,
  checked = false,
  disabled,
}: SwitchSettingsItemProps) => {
  const [isPending, startTransition] = useTransition();

  const handleCheckedChange = useCallback(
    (checked: boolean) => {
      if (!field) return;
      startTransition(async () => {
        try {
          await updateStreamSettings({ [field]: checked });
        } catch (err) {
          toast.add({
            type: 'error',
            title: "Couldn't update stream settings",
            description:
              err instanceof Error
                ? err.message
                : 'Something went wrong while trying to update this setting.',
          });
        }
      });
    },
    [field]
  );

  return (
    <SettingsRow
      orientation='horizontal'
      title={title}
      description={description}
      descriptionId={`${field}-description`}
      htmlFor={field}
    >
      <Switch
        id={field}
        aria-describedby={`${field}-description`}
        checked={checked}
        onCheckedChange={handleCheckedChange}
        disabled={disabled || isPending}
      />
    </SettingsRow>
  );
};

type SettingsCopyButtonProps = Pick<ComponentProps<'input'>, 'value'>;

const SettingsCopyButton = ({ value }: SettingsCopyButtonProps) => {
  const [isCopied, setIsCopied] = useState(false);
  const Icon = isCopied ? CheckIcon : CopyIcon;

  const handleClick = useCallback(() => {
    if (!value) return;

    setIsCopied(true);
    navigator.clipboard.writeText(value.toString());
    setTimeout(() => setIsCopied(false), 1500);
  }, [value]);

  return (
    <Tooltip>
      <TooltipTrigger
        onClick={handleClick}
        disabled={!value || isCopied}
        render={<Button variant='flat' icon disabled={!value || isCopied} />}
      >
        <Icon />
      </TooltipTrigger>
      <TooltipContent>Copy</TooltipContent>
    </Tooltip>
  );
};

type SettingsHideButtonProps = {
  value?: boolean;
  onToggle?: (value: boolean) => void;
  disabled?: boolean;
};

const SettingsHideButton = ({
  value,
  onToggle,
  disabled,
}: SettingsHideButtonProps) => {
  const Icon = value ? EyeIcon : EyeOffIcon;

  return (
    <Tooltip>
      <TooltipTrigger
        onClick={() => onToggle?.(!value)}
        disabled={disabled}
        render={<Button variant='flat' icon disabled={disabled} />}
      >
        <Icon />
      </TooltipTrigger>
      <TooltipContent>{value ? 'Show' : 'Hide'}</TooltipContent>
    </Tooltip>
  );
};

export type SettingsItemSkeletonProps = { withDescription?: boolean };

export const SettingsItemSkeleton = ({
  withDescription = false,
}: SettingsItemSkeletonProps) => (
  <Field orientation='horizontal'>
    <FieldContent>
      <Skeleton className='my-[calc(.5lh-.5em)] h-em w-full text-sm sm:w-32' />
      {withDescription && (
        <Skeleton className='my-[calc(.5lh-.5em)] h-em w-60 text-sm/normal md:w-96' />
      )}
    </FieldContent>
  </Field>
);
