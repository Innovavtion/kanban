import { Menu, ActionIcon } from "@mantine/core";

import {
  IconDots,
  IconHexagonPlus,
  IconCopy,
  IconDragDrop,
  IconColorFilter,
  IconArchive,
  IconTrash,
} from "@tabler/icons-react";

export default function MenuBoard() {
  return (
    <Menu position="bottom-end" offset={3.5}>
      <Menu.Target>
        <ActionIcon variant="default" size="27px" radius="md">
          <IconDots size="19px" />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>List</Menu.Label>
        <Menu.Item leftSection={<IconHexagonPlus size={14} />}>
          Добавить карточку
        </Menu.Item>
        <Menu.Item leftSection={<IconCopy size={14} />}>
          Копирование списка
        </Menu.Item>
        <Menu.Item leftSection={<IconDragDrop size={14} />}>
          Перемещение списка
        </Menu.Item>
        <Menu.Item leftSection={<IconColorFilter size={14} />}>
          Изменить цвет списка
        </Menu.Item>
        <Menu.Item leftSection={<IconArchive size={14} />}>
          Архивировать список
        </Menu.Item>
        <Menu.Item color="red" leftSection={<IconTrash size={14} />}>
          Удалить список
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
