import { memo, useCallback } from "react";
import { Dropdown, Label, type Key } from "@heroui/react";

interface DeleteButtonProps {
  id: number;
  onConfirm: (id: number) => Promise<void>;
  onSuccess?: () => Promise<void>;
}

function DeleteButton({ id, onConfirm, onSuccess }: DeleteButtonProps) {
  const handleAction = useCallback(async (key: Key) => {
    if (key === "confirm") {
      await onConfirm(id);
      onSuccess?.();
    }
  }, [id, onConfirm, onSuccess]);

  return (
    <Dropdown>
      <Dropdown.Trigger className="bg-transparent px-0 h-auto min-h-0 text-danger hover:bg-transparent hover:underline mr-2">删除</Dropdown.Trigger>
      <Dropdown.Popover>
        <Dropdown.Menu onAction={handleAction}>
          <Dropdown.Item variant="danger" id="confirm">
            <Label>确认删除</Label>
          </Dropdown.Item>
          <Dropdown.Item id="cancel">
            <Label>取消删除</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}

export default memo(DeleteButton);
