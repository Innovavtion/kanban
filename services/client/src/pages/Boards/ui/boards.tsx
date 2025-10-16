import { useState } from "react";

import { ArrayLastBoards, ArrayWorkSpaces } from "../api/boards.api";

import WorkspacePagination from "./WorkspacePagination/workspacePagination";

import { Header } from "@/widgets/header";

import ModalWorkspaceSetting from "@/shared/ui/ModalWorkspaceSetting";
import ModalWorkspaceUsers from "@/shared/ui/ModalWorkspaceUsers";
import ModalWorkspaceBoard from "@/shared/ui/ModalWorkspaceBoard";
import ModalWorkspaceCreate from "@/shared/ui/ModalWorkspaceCreate";

import {
  Accordion,
  ActionIcon,
  AppShell,
  Avatar,
  Badge,
  Button,
  Card,
  Divider,
  Flex,
  Group,
  Image,
  ScrollArea,
  SimpleGrid,
  Text,
  Tooltip,
} from "@mantine/core";

import {
  IconClockHour3,
  IconLayoutCardsFilled,
  IconPlus,
  IconSettings,
  IconSquarePlus,
  IconTemplate,
  IconUsers,
} from "@tabler/icons-react";

import styles from "./boards.module.css";

export function Boards() {
  const [openModalWorkspaceSetting, setModalWorkspaceSetting] = useState(false);
  const [openModalWorkspaceUsers, setModalWorkspaceUsers] = useState(false);
  const [openModalWorkspaceBoard, setModalWorkspaceBoard] = useState(false);
  const [openModalCreateWorkspace, setModalCreateWorkspace] = useState(false);

  return (
    <AppShell
      header={{ height: 50 }}
      navbar={{
        width: 300,
        breakpoint: "sm",
        collapsed: { desktop: true },
      }}
      padding="lg"
    >
      <AppShell.Header>
        <Header />
      </AppShell.Header>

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
          <ModalWorkspaceCreate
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
                {ArrayWorkSpaces.map((workspace, index) => (
                  <Accordion.Item value={`${index}`}>
                    <Accordion.Control
                      icon={
                        <Avatar
                          src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-9.png"
                          radius="xl"
                        />
                      }
                    >
                      {workspace.title}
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

                    {workspace.boards.map((board) => (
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
                            <Text fw={500}> {board.title} </Text>
                          </Group>
                          <Group justify="flex-start" gap="5px">
                            {board.bages?.map((bage) => (
                              <Badge color={bage.color} size="sm">
                                {bage.title}
                              </Badge>
                            ))}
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
                  {ArrayLastBoards.map((board) => (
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
                        <Text fw={500}>{board.title}</Text>
                      </Group>
                      <Group justify="flex-start">
                        <Text c="dimmed" fw={500} size="11.5px">
                          {board.workspaceTitle}
                        </Text>
                      </Group>
                      <Group justify="flex-end" mt="lg" gap="5px">
                        {board.bages?.map((bage) => (
                          <Badge color={bage.color} size="sm">
                            {bage.title}
                          </Badge>
                        ))}
                      </Group>
                      <Group justify="flex-end" mt="xs" gap="5px">
                        <Tooltip label="Tasks" position="bottom">
                          <Badge color="gray">{`10 / 20`}</Badge>
                        </Tooltip>
                        <Tooltip label="Progress" position="bottom">
                          <Badge color="gray">{`50%`}</Badge>
                        </Tooltip>
                      </Group>
                    </Card>
                  ))}
                </SimpleGrid>
              </Flex>

              {ArrayWorkSpaces.map((workspace, index) => (
                <Flex direction="column" gap="7px" w="100%" my="sm" key={index}>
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
                        {workspace.title}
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

                  <WorkspacePagination
                    title={workspace.title}
                    boards={workspace.boards}
                  />
                </Flex>
              ))}
            </ScrollArea>
          </Flex>
        </Flex>
      </AppShell.Main>
    </AppShell>
  );
}
