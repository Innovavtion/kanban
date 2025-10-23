import MenuUserAvatar from "./MenuUserAvatar/MenuUserAvatar";

import { Button, Group, Text } from "@mantine/core";

import { IconLayout2Filled } from "@tabler/icons-react";

export function Header() {
  return (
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
    </Group>
  );
}
