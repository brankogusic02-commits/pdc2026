import { Link as RouterLink, NavLink as RouterNavLink, type LinkProps, type NavLinkProps } from 'react-router-dom';
import { useLanguage } from './LanguageContext';
import { localizePath } from './paths';

// Internal links are written as Croatian paths ("/galerija"); these wrappers
// send the visitor to the same page in the language they are reading.

export function Link({ to, ...rest }: LinkProps) {
  const { language } = useLanguage();
  return <RouterLink to={typeof to === 'string' ? localizePath(to, language) : to} {...rest} />;
}

export function NavLink({ to, ...rest }: NavLinkProps) {
  const { language } = useLanguage();
  return <RouterNavLink to={typeof to === 'string' ? localizePath(to, language) : to} {...rest} />;
}
