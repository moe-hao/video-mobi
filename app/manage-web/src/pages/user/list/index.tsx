import TablePagination from "@app/manage-web/components/pagination/pagination";
import { useUserListState, useUpdateUserStatus, type UserListParams } from "@app/manage-web/hooks/user";
import { Button, Dropdown, Input, Label, Link, Table } from "@heroui/react";
import { useCallback, useState } from "react";
import { useEnterSearch } from "@app/manage-web/utils/enter-search";
import { UserStatus } from "@lib/common/consts/user";
import { useToast } from "@app/manage-web/contexts/toast-context";

export default function UserList() {
  const { fetchUpdateUserStatus } = useUpdateUserStatus();
  const toast = useToast();
  const [search, setSearch] = useState('');
  const [params, setParams] = useState<UserListParams>({ page: 1, size: 20, search: '' });
  const { userListState, refresh } = useUserListState(params);

  const handleSearch = useCallback((page = 1, size = params.size) => {
    const next: UserListParams = { page, size, search };
    if (next.page === params.page && next.size === params.size && next.search === params.search) {
      refresh();
    } else {
      setParams(next);
    }
  }, [params, refresh, search]);

  useEnterSearch(useCallback(() => handleSearch(1), [handleSearch]));

  const handleUpdateUserStatus = useCallback(async (userId: number, userStatus: UserStatus) => {
    try {
      await fetchUpdateUserStatus({ userId, userStatus });
      toast.add({
        title: userStatus === UserStatus.Blacklisted ? "已加入黑名单" : "已解除黑名单",
        variant: "success",
      });
      await refresh();
    } catch (e) {
      toast.add({
        title: "操作失败",
        description: e instanceof Error ? e.message : "未知错误",
        variant: "danger",
      });
    }
  }, [fetchUpdateUserStatus, toast, refresh]);

  const handlePageChange = useCallback((page: number) => handleSearch(page, params.size), [handleSearch, params.size]);

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="text-lg font-semibold text-gray-700">用户列表</div>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-4" data-enter-search>
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          {/* <Label>Email: </Label> */}
          <Input value={search} onChange={(e) => setSearch(e.target.value)} variant="secondary" placeholder="搜索ID/用户名/邮箱" className="w-full sm:w-72" />
        </div>
        <Button variant="primary" size="sm" onClick={() => handleSearch(1)}>查询</Button>
        <div className="flex-1"></div>
        {/* <Button variant="primary" size="sm">添加用户</Button> */}
      </div>
      <Table>
        <Table.ScrollContainer>
          <Table.Content aria-label="Team members" className="mobile-stack whitespace-nowrap">
            <Table.Header>
              <Table.Column isRowHeader>ID</Table.Column>
              <Table.Column>编号</Table.Column>
              <Table.Column>来源</Table.Column>
              <Table.Column>用户名</Table.Column>
              <Table.Column>邮箱</Table.Column>
              <Table.Column>会员状态</Table.Column>
              <Table.Column>过期时间</Table.Column>
              <Table.Column>金币余额</Table.Column>
              <Table.Column>创建时间</Table.Column>
              <Table.Column>更新时间</Table.Column>
              <Table.Column>操作</Table.Column>
            </Table.Header>
            <Table.Body>
              {
                userListState.list?.map((item) => (
                  <Table.Row key={item.id}>
                    <Table.Cell>{item.id}</Table.Cell>
                    <Table.Cell>{item.bizId}</Table.Cell>
                    <Table.Cell>{item.productHost}</Table.Cell>
                    <Table.Cell>{item.username}</Table.Cell>
                    <Table.Cell>{item.email}</Table.Cell>
                    <Table.Cell>{item.memberStatus}</Table.Cell>
                    <Table.Cell>{item.expireTime}</Table.Cell>
                    <Table.Cell>{item.coinNum}</Table.Cell>
                    <Table.Cell>{item.createTime}</Table.Cell>
                    <Table.Cell>{item.updateTime}</Table.Cell>
                    <Table.Cell>
                      <Dropdown>
                        <Link className={`no-underline hover:underline mr-2 ${item.userStatus === UserStatus.Blacklisted ? "" : "text-danger"}`}>
                          {item.userStatus === UserStatus.Blacklisted ? "解除黑名单" : "加入黑名单"}
                        </Link>
                        <Dropdown.Popover>
                          <Dropdown.Menu
                            onAction={(key) => {
                              if (key === "confirm") {
                                const nextStatus = item.userStatus === UserStatus.Blacklisted ? UserStatus.Normal : UserStatus.Blacklisted;
                                void handleUpdateUserStatus(item.id, nextStatus);
                              }
                            }}
                          >
                            <Dropdown.Item variant="danger" id="confirm">
                              <Label>{item.userStatus === UserStatus.Blacklisted ? "确认解除" : "确认拉黑"}</Label>
                            </Dropdown.Item>
                            <Dropdown.Item id="cancel">
                              <Label>取消</Label>
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown.Popover>
                      </Dropdown>
                    </Table.Cell>
                  </Table.Row>
                ))
              }
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
      <TablePagination
        page={params.page}
        size={params.size}
        total={userListState.total || 0}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
