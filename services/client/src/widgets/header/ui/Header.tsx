import { Link } from "react-router";

import MenuUserAvatar from "./MenuUserAvatar/MenuUserAvatar";

import { Button, Group, Text } from "@mantine/core";

import { IconLayout2Filled } from "@tabler/icons-react";

export function Header() {
  return (
    <Group h="100%" justify="space-between" px="md">
      <Group flex="1" justify="space-between">
        <Link to="/boards" style={{ textDecoration: "none" }}>
          <Button
            variant="subtle"
            leftSection={<IconLayout2Filled size={25} />}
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
        </Link>

        <MenuUserAvatar />
      </Group>
    </Group>
  );
}
