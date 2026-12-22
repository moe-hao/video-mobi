import type { ProductSelect } from "@lib/repo/models/product";
import type { SubscriptionSelect } from "@lib/repo/models/subscription";
import type { SubscriptionChannelOperation } from "./subscription-chennel-operation";
import { useePayProxy } from "@lib/repo/proxy/payment/useepay/proxy";
import { subscriptionDao } from "@lib/repo/dao/subscription.dao";
import { SubscriptionStatus } from "@lib/common/consts/subscription";

export class SubscriptionChannelOperationUseePay implements SubscriptionChannelOperation {
    constructor(
        private productInfo: ProductSelect,
        private subscriptionInfo: SubscriptionSelect,
    ) { }

    async cancel(): Promise<void> {
        await useePayProxy.cancelSubscription(this.productInfo.host, this.subscriptionInfo.subscriptionNo);
        await subscriptionDao.updateSubscriptionById(this.subscriptionInfo.id, {
            subscriptionStatus: SubscriptionStatus.Cancel
        });
    }
}
