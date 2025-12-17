import { useState } from "react";

import { BoardLists } from "../model/board.types";

import { ArrayListWrapper } from "../api/board.api";

import { Header } from "@/widgets/header";

import MenuList from "./MenuList/MenuList";
import MenuTask from "./MenuTask/MenuTask";
import MenuBoard from "./MenuBoard/MenuBoard";
import MenuChangeVisibilityBoard from "./MenuBoard/MenuChangeVisibilityBoard/MenuChangeVisibilityBoard";
import ModalChangeVisibility from "./MenuBoard/ModalChangeVisibility/ModalChangeVisibility";

import {
  ActionIcon,
  AppShell,
  Avatar,
  BackgroundImage,
  Badge,
  Box,
  Button,
  Card,
  Checkbox,
  Flex,
  Group,
  ScrollArea,
  Text,
} from "@mantine/core";

import { IconPlus, IconUsersPlus } from "@tabler/icons-react";

import styles from "./board.module.css";

export function Board() {
  const [dataListWrapper, setDataListWrapper] =
    useState<BoardLists[]>(ArrayListWrapper);
  const [openModalChangeVisibility, setModalChangeVisibility] = useState(false);

  function addDataListWrapper() {
    setDataListWrapper([
      ...dataListWrapper,
      { title: "Новый список", tasks: [] },
    ]);
  }

  function addCardDataListWrapper(index: number) {
    const data = dataListWrapper;

    data[index].tasks.push({ text: "Задача" });

    setDataListWrapper([...data]);
  }

  return (
    <AppShell
      header={{ height: 50 }}
      navbar={{
        width: 300,
        breakpoint: "sm",
        collapsed: { desktop: true },
      }}
    >
      <AppShell.Header>
        <Header />
      </AppShell.Header>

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
                  <Button variant="subtle">
                    <Text
                      size="20px"
                      fw={700}
                      style={{ color: "var(--mantine-color-body)" }}
                    >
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
                {dataListWrapper.map((list, indexDataList) => (
                  <Card
                    key={indexDataList}
                    miw="275px"
                    maw="275px"
                    shadow="sm"
                    radius="lg"
                  >
                    <Group justify="space-between">
                      <Text fw={500}>{list.title}</Text>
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
                          {list.tasks?.map((task, index) => (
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
                                    <MenuTask />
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
                      onClick={() => addCardDataListWrapper(indexDataList)}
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
                  onClick={() => addDataListWrapper()}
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
