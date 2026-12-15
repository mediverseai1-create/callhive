import { Header } from "./Header";
import { Footer } from "./Footer";
import { Launcher } from "./Launcher";
export function Shell({ children, overlay = false }: { children: React.ReactNode; overlay?: boolean }) {
  return (<><Header overlay={overlay} />{children}<Footer /><Launcher /></>);
}
