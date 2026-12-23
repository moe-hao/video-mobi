import { useAuthCheck } from "@app/manage-web/hooks/user";
import ChangePasswordModal from "@app/manage-web/components/change-password-modal";
import { Button, Form, Input, Label, TextField } from "@heroui/react";
import { useEffect, useState } from "react";

export default function SettingInfo() {
  const { user } = useAuthCheck();

  useEffect(() => {
    document.title = "个人设置";
  }, []);

  const [isOpenChangePassword, setIsOpenChangePassword] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="text-lg font-bold">个人设置</div>
      </div>
      <Form className="flex w-full max-w-96 flex-col gap-4">
        <TextField name="username" type="text">
          <Label>用户名</Label>
          <Input variant="secondary" disabled value={user?.username} />
        </TextField>
        <div className="flex gap-2">
          <Button onClick={() => setIsOpenChangePassword(true)}>修改密码</Button>
        </div>
      </Form>
      <ChangePasswordModal isOpen={isOpenChangePassword} onOpenChange={setIsOpenChangePassword} />
    </div>
  );
}
