import React, { useEffect } from 'react';
import toast, { Toaster, useToasterStore } from 'react-hot-toast';

const useLimitToasts = (limit: number) => {
  const { toasts } = useToasterStore();

  useEffect(() => {
    toasts
      .filter((t) => t.visible) // Only consider visible toasts
      .filter((_, i) => i >= limit) // Is toast index over limit?
      .forEach((t) => toast.dismiss(t.id)); // Dismiss – Use toast.remove(t.id) for no exit animation
  }, [toasts, limit]);
};

export function ToasterWithLimit({
  limit = 10,
  ...props
}: React.ComponentProps<typeof Toaster> & {
  limit?: number;
}) {
  useLimitToasts(limit);
  return <Toaster {...props} />;
}
