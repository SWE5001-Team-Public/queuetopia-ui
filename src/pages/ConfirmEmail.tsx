import { confirmEmail } from '@/api/account.api';
import { useAnimatedEllipsis } from '@/hooks/useAnimatedEllipsis';
import { ConfirmEmailRequest } from '@/types/Account';
import { useMutation } from '@tanstack/react-query';
import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useSearchParams } from 'react-router-dom';

const ConfirmEmail = () => {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email');

  const navigate = useNavigate();
  const ellipsis = useAnimatedEllipsis();

  const controller = new AbortController();

  const cancelReservationMutation = useMutation({
    mutationFn: (req: ConfirmEmailRequest) => confirmEmail(req, controller.signal),
    onSuccess: () => {
      navigate(`/login`);
    },
    onError: () => {
      navigate(`/login`);
    },
  });

  useEffect(() => {
    async function handleConfirmEmail() {
      if (!email) {
        return;
      }

      await toast.promise(
        cancelReservationMutation.mutateAsync({
          email: email,
        }),
        {
          loading: 'Confirming your email...',
          success: 'Email confirmed! You may now log in.',
        }
      );
    }

    handleConfirmEmail();

    return () => {
      controller.abort();
    };
  }, [searchParams]);

  return (
    <div className='flex h-screen w-full items-center justify-center'>
      <div className='text-center'>
        <h2 className='text-xl font-medium'>Confirming your email{ellipsis}</h2>
      </div>
    </div>
  );
};

export default ConfirmEmail;
