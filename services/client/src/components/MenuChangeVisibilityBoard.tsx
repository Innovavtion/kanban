import { ActionIcon, Flex, Menu, Text } from "@mantine/core";

import { IconLock, IconUsers, IconWorld } from "@tabler/icons-react";

export default function MenuChangeVisibilityBoard() {
  return (
    <Menu position="bottom-end" offset={3.5}>
      <Menu.Target>
        <ActionIcon variant="default" size="36px">
          <IconLock size="20px" />
        </ActionIcon>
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
              Просматривать эту доску могут только ее участники. Администраторы
              рабочего пространства могут закрывать доску и удалять участников.
            </Text>
          </Flex>
        </Menu.Item>
        <Menu.Item>
          <Flex direction="column">
            <Flex>
              <IconUsers size="20px" />
              <Text size="sm" ml="5px" fw={500}>
                Рабочее пространство
              </Text>
            </Flex>
            <Text c="dimmed" size="xs">
              Просматривать и изменять эту доску могут все участники рабочего
              пространства «Название проекта».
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
              Просматривать эту доску могут все, а изменять — только ее
              участники.
            </Text>
          </Flex>
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
