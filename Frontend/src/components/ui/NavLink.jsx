"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function NavLink({ to, href, className, activeClassName = 'active', onClick, children, ...props }) {
  const pathname = usePathname();
  const dest = to ?? href ?? '';
  const isActive = pathname === dest || (dest !== '/' && pathname?.startsWith(dest + '/'));
  const resolvedClassName = typeof className === 'function'
    ? className({ isActive })
    : [className, isActive ? activeClassName : null].filter(Boolean).join(' ');

  return (
    <Link href={dest} className={resolvedClassName || undefined} onClick={onClick} {...props}>
      {typeof children === 'function' ? children({ isActive }) : children}
    </Link>
  );
}

export { NavLink as Link };
export default NavLink;
