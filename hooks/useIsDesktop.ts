function useIsDesktop(minWidth = 768) {
  const [isDesktop, setIsDesktop] = React.useState<boolean | null>(null);

  React.useEffect(() => {
    const media = window.matchMedia(`(min-width: ${minWidth}px)`);
    setIsDesktop(media.matches);

    const listener = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [minWidth]);

  return isDesktop;
}
