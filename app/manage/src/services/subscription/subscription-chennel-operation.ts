import { PaymentChannel } from "@lib/common/consts/payment";
import type { ProductSelect } from "@lib/repo/models/product";
import type { SubscriptionSelect } from "@lib/repo/models/subscription";
import { SubscriptionChannelOperationAtom } from "./subscription-chennel-operation-atom";
import { SubscriptionChannelOperationUseePay } from "./subscription-chennel-operation-useepay";
import { InternalException } from "@lib/common/exceptions/internal-exception";
import { ResultCode } from "@lib/common/consts/result";

export interface SubscriptionChannelOperation {
    cancel(): Promise<void>
}

export function createSubscriptionChannelOperation(productInfo: ProductSelect, subscriptionInfo: SubscriptionSelect): SubscriptionChannelOperation {
    switch (subscriptionInfo.subscriptionChannel) {
        case PaymentChannel.Antom:
            return new SubscriptionChannelOperationAtom(productInfo, subscriptionInfo);
        case PaymentChannel.UseePay:
            return new SubscriptionChannelOperationUseePay(productInfo, subscriptionInfo);
        default:
            throw new InternalException(ResultCode.OperationFailed.code, `Unsupported subscription channel: ${subscriptionInfo.subscriptionChannel}`);
    }
}
