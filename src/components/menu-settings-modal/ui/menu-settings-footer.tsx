import { Button, Flex } from "antd";
import { useTranslation } from "react-i18next";

import styles from "./menu-settings-modal.module.css";

interface MenuSettingsFooterProps {
  onCancel: () => void;
  onReset?: () => void;
  onSave?: () => void;
  canReset?: boolean;
  canSave?: boolean;
  isSaving?: boolean;
}

export function MenuSettingsFooter({
  onCancel,
  onReset,
  onSave,
  canReset = false,
  canSave = false,
  isSaving = false,
}: MenuSettingsFooterProps) {
  const { t: tCommon } = useTranslation("common");

  return (
    <Flex className={styles.footer} justify="space-between" gap="small">
      <Button disabled={!onReset || !canReset || isSaving} onClick={onReset}>
        {tCommon("actions.reset")}
      </Button>
      <Flex gap="small">
        <Button onClick={onCancel}>{tCommon("actions.cancel")}</Button>
        <Button type="primary" loading={isSaving} disabled={!onSave || !canSave} onClick={onSave}>
          {tCommon("actions.save")}
        </Button>
      </Flex>
    </Flex>
  );
}
