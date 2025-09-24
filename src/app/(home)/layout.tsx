import HomeLayout from "@/modules/home/ui/layouts/home-layout";
import { ReactNode } from "react";
// TODO:CONFIRM IS NEEDED
export const dynamic = "force-dynamic";

type Props = {
  children: ReactNode;
};

export default function Layout({ children }: Props) {
  return <HomeLayout>{children}</HomeLayout>;
}
