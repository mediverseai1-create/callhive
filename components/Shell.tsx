import { Header } from "./Header";
import { Footer } from "./Footer";
export function Shell({ children, overlay = false }: { children: React.ReactNode; overlay?: boolean }) {
  return (<><Header overlay={overlay} />{children}<Footer /></>);
}
