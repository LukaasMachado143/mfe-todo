declare module "remote/Login" {
  import { ComponentType } from "react";
  const RemoteLogin: ComponentType<{ onLogin: (user: string) => void }>;
  export default RemoteLogin;
}
