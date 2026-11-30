import type { AnchorHTMLAttributes, ReactNode } from 'react';

type NativeLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children?: ReactNode;
};

/** Plain anchors keep navigation reliable on the Vercel vinext runtime. */
export default function NativeLink({ href, children, ...props }: NativeLinkProps) {
  return <a href={href} {...props}>{children}</a>;
}
