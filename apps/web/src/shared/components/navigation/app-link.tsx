import type { FileRoutesByFullPath } from "@/routeTree.gen";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

interface Props {
  href: keyof FileRoutesByFullPath;
  children: ReactNode;
  className?: string;
}

export const AppLink = (props: Props) => {
  return (
    <Link {...props} to={props.href}>
      {props.children}
    </Link>
  );
};
