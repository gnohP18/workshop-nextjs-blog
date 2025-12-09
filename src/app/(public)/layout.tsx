import { ReactNode } from "react";

interface PublicLayoutProps {
  children: ReactNode;
}

const PublicLayout = (props: PublicLayoutProps) => {
  return <div>{props.children}</div>;
};

export default PublicLayout;
