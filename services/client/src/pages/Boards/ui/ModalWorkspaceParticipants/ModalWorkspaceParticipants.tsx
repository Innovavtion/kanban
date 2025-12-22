import { memo } from "react";

import ComboxUserParcipant from "@/shared/ui/ComboxUserParcipant";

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

import { IconCheck, IconLink, IconX } from "@tabler/icons-react";

interface ModalProps {
  openModal: boolean;
  updateOpenModal: (openModal: boolean) => void;
}

const ModalWorkspaceParticipants = memo((props: ModalProps) => {
  return (
    <Modal
      opened={props.openModal}
      onClose={() => props.updateOpenModal(false)}
      title="Пользователи рабочего пространства"
      yOffset="5.5vh"
      xOffset={0}
      radius="lg"
    >
      <Flex direction="column" gap="md">
        <Flex justify="space-between" gap="7px" w="100%">
          <Button
            leftSection={<IconLink size="18px" />}
            variant="default"
            w="100%"
          >
            Пригласить с помощью ссылки
          </Button>
        </Flex>
        <Tabs defaultValue="parcipant">
          <Tabs.List grow>
            <Tabs.Tab value="parcipant">Участник</Tabs.Tab>
            <Tabs.Tab value="accession">Запросы</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="parcipant">
            <TextInput placeholder="Имя пользователя" mt="15px" />
            <Group pt="md">
              <Flex direction="row" justify="space-between" w="100%">
                <Flex gap="15px">
                  <Avatar
                    src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-9.png"
                    radius="xl"
                  />
                  <Flex direction="column">
                    <Text size="sm" fw={500}>
                      Nikita Devw
                    </Text>
                    <Text c="dimmed" size="xs">
                      nikitadevw@gmail.com
                    </Text>
                  </Flex>
                </Flex>
                <Flex>
                  <ComboxUserParcipant />
                </Flex>
              </Flex>
            </Group>
            <Group pt="md">
              <Flex direction="row" justify="space-between" w="100%">
                <Flex gap="15px">
                  <Avatar
                    src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-7.png"
                    radius="xl"
                  />
                  <Flex direction="column">
                    <Text size="sm" fw={500}>
                      First Last
                    </Text>
                    <Text c="dimmed" size="xs">
                      user@gmail.com
                    </Text>
                  </Flex>
                </Flex>
                <Flex>
                  <ComboxUserParcipant />
                </Flex>
              </Flex>
            </Group>
          </Tabs.Panel>

          <Tabs.Panel value="accession">
            <TextInput placeholder="Имя пользователя" mt="15px" />
            <Group pt="md">
              <Flex direction="row" justify="space-between" w="100%">
                <Flex gap="15px">
                  <Avatar
                    src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-9.png"
                    radius="xl"
                  />
                  <Flex direction="column">
                    <Text size="sm" fw={500}>
                      Nikita Devw
                    </Text>
                    <Text c="dimmed" size="xs">
                      nikitadevw@gmail.com
                    </Text>
                  </Flex>
                </Flex>
                <Flex gap="5px">
                  <Button variant="default">
                    <IconCheck />
                  </Button>
                  <Button variant="default">
                    <IconX />
                  </Button>
                </Flex>
              </Flex>
            </Group>
          </Tabs.Panel>
        </Tabs>
      </Flex>
    </Modal>
  );
});

export default ModalWorkspaceParticipants;
