import { ReactNode } from "react";

interface PrivateLayoutProps {
  children: ReactNode;
}

const PrivateLayout = (props: PrivateLayoutProps) => {
  return <div>{props.children}</div>;
};

export default PrivateLayout;
