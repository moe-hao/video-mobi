import type { ProductSelect } from "@lib/repo/models/product";
import type { SubscriptionChannelOperation } from "./subscription-chennel-operation";
import type { SubscriptionSelect } from "@lib/repo/models/subscription";
import { antomProxy } from "@lib/repo/proxy/payment/antom";
import { subscriptionDao } from "@lib/repo/dao/subscription.dao";
import { SubscriptionStatus } from "@lib/common/consts/subscription";

export class SubscriptionChannelOperationAtom implements SubscriptionChannelOperation {
    constructor(
        private productInfo: ProductSelect,
        private subscriptionInfo: SubscriptionSelect
    ) { }

    async cancel(): Promise<void> {
        await antomProxy.cancelSubscription(this.productInfo.host, this.subscriptionInfo.subscriptionNo, this.subscriptionInfo.createTime);
        await subscriptionDao.updateSubscriptionById(this.subscriptionInfo.id, {
            subscriptionStatus: SubscriptionStatus.Cancel
        });
    }
}
