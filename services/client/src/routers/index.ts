import { createBrowserRouter, redirect } from "react-router-dom";

import SignIn from "../pages/Sign/SignIn/signin";
import SignUp from "../pages/Sign/SignUp/signup";
import Boards from "../pages/Boards/boards";
import Board from "../pages/Board/board";

export type AuthGuardProps = {
  redirectPath: string;
  props?: React.ReactElement;
};

export const router = createBrowserRouter([
  {
    path: "*",
    loader: () => redirect("/signin"),
  },
  {
    path: "/signin",
    Component: SignIn,
  },
  {
    path: "/signup",
    Component: SignUp,
  },
  {
    path: "/boards",
    Component: Boards,
  },
  {
    path: "/board",
    Component: Board,
  },
]);
