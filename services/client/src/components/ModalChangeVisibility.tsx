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
import ComboxUserParcipant from "./ComboxUserParcipant";
import { IconUsersPlus } from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";

export default function ModalChangeVisibility() {
  const [openedm, { open, close }] = useDisclosure(false);

  return (
    <>
      <Button variant="default" leftSection={<IconUsersPlus />} onClick={open}>
        Поделиться
      </Button>
      <Modal
        opened={openedm}
        onClose={close}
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
                  <Button variant="default" onClick={open}>
                    Принять
                  </Button>
                  <Button variant="default" onClick={open}>
                    Отклонить
                  </Button>
                </Flex>
              </Group>
            </Tabs.Panel>
          </Tabs>
        </Flex>
      </Modal>
    </>
  );
}
