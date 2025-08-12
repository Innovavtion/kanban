import {
  IconSettings,
  IconDots,
  IconPhoto,
  IconTrash,
  IconCopy,
  IconInfoCircle,
} from "@tabler/icons-react";
import { Menu, ActionIcon, Divider } from "@mantine/core";

export default function MenuBoard() {
  return (
    <Menu position="bottom-end" offset={3.5}>
      <Menu.Target>
        <ActionIcon variant="default" size="36px">
          <IconDots size="19px" />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>Board</Menu.Label>
        <Menu.Item leftSection={<IconInfoCircle size={14} />}>
          О Доске
        </Menu.Item>
        <Menu.Item leftSection={<IconPhoto size={14} />}>Сменить фон</Menu.Item>
        <Menu.Item leftSection={<IconSettings size={14} />}>
          Настройки
        </Menu.Item>

        <Divider />

        <Menu.Item leftSection={<IconCopy size={14} />}>
          Копировать доску
        </Menu.Item>
        <Menu.Item color="red" leftSection={<IconTrash size={14} />}>
          Удалить доску
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
