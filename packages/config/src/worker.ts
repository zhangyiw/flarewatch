import type { WorkerConfig } from '@flarewatch/shared';

export const workerConfig: WorkerConfig = {
  /**
   * Safe-default demo monitors, so a fresh fork/template deploy shows a
   * working status page without any secrets. Replace with your own services
   * before relying on FlareWatch for real monitoring.
   */
  monitors: [
    {
      // 个人博客
      id: 'yiwu_blog',
      name: 'Yiwu\'s Blog',
      method: 'GET',
      target: 'https://blog.yiwu.dev',
      expectedCodes: [200],
      timeout: 10000,
      checkEveryMinutes: 5,
      downAfterChecks: 2,
      link: 'https://blog.yiwu.dev',
    },
    {
      // Flarewatch监控
      id: 'flarewatch',
      name: 'FlareWatch',
      method: 'GET',
      target: 'https://flarewatch.yiwu.dev',
      expectedCodes: [200],
      responseKeyword: 'colo=',
      timeout: 10000,
      link: 'https://flarewatch.yiwu.dev',
    },
    {
      // Magpie API接口
      id: 'magpie_home_api',
      name: 'Magpie Home API',
      method: 'GET',
      target: 'https://magpie.yiwu.dev/v1/models',
      expectedCodes: [200],
      responseKeyword: 'magpie',
      checkEveryMinutes: 5,
      downAfterChecks: 2,      
      timeout: 10000,
      link: 'false', // Links to status page, not the API endpoint
    },
    {
      id: 'edgessh_site',
      name: 'EdgeSSH Site',
      method: 'GET',
      target: 'https://ssh.yiwu.dev/',
      expectedCodes: [200],
      checkEveryMinutes: 5,
      downAfterChecks: 2,       
      timeout: 10000,
    },
    {
      id: 'vps_hongkong1',
      name: '野草云香港HK1',
      method: 'TCP_PING',
      target: '83.229.121.120:22',
      timeout: 5000,
      checkEveryMinutes: 1,
      downAfterChecks: 2,
      private: true,
    },
    {
      id: 'vps_tokyo1',
      name: '阿里云东京TK1',
      method: 'TCP_PING',
      target: '47.245.33.28:22',
      timeout: 5000,
      checkEveryMinutes: 1,
      downAfterChecks: 2,
      private: true,  
    },
  ],
};
