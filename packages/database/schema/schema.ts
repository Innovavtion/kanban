import { pgTable, pgEnum } from "drizzle-orm/pg-core";
import * as t from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

/** Tasks:
  1. Добавить таблицы или поля, для функционала - архив списков, архив задач
  2. Добавить таблицу или поле, для функционала - запросы на присоединение
  3. Надо передалать связи таблиц на новый формат -> https://orm.drizzle.team/docs/relations-v1-v2
**/

// Доступ к рабочему пространству
const accessWorkspace = pgEnum("access_workspace", ["public", "private"]);

// Доступ к доске в рабочем пространстве
const accessBoard = pgEnum("access_board", ["public", "workspace", "private"]);

// Роль пользователя в доске
const rolesBoard = pgEnum("roles_board", ["participant", "administrator"]);

// Расширение для таблиц, где может потребоваться время
const timestamps = {
  created_at: t.timestamp().defaultNow().notNull(),
  updated_at: t.timestamp(),
  deleted_at: t.timestamp(),
};

// Пользователи
export const UsersTable = pgTable("Users", {
  id: t.integer().primaryKey().generatedAlwaysAsIdentity().notNull(),
  first_name: t.varchar({ length: 64 }).notNull(),
  last_name: t.varchar({ length: 64 }).notNull(),
  email: t.varchar({ length: 128 }).notNull().unique(),
  avatar: t.varchar(),
  ...timestamps,
});

// Токены
export const TokensTable = pgTable("Token", {
  user_id: t.integer(),
  refresh_token: t.varchar().unique(),
  expires_at: t.timestamp().defaultNow().notNull(),
  device_fingerprint: t.varchar().unique(),
});

// Рабочие пространтсва
export const WorkspacesTable = pgTable("Workspaces", {
  id: t.integer(),
  owner_id: t.integer(),
  title: t.varchar({ length: 64 }).notNull(),
  description: t.varchar({ length: 256 }),
  access: accessWorkspace().default("public"),
  ...timestamps,
});

// Участники рабочего пространства
export const WorkspaceParticipantsTable = pgTable("WorspaceParticipants", {
  id: t.integer(),
  workspace_id: t.integer(),
  participant_id: t.integer(),
  role_board: rolesBoard().default("participant"),
});

// Доски рабочего пространства
export const WorkspaceBoardsTable = pgTable("WorkspaceBoards", {
  id: t.integer(),
  workspace_id: t.integer(),
  title: t.varchar({ length: 64 }).notNull(),
  description: t.varchar({ length: 256 }),
  background: t.varchar(),
  access: accessBoard().default("workspace"),
  ...timestamps,
});

// Бейджики досоки
export const BoardBadgesTable = pgTable("BoardBadges", {
  id: t.integer(),
  board_id: t.integer(),
  text: t.varchar({ length: 64 }).notNull(),
  color: t.varchar({ length: 64 }).notNull(),
});

// Списки в доске
export const BoardListsTable = pgTable("BoardLists", {
  id: t.integer(),
  board_id: t.integer(),
  title: t.varchar({ length: 64 }).notNull(),
  color: t.varchar({ length: 64 }),
  ...timestamps,
});

// Задачи в списках
export const ListTasksTable = pgTable("ListTasks", {
  id: t.integer(),
  list_id: t.integer(),
  title: t.varchar({ length: 64 }).notNull(),
  text: t.varchar({ length: 256 }).notNull(),
  complete: t.boolean().default(false),
  color: t.varchar({ length: 64 }),
  ...timestamps,
});

// Бейджики задачи
export const TaskBadgesTable = pgTable("TaskBadges", {
  id: t.integer(),
  task_id: t.integer(),
  text: t.varchar({ length: 64 }).notNull(),
  color: t.varchar({ length: 64 }).notNull(),
});

// Cвязи таблиц
export const UsersRelations = relations(UsersTable, ({ many }) => ({
  tokens: many(TokensTable),
  workspaces: many(WorkspacesTable),
}));

export const TokensRalations = relations(TokensTable, ({ one }) => ({
  user: one(UsersTable, {
    fields: [TokensTable.user_id],
    references: [UsersTable.id],
  }),
}));

export const WorkspacesRelations = relations(
  WorkspacesTable,
  ({ one, many }) => ({
    owner: one(UsersTable, {
      fields: [WorkspacesTable.owner_id],
      references: [UsersTable.id],
    }),
    boards: many(WorkspaceBoardsTable),
    participants: many(WorkspaceParticipantsTable),
  }),
);

export const WorkspaceParticipantsRelations = relations(
  WorkspaceParticipantsTable,
  ({ one }) => ({
    workspace: one(WorkspacesTable, {
      fields: [WorkspaceParticipantsTable.workspace_id],
      references: [WorkspacesTable.id],
    }),
    participant: one(UsersTable, {
      fields: [WorkspaceParticipantsTable.participant_id],
      references: [UsersTable.id],
    }),
  }),
);

export const BoardsRelations = relations(
  WorkspaceBoardsTable,
  ({ one, many }) => ({
    workspace: one(WorkspacesTable, {
      fields: [WorkspaceBoardsTable.workspace_id],
      references: [WorkspacesTable.id],
    }),
    lists: many(BoardListsTable),
    bages: many(BoardBadgesTable),
  }),
);

export const BoardBadgesRelations = relations(BoardBadgesTable, ({ one }) => ({
  board: one(WorkspaceBoardsTable, {
    fields: [BoardBadgesTable.board_id],
    references: [WorkspaceBoardsTable.id],
  }),
}));

export const ListsRelations = relations(BoardListsTable, ({ one, many }) => ({
  board: one(WorkspaceBoardsTable, {
    fields: [BoardListsTable.board_id],
    references: [WorkspaceBoardsTable.id],
  }),
  tasks: many(ListTasksTable),
}));

export const TasksRelations = relations(ListTasksTable, ({ one, many }) => ({
  list: one(BoardListsTable, {
    fields: [ListTasksTable.list_id],
    references: [BoardListsTable.id],
  }),
  bages: many(TaskBadgesTable),
}));

export const TaskBagesRelations = relations(TaskBadgesTable, ({ one }) => ({
  task: one(ListTasksTable, {
    fields: [TaskBadgesTable.task_id],
    references: [ListTasksTable.id],
  }),
}));
