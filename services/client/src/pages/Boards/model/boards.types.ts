export type WorkSpaces = {
  workspace: Array<WorkSpace>;
};

export type WorkSpace = {
  title: string;
  boards: Array<Boards>;
};

export type Boards = {
  title: string;
  workspaceTitle?: string;
  bages?: Array<Badge>;
};

export type Badge = {
  title: string;
  color: string;
};
