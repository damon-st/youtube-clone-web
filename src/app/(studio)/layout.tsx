import StudioLayout from "@/modules/studio/ui/layouts/studio-layout";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function Layout({ children }: Props) {
  return <StudioLayout>{children}</StudioLayout>;
}
