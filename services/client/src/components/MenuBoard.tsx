import {
  IconSettings,
  IconDots,
  IconPhoto,
  IconTrash,
  IconCopy,
  IconArchive,
  IconUsersPlus,
  IconInfoCircle,
} from "@tabler/icons-react";
import { Menu, ActionIcon, Divider, Avatar, Flex, Modal } from "@mantine/core";
import MenuChangeVisibilityBoard from "./MenuChangeVisibilityBoard";
import { useState } from "react";
import { useDisclosure } from "@mantine/hooks";

export default function MenuBoard() {
  const [opened, setOpened] = useState(false);
  const [openedmoadl, { open, close }] = useDisclosure(false);

  return (
    <>
      <Modal
        opened={openedmoadl}
        onClose={close}
        title="Поделиться доской"
        yOffset="5.5vh"
        xOffset={0}
        radius="lg"
      >
        <Flex direction="column" gap="md"></Flex>
      </Modal>
      <Menu
        position="bottom-end"
        offset={3.5}
        opened={opened}
        onChange={setOpened}
      >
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

            <MenuChangeVisibilityBoard />
          </Flex>

          <Divider />

          <Menu.Item leftSection={<IconInfoCircle size={14} />} onClick={open}>
            О доске
          </Menu.Item>
          <Menu.Item leftSection={<IconUsersPlus size={14} />}>
            Поделиться
          </Menu.Item>
          <Menu.Item leftSection={<IconPhoto size={14} />}>
            Сменить фон
          </Menu.Item>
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
    </>
  );
}
