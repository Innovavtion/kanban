import { createBrowserRouter, redirect } from "react-router-dom";

import { SignIn } from "@/pages/SignIn";
import { SignUp } from "@/pages/SignUp";
import { Boards } from "@/pages/Boards";
import { Board } from "@/pages/Board";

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
