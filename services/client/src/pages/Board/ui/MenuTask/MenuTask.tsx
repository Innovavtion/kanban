import { ActionIcon, Flex, Text, Menu } from "@mantine/core";
import {
  IconArchive,
  IconBoxAlignTop,
  IconCopy,
  IconCreditCard,
  IconEdit,
  IconTag,
} from "@tabler/icons-react";

export default function MenuTask() {
  return (
    <Menu position="right-start" offset={3.5}>
      <Menu.Target>
        <ActionIcon variant="default" size="36px">
          <IconEdit size="15.5px" />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown maw="250px">
        <Menu.Label>Card</Menu.Label>
        <Menu.Item>
          <Flex direction="column">
            <Flex>
              <IconCreditCard size="20px" />
              <Text size="sm" ml="5px" fw={500}>
                Открыть карточку
              </Text>
            </Flex>
          </Flex>
        </Menu.Item>
        <Menu.Item>
          <Flex direction="column">
            <Flex>
              <IconTag size="20px" />
              <Text size="sm" ml="5px" fw={500}>
                Изменить метки
              </Text>
            </Flex>
          </Flex>
        </Menu.Item>
        <Menu.Item>
          <Flex direction="column">
            <Flex>
              <IconBoxAlignTop size="20px" />
              <Text size="sm" ml="5px" fw={500}>
                Сменить обложку
              </Text>
            </Flex>
          </Flex>
        </Menu.Item>
        <Menu.Item>
          <Flex direction="column">
            <Flex>
              <IconCopy size="20px" />
              <Text size="sm" ml="5px" fw={500}>
                Копировать карточку
              </Text>
            </Flex>
          </Flex>
        </Menu.Item>
        <Menu.Item>
          <Flex direction="column">
            <Flex>
              <IconArchive size="20px" />
              <Text size="sm" ml="5px" fw={500}>
                Архивировать
              </Text>
            </Flex>
          </Flex>
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
