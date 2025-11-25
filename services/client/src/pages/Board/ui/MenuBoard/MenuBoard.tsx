import { useState } from "react";

import MenuChangeVisibilityBoard from "./MenuChangeVisibilityBoard/MenuChangeVisibilityBoard";

import ModalChangeVisibility from "./ModalChangeVisibility/ModalChangeVisibility";
import ModalChangeBackgrounds from "./ModalChangeBackgrounds/ModalChangeBackgrounds";
import ModalBoardArchive from "./ModalArchiveBoard/ModalBoardArchive";
import ModalAboutBoard from "./ModalAboutBoard/ModalAboutBoard";

import { Menu, ActionIcon, Divider, Avatar, Flex } from "@mantine/core";

import {
  IconDots,
  IconPhoto,
  IconTrash,
  IconArchive,
  IconUsersPlus,
  IconInfoCircle,
  IconCopy,
} from "@tabler/icons-react";
import ModalCopyBoard from "./ModalCopyBoard/ModalCopyBoard";
import ModalDeleteBoard from "./ModalDeleteBoard/ModalDeleteBoard";

export default function MenuBoard() {
  const [opened, setOpened] = useState(false);

  const [openModalAboutBoard, setModalAboutBoard] = useState(false);
  const [openModalChangeVisibility, setModalChangeVisibility] = useState(false);
  const [openModalBoardArchive, setModalBoardArchive] = useState(false);
  const [openModalChangeBackgrounds, setModalChangeBackgrounds] =
    useState(false);
  const [openModalCopyBoard, setModalCopyBoard] = useState(false);
  const [openModalDeleteBoard, setModalDeleteBoard] = useState(false);

  return (
    <>
      <ModalAboutBoard
        openModal={openModalAboutBoard}
        updateOpenModal={setModalAboutBoard}
      />
      <ModalChangeVisibility
        openModal={openModalChangeVisibility}
        updateOpenModal={setModalChangeVisibility}
      />
      <ModalChangeBackgrounds
        openModal={openModalChangeBackgrounds}
        updateOpenModal={setModalChangeBackgrounds}
      />
      <ModalBoardArchive
        openModal={openModalBoardArchive}
        updateOpenModal={setModalBoardArchive}
      />
      <ModalCopyBoard
        openModal={openModalCopyBoard}
        updateOpenModal={setModalCopyBoard}
      />
      <ModalDeleteBoard
        openModal={openModalDeleteBoard}
        updateOpenModal={setModalDeleteBoard}
      />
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

          <Menu.Item
            leftSection={<IconInfoCircle size={14} />}
            onClick={() => setModalAboutBoard(true)}
          >
            О доске
          </Menu.Item>
          <Menu.Item
            leftSection={<IconUsersPlus size={14} />}
            onClick={() => setModalChangeVisibility(true)}
          >
            Поделиться
          </Menu.Item>
          <Menu.Item
            leftSection={<IconPhoto size={14} />}
            onClick={() => setModalChangeBackgrounds(true)}
          >
            Сменить фон
          </Menu.Item>
          <Menu.Item
            leftSection={<IconArchive size={14} />}
            onClick={() => setModalBoardArchive(true)}
          >
            Архив
          </Menu.Item>

          <Divider />

          <Menu.Item
            leftSection={<IconCopy size={14} />}
            onClick={() => setModalCopyBoard(true)}
          >
            Копировать доску
          </Menu.Item>
          <Menu.Item
            color="red"
            leftSection={<IconTrash size={14} />}
            onClick={() => setModalDeleteBoard(true)}
          >
            Удалить доску
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>
    </>
  );
}
