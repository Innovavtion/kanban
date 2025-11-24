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
  IconChevronDown
} from "@tabler/icons-react";

const type = [
  {
    title: "React Projects",
  },
  {
    title: "Kanban Group",
  },
  {
    title: "Bitrix Group",
  },
];

export default function ComboxWorkspace() {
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

  const [value, setValue] = useState<string | null>("React Projects");

  const options = type.map((item) => (
    <Combobox.Option
      value={item.title}
      key={item.title}
      active={item.title === value}
    >
      <Group>
        <Flex direction="column">
          <Flex>
            <Text size="sm" ml="5px" fw={500}>
              {item.title}
            </Text>
          </Flex>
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
