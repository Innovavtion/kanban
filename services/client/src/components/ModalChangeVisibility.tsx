import { memo } from "react";

import ComboxUserParcipant from "./ComboxUserParcipant";

import {
  Avatar,
  Button,
  Flex,
  Group,
  Modal,
  Tabs,
  Text,
  TextInput,
} from "@mantine/core";

interface ModalProps {
  openModal: boolean;
  updateOpenModal: (openModal: boolean) => void;
}

const ModalChangeVisibility = memo((props: ModalProps) => {
  return (
    <Modal
      opened={props.openModal}
      onClose={() => props.updateOpenModal(false)}
      title="Поделиться доской"
      yOffset="5.5vh"
      xOffset={0}
      radius="lg"
    >
      <Flex direction="column" gap="md">
        <Flex justify="space-between" gap="7px" w="100%">
          <TextInput placeholder="Адрес электронной почты или имя" w="70%" />
          <Button variant="default" w="30%">
            Поделиться
          </Button>
        </Flex>
        <Tabs defaultValue="parcipant">
          <Tabs.List grow>
            <Tabs.Tab value="parcipant">Участник доски</Tabs.Tab>
            <Tabs.Tab value="accession">Запросы на присоединение</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="parcipant">
            <Group pt="md">
              <Avatar
                src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-9.png"
                radius="xl"
              />
              <Flex direction="row" justify="space-between" w="86.7%">
                <Flex direction="column">
                  <Text size="sm" fw={500}>
                    Nikita Devw
                  </Text>
                  <Text c="dimmed" size="xs">
                    nikitadevw@gmail.com
                  </Text>
                </Flex>
                <ComboxUserParcipant />
              </Flex>
            </Group>
            <Group pt="md">
              <Avatar
                src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-7.png"
                radius="xl"
              />
              <Flex direction="row" justify="space-between" w="86.7%">
                <Flex direction="column">
                  <Text size="sm" fw={500}>
                    First Last
                  </Text>
                  <Text c="dimmed" size="xs">
                    user@gmail.com
                  </Text>
                </Flex>
                <ComboxUserParcipant />
              </Flex>
            </Group>
          </Tabs.Panel>

          <Tabs.Panel value="accession">
            <Group pt="md">
              <Avatar
                src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-9.png"
                radius="xl"
              />
              <Flex direction="row" justify="space-between" w="86.7%">
                <Flex direction="column">
                  <Text size="sm" fw={500}>
                    Nikita Devw
                  </Text>
                  <Text c="dimmed" size="xs">
                    nikitadevw@gmail.com
                  </Text>
                </Flex>
                <Button variant="default">Принять</Button>
                <Button variant="default">Отклонить</Button>
              </Flex>
            </Group>
          </Tabs.Panel>
        </Tabs>
      </Flex>
    </Modal>
  );
});

export default ModalChangeVisibility;
