function NotFound() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <h1 className="text-9xl font-bold tracking-tight neutral-950">404</h1>
      <h2 className="font-semibold text-4xl text-neutral-950">
        Page Not Found
      </h2>
      <p className="text-neutral-700/80 text-xl">
        Sorry, the page you are looking for doesn't exist or has been removed.
      </p>
      <a
        href="/"
        className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Back to Board
      </a>
    </div>
  );
}

export default NotFound;