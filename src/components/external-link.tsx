/** Opens another site in its own tab, so this one stays open. */
export default function ExternalLink({ className = "link", ...props }: React.ComponentProps<"a">) {
  return <a className={className} target="_blank" rel="noreferrer" {...props} />;
}
