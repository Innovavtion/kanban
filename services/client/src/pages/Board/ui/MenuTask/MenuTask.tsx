import { useState } from "react";

import MenuCover from "./MenuCover/MenuCover";
import MenuBadge from "./MenuBadge/MenuBadge";
import ModalTask from "./ModalTask/ModalTask";

import { ActionIcon, Flex, Text, Menu } from "@mantine/core";

import {
  IconArchive,
  IconCopy,
  IconCreditCard,
  IconEdit,
  IconTrash,
} from "@tabler/icons-react";

export default function MenuTask() {
  const [openModalTask, setModalTask] = useState(false);

  return (
    <>
      <ModalTask openModal={openModalTask} updateOpenModal={setModalTask} />
      <Menu position="right-start" offset={3.5}>
        <Menu.Target>
          <ActionIcon variant="default" size="36px">
            <IconEdit size="15.5px" />
          </ActionIcon>
        </Menu.Target>
        <Menu.Dropdown maw="250px">
          <Menu.Label>Card</Menu.Label>
          <Menu.Item onClick={() => setModalTask(true)}>
            <Flex direction="column">
              <Flex>
                <IconCreditCard size="20px" />
                <Text size="sm" ml="10px">
                  Открыть карточку
                </Text>
              </Flex>
            </Flex>
          </Menu.Item>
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
