import "./style.css";
export const metadata = { title: "fernando-bravox — Full-stack portfolio" };
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
