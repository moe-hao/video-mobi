import { useNormalPaymentOptionList } from "@app/manage-web/hooks/product";
import { Autocomplete, Description, EmptyState, Label, ListBox, SearchField, useFilter } from "@heroui/react";
import { memo, useCallback, useState } from "react";

function PaymentOptionSelect({ className, value, onChange }: { className?: string, value: number | "", onChange: (paymentOptionId: number) => void }) {
  const { normalPaymentOptionList } = useNormalPaymentOptionList();
  const [searchValue, setSearchValue] = useState("");
  const { contains } = useFilter({ sensitivity: "base" });
  const handleChange = useCallback((key: unknown) => onChange(Number(key) || 0), [onChange]);

  return (
    <Autocomplete
      aria-label="选择支付选项"
      className={className}
      variant="secondary"
      placeholder="选择支付选项"
      selectionMode="single"
      defaultValue={value}
      onChange={handleChange}
    >
      <Label />
      <Autocomplete.Trigger>
        <Autocomplete.Value />
        <Autocomplete.ClearButton />
        <Autocomplete.Indicator />
      </Autocomplete.Trigger>
      <Description />
      <Autocomplete.Popover>
        <Autocomplete.Filter
          filter={contains}
          inputValue={searchValue}
          onInputChange={setSearchValue}
        >
          <SearchField aria-label="搜索支付选项" autoFocus variant="secondary">
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input placeholder="搜索支付选项" />
            </SearchField.Group>
          </SearchField>
          <ListBox renderEmptyState={() => <EmptyState>没有找到支付选项</EmptyState>}>
            {normalPaymentOptionList.map((item) => (
              <ListBox.Item key={item.id} id={item.id} textValue={item.name}>
                <Label>[{item.id}] {item.name}</Label>
                <ListBox.ItemIndicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </Autocomplete.Filter>
      </Autocomplete.Popover>
    </Autocomplete>
  )
}

export default memo(PaymentOptionSelect);
