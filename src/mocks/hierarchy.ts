import { HierarchyNode } from '../types/api';

export const mockHierarchy: HierarchyNode = {
  name: 'OPERATION_ZERO',
  attributes: {
    type: 'Keyword',
    mentions: '14,203',
  },
  children: [
    {
      name: '#breach',
      attributes: { type: 'Hashtag' },
      children: [
        { name: 'Alpha_Team', attributes: { type: 'Account', platform: 'Telegram' } },
        { name: 'anon_892', attributes: { type: 'Account', platform: 'Darkweb' } },
        { 
          name: 'Target Network Map', 
          attributes: { type: 'Media', size: '1.2MB' },
          children: [
            { name: '10.0.0.45', attributes: { type: 'IP Address', flag: 'suspicious' } },
            { name: 'vpn.maincorp.com', attributes: { type: 'Domain' } }
          ]
        },
      ],
    },
    {
      name: '#leak',
      attributes: { type: 'Hashtag' },
      children: [
        { name: 'DB_Dump_v1.zip', attributes: { type: 'Media', size: '4.2GB' } },
        { name: 'auth_logs_Q3.csv', attributes: { type: 'Media', size: '840MB' } },
      ],
    },
    {
      name: 'MainCorp_Target',
      attributes: { type: 'Entity' },
      children: [
        { name: '@cyber_watch', attributes: { type: 'Account', platform: 'Twitter' } },
        { name: 'Executive Team', attributes: { type: 'Entity Group' },
          children: [
            { name: 'CEO Profile', attributes: { type: 'Target', status: 'Doxxed' } }
          ]
        }
      ]
    }
  ],
};
