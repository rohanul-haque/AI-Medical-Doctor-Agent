const AppLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return <div className="mx-auto max-w-7xl px-5 lg:px-10">{children}</div>;
};

export default AppLayout;
