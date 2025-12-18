import siteConfig from '../../config/site.json';

export type SiteConfig = typeof siteConfig;

export function getSiteConfig(): SiteConfig {
  return siteConfig;
}

export function getNavbarMenu() {
  return siteConfig.navbar.menu;
}

export function getAuthor() {
  return siteConfig.author;
}

export function getCategories() {
  return siteConfig.categories;
}

export function getSidebarSettings() {
  return siteConfig.sidebar;
}

export function getThemeSettings() {
  return siteConfig.theme;
}
