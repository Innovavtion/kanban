import MenuCover from "./MenuCover/MenuCover";
import MenuBadge from "./MenuBadge/MenuBadge";

import { ActionIcon, Flex, Text, Menu } from "@mantine/core";

import {
  IconArchive,
  IconCopy,
  IconDots,
  IconTrash,
} from "@tabler/icons-react";

export default function MenuTask() {
  return (
    <>
      <Menu position="left-start" offset={3.5}>
        <Menu.Target>
          <ActionIcon variant="subtle" color="white" size="lg" radius="lg">
            <IconDots size="20px" />
          </ActionIcon>
        </Menu.Target>
        <Menu.Dropdown maw="250px">
          <Menu.Label>Task</Menu.Label>
          <Menu.Item>
            <MenuCover />
          </Menu.Item>
          <Menu.Item>
            <MenuBadge />
          </Menu.Item>
          <Menu.Item>
            <Flex direction="column">
              <Flex>
                <IconCopy size="20px" />
                <Text size="sm" ml="10px">
                  Копировать карточку
                </Text>
              </Flex>
            </Flex>
          </Menu.Item>
          <Menu.Item>
            <Flex direction="column">
              <Flex>
                <IconArchive size="20px" />
                <Text size="sm" ml="10px">
                  Архивировать
                </Text>
              </Flex>
            </Flex>
          </Menu.Item>
          <Menu.Item color="red">
            <Flex direction="column">
              <Flex>
                <IconTrash size="20px" />
                <Text size="sm" ml="10px">
                  Удалить
                </Text>
              </Flex>
            </Flex>
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>
    </>
  );
}
