import { useState } from "react";

import { Link } from "react-router";

import { WorkSpace } from "../../model/boards.types";

import {
  Badge,
  Card,
  Center,
  Group,
  Image,
  Pagination,
  SimpleGrid,
  Text,
  Tooltip,
} from "@mantine/core";

import styles from "../boards.module.css";

function chunk<T>(size: number, array: T[]): T[][] {
  if (!array.length) {
    return [];
  }
  const head = array.slice(0, size);
  const tail = array.slice(size);
  return [head, ...chunk(size, tail)];
}

function chunkData<T>(array: T[]) {
  return chunk(5, array);
}

export default function PaginationWorkspace(arrayWorkspace: WorkSpace) {
  const [activePage, setPage] = useState(1);

  const Boards = chunkData(arrayWorkspace.boards)[activePage - 1].map(
    (board, index) => (
      <Link to="/board" style={{ textDecoration: "none" }}>
        <Card
          shadow="sm"
          padding="lg"
          radius="md"
          withBorder
          component="a"
          href="/board"
          key={index}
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
              {arrayWorkspace.title}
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
    )
  );

  return (
    <>
      <SimpleGrid
        cols={{ base: 1, sm: 2, lg: 5 }}
        spacing={{ base: 10, sm: "sm" }}
        verticalSpacing={{ base: "md", sm: "xl" }}
      >
        {Boards}
      </SimpleGrid>

      <Center className={styles.Paggination} w="100%">
        <Pagination
          total={chunkData(arrayWorkspace.boards).length}
          value={activePage}
          onChange={setPage}
          size="sm"
          radius="xl"
          withEdges
        />
      </Center>
    </>
  );
}
