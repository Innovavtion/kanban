import { useState } from "react";

import {
  Combobox,
  Flex,
  Group,
  Input,
  InputBase,
  Text,
  useCombobox,
} from "@mantine/core";

import {
  IconChevronDown,
  IconLock,
  IconUsers,
  IconWorld,
} from "@tabler/icons-react";

const type = [
  {
    title: "Приватная",
    text: "Просматривать эту доску могут только ее участники. Администраторы рабочего пространства могут закрывать доску и удалять участников.",
    icon: <IconLock size="20px" />,
  },
  {
    title: "Рабочее пространство",
    text: "Просматривать и изменять эту доску могут все участники рабочего пространства.",
    icon: <IconUsers size="20px" />,
  },
  {
    title: "Публичная",
    text: "Просматривать эту доску могут все, а изменять — только ее участники.",
    icon: <IconWorld size="20px" />,
  },
];

export default function ComboxChangeVisibility() {
  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
    onDropdownOpen: (eventSource) => {
      if (eventSource === "keyboard") {
        combobox.selectActiveOption();
      } else {
        combobox.updateSelectedOptionIndex("active");
      }
    },
  });

  const [value, setValue] = useState<string | null>("Рабочее пространство");

  const options = type.map((item) => (
    <Combobox.Option
      value={item.title}
      key={item.title}
      active={item.title === value}
    >
      <Group>
        <Flex direction="column">
          <Flex>
            {item.icon}
            <Text size="sm" ml="5px" fw={500}>
              {item.title}
            </Text>
          </Flex>
          <Text c="dimmed" size="xs">
            {item.text}
          </Text>
        </Flex>
      </Group>
    </Combobox.Option>
  ));

  return (
    <Combobox
      store={combobox}
      resetSelectionOnOptionHover
      onOptionSubmit={(val) => {
        setValue(val);
        combobox.updateSelectedOptionIndex("active");
      }}
    >
      <Combobox.Target targetType="button">
        <InputBase
          component="button"
          type="button"
          pointer
          rightSection={<IconChevronDown size={15} />}
          rightSectionPointerEvents="none"
          onClick={() => combobox.toggleDropdown()}
        >
          {value || <Input.Placeholder>Pick value</Input.Placeholder>}
        </InputBase>
      </Combobox.Target>

      <Combobox.Dropdown>
        <Combobox.Options>{options}</Combobox.Options>
      </Combobox.Dropdown>
    </Combobox>
  );
}
