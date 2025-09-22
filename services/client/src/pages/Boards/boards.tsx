import {
  IconClockHour3,
  IconLayout2Filled,
  IconLayoutCardsFilled,
  IconPlus,
  IconSettings,
  IconSquarePlus,
  IconTemplate,
  IconUsers,
} from "@tabler/icons-react";
import MenuUserAvatar from "../../components/MenuUserAvatar";
import styles from "./boards.module.css";

import {
  Accordion,
  ActionIcon,
  AppShell,
  Avatar,
  Badge,
  Burger,
  Button,
  Card,
  Center,
  Divider,
  Flex,
  Group,
  Image,
  Pagination,
  ScrollArea,
  SimpleGrid,
  Text,
  Tooltip,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";
import ModalWorkspaceSetting from "../../components/ModalWorkspaceSetting";
import ModalWorkspaceUsers from "../../components/ModalWorkspaceUsers";
import ModalWorkspaceBoard from "../../components/ModalWorkspaceBoard";
import ModalCreateWorkspace from "../../components/ModalCreateWorkspace";

function chunk<T>(array: T[], size: number): T[][] {
  if (!array.length) {
    return [];
  }
  const head = array.slice(0, size);
  const tail = array.slice(size);
  return [head, ...chunk(tail, size)];
}

const cardData = chunk(
  Array(50)
    .fill(0)
    .map((_, index) => index),
  5
);

const ArrayWorkSpace = [
  {
    nameWorkSpace: "Bitrix Group",
    boards: [
      { boardName: "Название проекта" },
      { boardName: "Название проекта" },
      { boardName: "Название проекта" },
    ],
  },
  {
    nameWorkSpace: "Kanban Group",
    boards: [{ boardName: "Название проекта" }],
  },
  {
    nameWorkSpace: "React Projects",
    boards: [
      { boardName: "Название проекта" },
      { boardName: "Название проекта" },
      { boardName: "Название проекта" },
      { boardName: "Название проекта" },
      { boardName: "Название проекта" },
    ],
  },
];

export default function Boards() {
  const [opened, { toggle }] = useDisclosure();
  const [openModalWorkspaceSetting, setModalWorkspaceSetting] = useState(false);
  const [openModalWorkspaceUsers, setModalWorkspaceUsers] = useState(false);
  const [openModalWorkspaceBoard, setModalWorkspaceBoard] = useState(false);
  const [openModalCreateWorkspace, setModalCreateWorkspace] = useState(false);

  const [activePage, setPage] = useState(1);
  const ItemsCards = cardData[activePage - 1].map((item) => (
    <Card
      shadow="sm"
      padding="lg"
      radius="md"
      withBorder
      component="a"
      href="/board"
    >
      <Card.Section>
        <Image
          src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-1.png"
          height={155}
          alt="Norway"
        />
      </Card.Section>

      <Group justify="flex-start" mt="md">
        <Text fw={500}>Название проекта</Text>
      </Group>
      <Group justify="flex-start">
        <Text c="dimmed" fw={500} size="11.5px">
          React Projects
        </Text>
      </Group>
      <Group justify="flex-end" mt="lg" gap="5px">
        <Badge color="orange">JavaScript</Badge>
        <Badge color="blue">React</Badge>
      </Group>
      <Group justify="flex-end" mt="xs" gap="5px">
        <Badge color="gray">{item}</Badge>
        <Tooltip label="Tasks" position="bottom">
          <Badge color="gray">{`10 / 20`}</Badge>
        </Tooltip>
        <Tooltip label="Progress" position="bottom">
          <Badge color="gray">{`50%`}</Badge>
        </Tooltip>
      </Group>
    </Card>
  ));

  return (
    <AppShell
      header={{ height: 50 }}
      navbar={{
        width: 300,
        breakpoint: "sm",
        collapsed: { desktop: true, mobile: !opened },
      }}
      padding="lg"
    >
      <AppShell.Header>
        <Group h="100%" justify="space-between" px="md">
          <Group visibleFrom="sm" flex="1" justify="space-between">
            <Button
              variant="subtle"
              leftSection={<IconLayout2Filled size={25} />}
              component="a"
              href="/boards"
              px="5px"
            >
              <Text
                size="15px"
                fw={700}
                variant="gradient"
                gradient={{ from: "blue", to: "cyan", deg: 90 }}
              >
                KANBAN
              </Text>
            </Button>
            <MenuUserAvatar />
          </Group>

          <Group hiddenFrom="sm" justify="space-between" style={{ flex: 1 }}>
            <Burger opened={opened} onClick={toggle} size="sm" />
            <MenuUserAvatar />
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar py="md" px={4}>
        <Button
          variant="default"
          h="50px"
          leftSection={<IconLayoutCardsFilled />}
          component="a"
          href="/boards"
        >
          Доски
        </Button>

        <Group justify="space-between" mb="sm" mt="sm">
          <Text fw={500}>Рабочие пространства</Text>
        </Group>

        <ScrollArea
          h="100%"
          scrollbarSize={5}
          scrollHideDelay={0}
          pr="7px"
          style={{ width: "calc(100% + 7px)" }}
        >
          <Accordion variant="separated">
            {ArrayWorkSpace.map((item, index) => (
              <Accordion.Item value={`${index}`}>
                <Accordion.Control
                  icon={
                    <Avatar
                      src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-9.png"
                      radius="xl"
                    />
                  }
                >
                  {item.nameWorkSpace}
                </Accordion.Control>

                {item.boards.map((board) => (
                  <Accordion.Panel>
                    <Card
                      shadow="sm"
                      radius="md"
                      component="a"
                      href="/board"
                      withBorder
                    >
                      <Card.Section></Card.Section>

                      <Group justify="flex-start" my="sm">
                        <Text fw={500}> {board.boardName} </Text>
                      </Group>
                      <Group justify="flex-start" gap="5px">
                        <Badge color="orange" size="sm">
                          JavaScript
                        </Badge>
                        <Badge color="blue" size="sm">
                          React
                        </Badge>
                      </Group>
                      <Group justify="flex-start" mt="xs" gap="5px">
                        <Tooltip label="Tasks" position="bottom">
                          <Badge color="gray">{`10 / 20`}</Badge>
                        </Tooltip>
                        <Tooltip label="Progress" position="bottom">
                          <Badge color="gray">{`50%`}</Badge>
                        </Tooltip>
                      </Group>
                    </Card>
                  </Accordion.Panel>
                ))}
              </Accordion.Item>
            ))}
          </Accordion>
        </ScrollArea>
      </AppShell.Navbar>

      <AppShell.Main>
        <Flex className={styles.Content}>
          <ModalWorkspaceUsers
            openModal={openModalWorkspaceUsers}
            updateOpenModal={setModalWorkspaceUsers}
          />
          <ModalWorkspaceSetting
            openModal={openModalWorkspaceSetting}
            updateOpenModal={setModalWorkspaceSetting}
          />
          <ModalCreateWorkspace
            openModal={openModalCreateWorkspace}
            updateOpenModal={setModalCreateWorkspace}
          />

          <Flex
            className={styles.LeftContent}
            direction="column"
            gap="7px"
            w="100%"
          >
            <Button
              variant="default"
              h="50px"
              leftSection={<IconLayoutCardsFilled />}
            >
              Доски
            </Button>
            <Button variant="default" h="50px" leftSection={<IconTemplate />}>
              Шаблоны
            </Button>

            <Divider my="7px" />

            <Group justify="space-between" mb="sm">
              <Text fw={500}>Рабочие пространства</Text>
              <ActionIcon
                variant="default"
                style={{ border: "none", background: "none" }}
                onClick={() => setModalCreateWorkspace(true)}
              >
                <IconSquarePlus />
              </ActionIcon>
            </Group>

            <ScrollArea
              h="100%"
              scrollbarSize={5}
              scrollHideDelay={0}
              pr="7px"
              style={{ width: "calc(100% + 7px)" }}
            >
              <Accordion variant="separated">
                {ArrayWorkSpace.map((item, index) => (
                  <Accordion.Item value={`${index}`}>
                    <Accordion.Control
                      icon={
                        <Avatar
                          src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-9.png"
                          radius="xl"
                        />
                      }
                    >
                      {item.nameWorkSpace}
                    </Accordion.Control>

                    <Accordion.Panel>
                      <Group justify="space-between">
                        <Button
                          variant="default"
                          color="gray"
                          leftSection={<IconUsers size="20px" />}
                          w="100%"
                          onClick={() => setModalWorkspaceUsers(true)}
                        >
                          Участники
                        </Button>
                      </Group>

                      <Group justify="space-between" mt="5px">
                        <Button
                          variant="default"
                          color="gray"
                          leftSection={<IconSettings size="20px" />}
                          w="100%"
                          onClick={() => setModalWorkspaceSetting(true)}
                        >
                          Настройки
                        </Button>
                      </Group>
                    </Accordion.Panel>

                    {item.boards.map((board) => (
                      <Accordion.Panel>
                        <Card
                          shadow="sm"
                          radius="md"
                          component="a"
                          href="/board"
                          withBorder
                        >
                          <Card.Section></Card.Section>

                          <Group justify="flex-start" my="sm">
                            <Text fw={500}> {board.boardName} </Text>
                          </Group>
                          <Group justify="flex-start" gap="5px">
                            <Badge color="orange" size="sm">
                              JavaScript
                            </Badge>
                            <Badge color="blue" size="sm">
                              React
                            </Badge>
                          </Group>
                          <Group justify="flex-start" mt="xs" gap="5px">
                            <Tooltip label="Tasks" position="bottom">
                              <Badge color="gray">{`10 / 20`}</Badge>
                            </Tooltip>
                            <Tooltip label="Progress" position="bottom">
                              <Badge color="gray">{`50%`}</Badge>
                            </Tooltip>
                          </Group>
                        </Card>
                      </Accordion.Panel>
                    ))}
                  </Accordion.Item>
                ))}
              </Accordion>
            </ScrollArea>
          </Flex>

          <Divider orientation="vertical" mx="sm" />

          <Flex direction="column" w="100%">
            <ScrollArea
              h="100%"
              scrollbarSize={5}
              scrollHideDelay={0}
              pr="10px"
              style={{ width: "calc(100% + 10px)" }}
            >
              <Flex direction="column" gap="7px" w="100%">
                <Group justify="flex-start" my="sm">
                  <IconClockHour3 />
                  <Text fw={500} size="lg">
                    Недавно просмотренное
                  </Text>
                </Group>
                <SimpleGrid
                  cols={{ base: 1, sm: 2, lg: 5 }}
                  spacing={{ base: 10, sm: "sm" }}
                  verticalSpacing={{ base: "md", sm: "xl" }}
                >
                  {ItemsCards}
                </SimpleGrid>
              </Flex>

              <Flex direction="column" gap="7px" w="100%" my="sm">
                <Group
                  className={styles.WorkSpace}
                  justify="space-between"
                  my="7px"
                >
                  <Group>
                    <Avatar
                      src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-9.png"
                      radius="xl"
                    />
                    <Text fw={500} size="lg">
                      React Projects
                    </Text>
                  </Group>

                  <Group gap="5px">
                    <Group>
                      <ModalWorkspaceBoard
                        openModal={openModalWorkspaceBoard}
                        updateOpenModal={setModalWorkspaceBoard}
                      />
                      <ActionIcon
                        variant="default"
                        color="gray"
                        size="36px"
                        onClick={() => setModalWorkspaceBoard(true)}
                      >
                        <IconPlus size="20px" />
                      </ActionIcon>
                    </Group>

                    <Group>
                      <Button
                        variant="default"
                        color="gray"
                        leftSection={<IconUsers size="20px" />}
                        onClick={() => setModalWorkspaceUsers(true)}
                      >
                        Участники
                      </Button>
                    </Group>

                    <Group>
                      <Button
                        variant="default"
                        color="gray"
                        leftSection={<IconSettings size="20px" />}
                        onClick={() => setModalWorkspaceSetting(true)}
                      >
                        Настройки
                      </Button>
                    </Group>
                  </Group>
                </Group>

                <SimpleGrid
                  cols={{ base: 1, sm: 2, lg: 5 }}
                  spacing={{ base: 10, sm: "sm" }}
                  verticalSpacing={{ base: "md", sm: "xl" }}
                >
                  {ItemsCards}
                </SimpleGrid>

                <Center className={styles.Paggination} w="100%">
                  <Pagination
                    total={cardData.length}
                    value={activePage}
                    onChange={setPage}
                    size="sm"
                    radius="xl"
                    withEdges
                  />
                </Center>
              </Flex>
            </ScrollArea>
          </Flex>
        </Flex>
      </AppShell.Main>
    </AppShell>
  );
}
