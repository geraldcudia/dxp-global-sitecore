import { MhUserProvider } from "@mhadm/sdk-next";
import "@mhadm/core/globals.css";
import { fontVariablesClassName } from "../lib/fonts";
import { ClientErrorReporter } from "../lib/client-error-logging";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVariablesClassName}>
      <body className="font-sans antialiased">
        <MhUserProvider>
          <ClientErrorReporter />
          {children}
        </MhUserProvider>
      </body>
    </html>
  );
}
