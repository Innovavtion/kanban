import MenuList from "../../components/MenuList";
import MenuBoard from "../../components/MenuBoard";
import MenuUserAvatar from "../../components/MenuUserAvatar";
import {
  Accordion,
  ActionIcon,
  AppShell,
  Avatar,
  BackgroundImage,
  Badge,
  Box,
  Burger,
  Button,
  Card,
  Checkbox,
  Flex,
  Group,
  ScrollArea,
  Text,
  Tooltip,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import styles from "./board.module.css";
import {
  IconEdit,
  IconLayout2Filled,
  IconLayoutCardsFilled,
  IconPlus,
  IconUsersPlus,
} from "@tabler/icons-react";
import MenuChangeVisibilityBoard from "../../components/MenuChangeVisibilityBoard";
import ModalChangeVisibility from "../../components/ModalChangeVisibility";
import { useState } from "react";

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

const ArrayListWrapper = [
  {
    nameListWrapper: "Нужно сделать",
    tasks: [
      { text: "Текущая задач" },
      { text: "Текущая задач" },
      { text: "Текущая задач" },
      { text: "Текущая задач" },
      { text: "Текущая задач" },
      { text: "Текущая задач" },
      { text: "Текущая задач" },
      { text: "Текущая задач" },
    ],
  },
  {
    nameListWrapper: "В процессе",
    tasks: [{ text: "Текущая задач" }, { text: "Текущая задач" }],
  },
  {
    nameListWrapper: "В процессе",
    tasks: [{ text: "Текущая задач" }],
  },
  {
    nameListWrapper: "В процессе",
    tasks: [
      { text: "Текущая задач" },
      { text: "Текущая задач" },
      { text: "Текущая задач" },
      { text: "Текущая задач" },
      { text: "Текущая задач" },
      { text: "Текущая задач" },
      { text: "Текущая задач" },
    ],
  },
  {
    nameListWrapper: "В процессе",
    tasks: [
      { text: "Текущая задач" },
      { text: "Текущая задач" },
      { text: "Текущая задач" },
      { text: "Текущая задач" },
      { text: "Текущая задач" },
    ],
  },
  {
    nameListWrapper: "Готово",
    tasks: [
      {
        text: "Текущая задач, которую выполнили",
      },
    ],
  },
];

export default function Board() {
  const [opened, { toggle }] = useDisclosure();
  const [openModalChangeVisibility, setModalChangeVisibility] = useState(false);

  return (
    <AppShell
      header={{ height: 50 }}
      navbar={{
        width: 300,
        breakpoint: "sm",
        collapsed: { desktop: true, mobile: !opened },
      }}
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

          <Group hiddenFrom="sm" flex="1" justify="space-between">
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
        <Box h="calc(100vh - 50px)">
          <BackgroundImage
            w="100%"
            h="100%"
            src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-1.png"
          >
            <Box
              h="50px"
              w="100%"
              p="7px"
              style={{
                background: "rgba(255, 255, 255, 0.15)",
                backdropFilter: "blur(7px)",
              }}
            >
              <Group justify="space-between">
                <Group>
                  <Button variant="transparent">
                    <Text size="20px" fw={700}>
                      Название Проекта
                    </Text>
                  </Button>
                </Group>
                <Group visibleFrom="sm" gap="7px">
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
                  <ModalChangeVisibility
                    openModal={openModalChangeVisibility}
                    updateOpenModal={setModalChangeVisibility}
                  />
                  <Button
                    variant="default"
                    leftSection={<IconUsersPlus />}
                    onClick={() => setModalChangeVisibility(true)}
                  >
                    Поделиться
                  </Button>
                  <MenuChangeVisibilityBoard />
                  <MenuBoard />
                </Group>
                <Group hiddenFrom="sm" gap="7px">
                  <MenuBoard />
                </Group>
              </Group>
            </Box>

            <ScrollArea
              h="calc(100vh - 100px)"
              w="100%"
              scrollbarSize={15}
              scrollHideDelay={0}
              scrollbars="x"
              type="always"
            >
              <Flex
                w="100%"
                gap="10px"
                p="5px"
                wrap="initial"
                align="self-start"
              >
                {ArrayListWrapper.map((item, index) => (
                  <Card
                    key={index}
                    miw="275px"
                    maw="275px"
                    shadow="sm"
                    radius="lg"
                  >
                    <Group justify="space-between">
                      <Text fw={500}>{item.nameListWrapper}</Text>
                      <MenuList />
                    </Group>

                    <Flex direction="column" mt={10}>
                      <ScrollArea
                        h="100%"
                        scrollbarSize={5}
                        scrollHideDelay={0}
                        scrollbars="y"
                        pr="7px"
                        style={{ width: "calc(100% + 7px)" }}
                        type="always"
                      >
                        <Box mah="calc(100vh - 235px)">
                          {item.tasks?.map((task, index) => (
                            <Card
                              key={index}
                              shadow="sm"
                              withBorder
                              style={{ cursor: "pointer" }}
                              mb={7}
                              radius="md"
                            >
                              <Card.Section
                                h="35px"
                                bg="orange"
                                className={styles.CardSection}
                              >
                                <Flex justify="flex-end" p="5px">
                                  <ActionIcon
                                    variant="default"
                                    size="27px"
                                    radius="xl"
                                    color="white"
                                  >
                                    <IconEdit size="15.5px" />
                                  </ActionIcon>
                                </Flex>
                              </Card.Section>
                              <Group justify="flex-start" mt="10px" gap="3px">
                                <Badge color="orange" size="xs">
                                  JavaScript
                                </Badge>
                                <Badge color="blue" size="xs">
                                  React
                                </Badge>
                              </Group>
                              <Flex mt="7.57px" gap={7.57} align="flex-start">
                                <Checkbox
                                  radius="xl"
                                  variant="outline"
                                  mt="2.7px"
                                />
                                <Text maw="180px">{task.text}</Text>
                              </Flex>
                            </Card>
                          ))}
                        </Box>
                      </ScrollArea>
                    </Flex>

                    <Button
                      variant="subtle"
                      leftSection={<IconPlus />}
                      mt="7px"
                      radius="md"
                    >
                      Создать карточку
                    </Button>
                  </Card>
                ))}
                <Button
                  variant="default"
                  miw="275px"
                  maw="275px"
                  leftSection={<IconPlus />}
                  radius="md"
                >
                  Добавить еще одну колонку
                </Button>
              </Flex>
            </ScrollArea>
          </BackgroundImage>
        </Box>
      </AppShell.Main>
    </AppShell>
  );
}
