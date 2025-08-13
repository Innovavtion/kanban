import {
  IconSettings,
  IconDots,
  IconPhoto,
  IconTrash,
  IconCopy,
  IconInfoCircle,
  IconArchive,
  IconUsersPlus,
  IconLock,
} from "@tabler/icons-react";
import { Menu, ActionIcon, Divider, Avatar, Flex } from "@mantine/core";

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

        <Flex justify="space-between" align="center" p="5px">
          <Avatar.Group>
            <Avatar
              src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-9.png"
              radius="xl"
              size="35px"
              bd="none"
            />
            <Avatar
              src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-7.png"
              radius="xl"
              size="35px"
              bd="none"
            />
            <Avatar size="35px" bd="none">
              +3
            </Avatar>
          </Avatar.Group>

          <ActionIcon variant="default" size="36px">
            <IconLock size="20px" />
          </ActionIcon>
        </Flex>

        <Divider />

        <Menu.Item leftSection={<IconInfoCircle size={14} />}>
          О Доске
        </Menu.Item>
        <Menu.Item leftSection={<IconUsersPlus size={14} />}>
          Поделиться
        </Menu.Item>
        <Menu.Item leftSection={<IconPhoto size={14} />}>Сменить фон</Menu.Item>
        <Menu.Item leftSection={<IconArchive size={14} />}>Архив</Menu.Item>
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
