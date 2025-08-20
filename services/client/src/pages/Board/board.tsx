import MenuList from "../../components/MenuList";
import MenuBoard from "../../components/MenuBoard";
import MenuUserAvatar from "../../components/MenuUserAvatar";
import {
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
  Modal,
  ScrollArea,
  Tabs,
  Text,
  TextInput,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import styles from "./board.module.css";
import {
  IconEdit,
  IconLayout2Filled,
  IconLock,
  IconPlus,
  IconUsersPlus,
} from "@tabler/icons-react";
import ComboxUserParcipant from "../../components/ComboxUserParcipant";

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
  const [openedm, { open, close }] = useDisclosure(false);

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
        Burger menu
      </AppShell.Navbar>

      <AppShell.Main>
        <Box h="calc(100vh - 50px)">
          <BackgroundImage w="100%" h="100%" src="">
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
                  <Button
                    variant="default"
                    leftSection={<IconUsersPlus />}
                    onClick={open}
                  >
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
                        <TextInput
                          placeholder="Адрес электронной почты или имя"
                          w="70%"
                        />
                        <Button variant="default" w="30%">
                          Поделиться
                        </Button>
                      </Flex>
                      <Tabs defaultValue="parcipant">
                        <Tabs.List grow>
                          <Tabs.Tab value="parcipant">Участник доски</Tabs.Tab>
                          <Tabs.Tab value="accession">
                            Запросы на присоединение
                          </Tabs.Tab>
                        </Tabs.List>

                        <Tabs.Panel value="parcipant">
                          <Group pt="md">
                            <Avatar
                              src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-9.png"
                              radius="xl"
                            />
                            <Flex
                              direction="row"
                              justify="space-between"
                              w="86.7%"
                            >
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
                            <Flex
                              direction="row"
                              justify="space-between"
                              w="86.7%"
                            >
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
                            <Flex
                              direction="row"
                              justify="space-between"
                              w="86.7%"
                            >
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
                  <ActionIcon variant="default" size="36px">
                    <IconLock size="20px" />
                  </ActionIcon>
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
                    radius="md"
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
