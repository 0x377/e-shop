import "@/styles/layouts/auth-layout.css";

export default function Layout({ children }) {
  return (
    <div className="auth-layout">
      <div className="container auth-content">{children}</div>
    </div>
  );
}
