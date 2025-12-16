import { memo } from "react";

import {
  ActionIcon,
  Avatar,
  Button,
  Divider,
  Flex,
  Group,
  Menu,
  Modal,
  Text,
} from "@mantine/core";

import { IconLock, IconPencil, IconWorld } from "@tabler/icons-react";

interface ModalProps {
  openModal: boolean;
  updateOpenModal: (openModal: boolean) => void;
}

const ModalWorkspaceSetting = memo((props: ModalProps) => {
  return (
    <Modal
      opened={props.openModal}
      onClose={() => props.updateOpenModal(false)}
      title="Настройки рабочего пространства"
      yOffset="5.5vh"
      xOffset={0}
      radius="lg"
    >
      <Group>
        <Avatar
          src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-9.png"
          radius="xl"
          size="lg"
        />
        <Flex direction="column">
          <Flex align="center">
            <Text size="lg" fw={500} mr="5px">
              React Projects
            </Text>
            <ActionIcon variant="subtle" size="25px" color="gray">
              <IconPencil size="15px" />
            </ActionIcon>
          </Flex>
          <Flex align="center">
            <IconLock size="15px" />
            <Text c="dimmed" size="xs" ml="2.5px">
              Приватная
            </Text>
          </Flex>
        </Flex>
      </Group>
      <Text size="sm" mt="10px">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </Text>
      <Flex mt="10px">
        <Text size="md" fw="600">
          Видимость рабочего пространства
        </Text>
      </Flex>
      <Divider mt="5px" />
      <Flex mt="5px" align="self-start">
        <Text size="sm">
          <Text size="sm" component="span" mr="5px">
            <IconLock
              size="15px"
              color="red"
              style={{ verticalAlign: "-1.7px" }}
            />
          </Text>
          Приватная – Приватное рабочее пространство. Оно не индексируется и не
          видно никому кроме участников
        </Text>
      </Flex>
      <Menu position="right-start" offset={3.5}>
        <Menu.Target>
          <Button variant="default" mt="7px">
            Изменить
          </Button>
        </Menu.Target>
        <Menu.Dropdown maw="250px">
          <Menu.Label>Изменение видимости</Menu.Label>
          <Menu.Item>
            <Flex direction="column">
              <Flex>
                <IconLock size="20px" />
                <Text size="sm" ml="5px" fw={500}>
                  Приватная
                </Text>
              </Flex>
              <Text c="dimmed" size="xs">
                Приватное рабочее пространство. Оно не индексируется и не видно
                никому кроме участников.
              </Text>
            </Flex>
          </Menu.Item>
          <Menu.Item>
            <Flex direction="column">
              <Flex>
                <IconWorld size="20px" />
                <Text size="sm" ml="5px" fw={500}>
                  Публичная
                </Text>
              </Flex>
              <Text c="dimmed" size="xs">
                Публичное рабочее пространство. Оно видно всем, у кого есть
                ссылка. Добавлять и редактировать доски рабочего пространства
                могут только те, кого в него пригласили.
              </Text>
            </Flex>
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>
      <Flex direction="column" mt="25px">
        <Button variant="default">Сохранить</Button>
      </Flex>
    </Modal>
  );
});

export default ModalWorkspaceSetting;
