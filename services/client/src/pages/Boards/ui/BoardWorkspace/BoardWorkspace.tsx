import { Badge, Card, Group, Image, Text, Tooltip } from "@mantine/core";

import { Boards } from "../../model/boards.types";

import { Link } from "react-router";

export default function BoardWorkspace(board: Boards) {
  return (
    <Link to="/board" style={{ textDecoration: "none" }}>
      <Card shadow="sm" padding="lg" radius="md" withBorder>
        <Card.Section>
          {board.image !== undefined ? (
            <Image src={board.image} height={155} alt="Norway" />
          ) : (
            <></>
          )}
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
    </Link>
  );
}
