import { useChangePassword } from "@app/manage-web/hooks/user";
import { Button, FieldError, Input, Label, Modal, TextField } from "@heroui/react";
import { useState } from "react";

interface ChangePasswordModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ChangePasswordModal({ isOpen, onOpenChange }: ChangePasswordModalProps) {
  const { fetchChangePassword } = useChangePassword();
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const isConfirmPasswordInvalid = confirmPassword !== newPassword;

  const handleConfirm = async () => {
    await fetchChangePassword(oldPassword, newPassword);
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
    onOpenChange(false);
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <Button className="hidden" aria-hidden="true">修改密码</Button>
      <Modal.Backdrop isDismissable={false}>
        <Modal.Container size="lg">
          <Modal.Dialog aria-label="修改密码" className="gray-100 sm:min-w-[600px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>修改密码</Modal.Heading>
            </Modal.Header>
            <Modal.Body className="flex flex-col gap-4 p-2">
              <div className="flex flex-row items-center gap-4 text-right h-12">
                <Label className="w-24 shrink-0">输入密码: </Label>
                <Input variant="secondary" className="w-full" type="password" onChange={(e) => setOldPassword(e.target.value)} />
              </div>
              <div className="flex flex-row items-center gap-4 text-right h-12">
                <Label className="w-24 shrink-0">输入新密码: </Label>
                <Input variant="secondary" className="w-full" type="password" onChange={(e) => setNewPassword(e.target.value)} />
              </div>
              <TextField isInvalid={isConfirmPasswordInvalid} className="h-12">
                <div className="flex flex-row items-center gap-4 text-right">
                  <Label className="w-24 shrink-0">确认新密码: </Label>
                  <Input variant="secondary" className="w-full" type="password" onChange={(e) => setConfirmPassword(e.target.value)} />
                </div>
                <FieldError className="text-right">两次输入密码不一致</FieldError>
              </TextField>
            </Modal.Body>
            <Modal.Footer>
              <Button isDisabled={isConfirmPasswordInvalid} onClick={handleConfirm}>
                确认修改
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
