import { Link, Table, Tooltip } from "@heroui/react";
import { memo } from "react";
import type { OrderListRespItem } from "@lib/common/dto/order.schema";
import { SkuType } from "@lib/common/consts/sku";
import OrderStatusPoint from "./order-status";

const COLUMN_KEYS = [
  'id',
  'bizId',
  'host',
  'platfrom',
  'userId',
  'email',
  'amount',
  'dollar',
  'orderType',
  'subscriptionPeriod',
  'subscriptionCount',
  'paymentChennel',
  'paymentTypeName',
  'orderStatus',
  'collectionBizId',
  'collectionSourceName',
  'collectionName',
  'createTime',
  'updateTime',
];

export default memo(function OrderTable({ list, visibleColumns }: { list: OrderListRespItem[]; visibleColumns: Set<string> }) {
  // HeroUI 要求至少有一列 isRowHeader，隐藏列后需动态落到第一个可见列上
  const rowHeaderKey = COLUMN_KEYS.find((key) => visibleColumns.has(key));

  return (
    <Table>
      <Table.ScrollContainer>
        <Table.Content aria-label="Team members" className="mobile-stack w-max min-w-full">
          <Table.Header>
            {visibleColumns.has('id') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'id'}>ID</Table.Column>}
            {visibleColumns.has('bizId') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'bizId'}>编号</Table.Column>}
            {visibleColumns.has('host') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'host'}>来源</Table.Column>}
            {visibleColumns.has('platfrom') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'platfrom'}>平台</Table.Column>}
            {visibleColumns.has('userId') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'userId'}>用户ID</Table.Column>}
            {visibleColumns.has('email') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'email'}>邮箱</Table.Column>}
            {visibleColumns.has('amount') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'amount'}>金额</Table.Column>}
            {visibleColumns.has('dollar') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'dollar'}>美元金额</Table.Column>}
            {visibleColumns.has('orderType') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'orderType'}>订单类型</Table.Column>}
            {visibleColumns.has('subscriptionPeriod') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'subscriptionPeriod'}>订阅周期</Table.Column>}
            {visibleColumns.has('subscriptionCount') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'subscriptionCount'}>订阅期数</Table.Column>}
            {visibleColumns.has('paymentChennel') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'paymentChennel'}>支付渠道</Table.Column>}
            {visibleColumns.has('paymentTypeName') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'paymentTypeName'}>支付方式</Table.Column>}
            {visibleColumns.has('orderStatus') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'orderStatus'}>订单状态</Table.Column>}
            {visibleColumns.has('collectionBizId') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'collectionBizId'}>剧集编号</Table.Column>}
            {visibleColumns.has('collectionSourceName') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'collectionSourceName'}>剧集原名</Table.Column>}
            {visibleColumns.has('collectionName') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'collectionName'}>剧集译名</Table.Column>}
            {visibleColumns.has('createTime') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'createTime'}>创建时间</Table.Column>}
            {visibleColumns.has('updateTime') && <Table.Column className="whitespace-nowrap" isRowHeader={rowHeaderKey === 'updateTime'}>更新时间</Table.Column>}
          </Table.Header>
          <Table.Body>
            {list?.map((item) => (
              <Table.Row key={item.id}>
                {visibleColumns.has('id') && <Table.Cell className="whitespace-nowrap">{item.id}</Table.Cell>}
                {visibleColumns.has('bizId') && (
                  <Table.Cell className="whitespace-nowrap">
                    <Tooltip delay={0} >
                      <Link>{item.bizId}</Link>
                      <Tooltip.Content placement="right">
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground truncate">{item.paymentId || '--'}</span>
                        </div>
                      </Tooltip.Content>
                    </Tooltip>
                  </Table.Cell>
                )}
                {visibleColumns.has('host') && <Table.Cell className="whitespace-nowrap">{item.host}</Table.Cell>}
                {visibleColumns.has('platfrom') && <Table.Cell className="whitespace-nowrap">{item.platfrom}</Table.Cell>}
                {visibleColumns.has('userId') && <Table.Cell className="whitespace-nowrap">{item.userId}</Table.Cell>}
                {visibleColumns.has('email') && <Table.Cell className="whitespace-nowrap">{item.email}</Table.Cell>}
                {visibleColumns.has('amount') && <Table.Cell className="whitespace-nowrap">{item.currency} {item.amount}</Table.Cell>}
                {visibleColumns.has('dollar') && <Table.Cell className="whitespace-nowrap">USD {item.dollar}</Table.Cell>}
                {visibleColumns.has('orderType') && (
                  <Table.Cell className="whitespace-nowrap">
                    {item.orderType === SkuType.Subscription ? (
                      <Tooltip delay={0} >
                        <Link>{item.orderType === SkuType.Subscription ? '订阅' : '金币'}</Link>
                        <Tooltip.Content placement="right">
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground font-medium flex-shrink-0">订阅id:</span>
                            <span className="text-muted-foreground truncate">{item.subscriptionId}</span>
                          </div>
                        </Tooltip.Content>
                      </Tooltip>
                    ) : (
                      <span>金币</span>
                    )}
                  </Table.Cell>
                )}
                {visibleColumns.has('subscriptionPeriod') && <Table.Cell className="whitespace-nowrap">{item.subscriptionPeriod}</Table.Cell>}
                {visibleColumns.has('subscriptionCount') && <Table.Cell className="whitespace-nowrap">{item.subscriptionCount}</Table.Cell>}
                {visibleColumns.has('paymentChennel') && <Table.Cell className="whitespace-nowrap">{item.paymentChennel}</Table.Cell>}
                {visibleColumns.has('paymentTypeName') && <Table.Cell className="whitespace-nowrap">{item.paymentTypeName}</Table.Cell>}
                {visibleColumns.has('orderStatus') && (
                  <Table.Cell className="whitespace-nowrap">
                    <OrderStatusPoint orderStatus={item.orderStatus} orderStatusName={item.orderStatusName} />
                  </Table.Cell>
                )}
                {visibleColumns.has('collectionBizId') && <Table.Cell className="whitespace-nowrap">{item.collectionBizId}</Table.Cell>}
                {visibleColumns.has('collectionSourceName') && (
                  <Table.Cell className="max-w-[200px]">
                    <Tooltip delay={0}>
                      <Link className="block truncate max-w-[200px]">{item.collectionSourceName}</Link>
                      <Tooltip.Content placement="bottom">
                        <span>{item.collectionSourceName}</span>
                      </Tooltip.Content>
                    </Tooltip>
                  </Table.Cell>
                )}
                {visibleColumns.has('collectionName') && (
                  <Table.Cell className="max-w-[200px]">
                    <Tooltip delay={0}>
                      <Link className="block truncate max-w-[200px]">{item.collectionName}</Link>
                      <Tooltip.Content placement="bottom">
                        <span>{item.collectionName}</span>
                      </Tooltip.Content>
                    </Tooltip>
                  </Table.Cell>
                )}
                {visibleColumns.has('createTime') && <Table.Cell className="whitespace-nowrap">{item.createTime}</Table.Cell>}
                {visibleColumns.has('updateTime') && <Table.Cell className="whitespace-nowrap">{item.updateTime}</Table.Cell>}
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
});
