import type { ProductSelect } from "@lib/repo/models/product";
import type { SubscriptionSelect } from "@lib/repo/models/subscription";
import type { SubscriptionChannelOperation } from "./subscription-chennel-operation";
import { useePayProxy } from "@lib/repo/proxy/payment/useepay/proxy";
import { subscriptionDao } from "@lib/repo/dao/subscription.dao";
import { SubscriptionStatus } from "@lib/common/consts/subscription";
import { InternalException } from "@lib/common/exceptions/internal-exception";
import { ResultCode } from "@lib/common/consts/result";

export class SubscriptionChannelOperationUseePay implements SubscriptionChannelOperation {
    constructor(
        private productInfo: ProductSelect,
        private subscriptionInfo: SubscriptionSelect,
    ) { }

    async cancel(): Promise<void> {
        const result = await useePayProxy.cancelSubscription(this.productInfo.host, this.subscriptionInfo.subscriptionNo);
        // if (result.code != "incomplete") {
        //     throw new InternalException(ResultCode.OperationFailed.code, "Cancel useepay subscription failed");
        // }

        await subscriptionDao.updateSubscriptionById(this.subscriptionInfo.id, {
            subscriptionStatus: SubscriptionStatus.Cancel
        });
    }
}
