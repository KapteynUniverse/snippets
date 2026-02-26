export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="bg-amber-400">
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(17.75rem,1fr))] sm:grid-cols-[repeat(auto-fit,minmax(20rem,1fr))] gap-2d">
        {children}
      </ul>
    </main>
  );
}
