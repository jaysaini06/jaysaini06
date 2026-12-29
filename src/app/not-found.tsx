import { CTA } from "@/components/Shared";
export default function Missing() {
  return (
    <div className="wrap pad">
      <small>404</small>
      <h1>Page not found.</h1>
      <CTA href="/">Go home</CTA>
    </div>
  );
}
