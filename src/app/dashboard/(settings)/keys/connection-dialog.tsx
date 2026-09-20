'use client';

import {
  type SubmitEventHandler,
  useCallback,
  useState,
  useTransition,
} from 'react';
import { cn } from 'cn';
import { IngressInput } from 'livekit-server-sdk';
import { AlertTriangleIcon } from 'lucide-react';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Field, FieldLabel } from '@/components/ui/field';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { SpinnerButton } from '@/components/ui/spinner-button';
import { toast } from '@/components/ui/toast';
import { createUserIngress } from '@/actions/ingress';

export type ConnectionDialogProps = { isReset?: boolean };

const ingressTypes = [
  { label: 'RTMP', value: IngressInput.RTMP_INPUT },
  { label: 'WHIP', value: IngressInput.WHIP_INPUT },
] satisfies { label: string; value: IngressInput }[];

export const ConnectionDialog = ({ isReset }: ConnectionDialogProps) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [ingressType, setIngressType] = useState<number>(
    IngressInput.RTMP_INPUT
  );
  const [isPending, startTransition] = useTransition();

  const handleSubmit = useCallback<SubmitEventHandler<HTMLFormElement>>(
    e => {
      e.preventDefault();
      startTransition(async () => {
        try {
          await createUserIngress(ingressType);

          toast.add({ type: 'success', title: 'Ingress created.' });
          setDialogOpen(false);
        } catch (err) {
          toast.add({
            type: 'error',
            title: "Couldn't generate connection",
            description:
              err instanceof Error
                ? err.message
                : 'Something went wrong while trying to create an ingress.',
          });
        }
      });
    },
    [ingressType]
  );

  return (
    <>
      <Button
        variant={isReset ? 'default' : 'primary'}
        onClick={() => setDialogOpen(true)}
        className={cn(isReset && 'ms-auto')}
      >
        {isReset ? 'Reset' : 'Generate'}
      </Button>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {isReset ? 'Reset connection' : 'Generate connection'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className='flex w-full flex-col gap-2'>
            <Field>
              <FieldLabel>Connection protocol</FieldLabel>
              <Select
                items={ingressTypes}
                value={ingressType}
                onValueChange={value => setIngressType(Number(value))}
                disabled={isPending}
              >
                <SelectTrigger>
                  <SelectValue placeholder='Protocol' />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {ingressTypes.map(({ label, value }) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>

            {isReset && (
              <Alert variant='destructive'>
                <AlertTriangleIcon />
                <AlertDescription>
                  This action will invalidate your current connection, and reset
                  all active streams using it.
                </AlertDescription>
              </Alert>
            )}
            <DialogFooter className='mt-2'>
              <DialogClose
                disabled={isPending}
                render={<Button type='button' />}
              >
                Cancel
              </DialogClose>
              <SpinnerButton
                type='submit'
                variant='primary'
                disabled={isPending}
                showSpinner={isPending}
              >
                Confirm
              </SpinnerButton>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};
