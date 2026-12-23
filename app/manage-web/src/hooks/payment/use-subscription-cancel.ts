import { useCallback } from "react";
import { request } from "@app/manage-web/utils/request";

export function useSubscriptionCancel() {
  const cancelSubscription = useCallback(async (subscriptionId: number) => {
    await request('/api/subscription/cancel', { method: 'POST', body: { subscriptionId } });
  }, []);

  return { cancelSubscription };
}
