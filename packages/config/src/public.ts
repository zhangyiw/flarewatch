import type { PageConfig } from '@flarewatch/shared';

export const pageConfig: PageConfig = {
  title: 'FlareWatch',
  timezone: 'Asia/Shanghai',
  links: [
    { label: 'GitHub', link: 'https://github.com/zhangyiw/flarewatch' },
    { label: 'Cloudflare', link: 'https://www.cloudflare.com/' },
  ],
  group: {
    Websites: ['yiwu_blog', 'flarewatch', 'edgessh_site', 'brain_dashboard'],
    APIs: ['magpie_home_api', 'brain_mcp', 'brain_health'],
    VPS: ['vps_hongkong1', 'vps_tokyo1'],
  },
};
