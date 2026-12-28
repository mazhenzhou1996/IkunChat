import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  PROVIDERS,
  getProviderById,
  getProviderByIdWithSettings,
  getEnabledProviders,
  getProviderIcon,
} from '../modules/providers.js';

describe('providers module', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('PROVIDERS constant', () => {
    it('should contain all expected providers', () => {
      expect(PROVIDERS).toHaveLength(14);
      const providerIds = PROVIDERS.map((p) => p.id);
      expect(providerIds).toEqual([
        'chatgpt',
        'claude',
        'gemini',
        'grok',
        'deepseek',
        'kimi',
        'google',
        'doubao',
        'qwen-cn',
        'chatglm',
        'yuanbao',
        'aistudio',
        'xiaohongshu',
        'muse',
      ]);
    });

    it('defines providers requiring device-local site access as optional', () => {
      expect(getProviderById('qwen-cn')).toMatchObject({
        name: '千问',
        url: 'https://www.qianwen.com/',
        optionalOrigins: ['https://www.qianwen.com/*'],
      });
      expect(getProviderById('chatglm')).toMatchObject({
        name: '智谱',
        url: 'https://chatglm.cn/',
        icon: '/icons/providers/zhipu.svg',
        iconDark: '/icons/providers/dark/zhipu.svg',
        optionalOrigins: ['https://chatglm.cn/*'],
      });
      expect(getProviderById('yuanbao')).toMatchObject({
        name: '元宝',
        url: 'https://yuanbao.tencent.com/chat/naQivTmsDa',
        icon: '/icons/providers/yuanbao.png',
        optionalOrigins: ['https://yuanbao.tencent.com/*'],
      });
      expect(getProviderById('aistudio')).toMatchObject({
        name: 'Google AI Studio',
        url: 'https://aistudio.google.com/prompts/new_chat?temporary=false',
        topLevelUrl: 'https://aistudio.google.com/prompts/new_chat',
        icon: '/icons/providers/aistudio.svg',
        iconDark: '/icons/providers/dark/aistudio.svg',
        optionalOrigins: [
          'https://aistudio.google.com/*',
          'https://alkalimakersuite-pa.clients6.google.com/*',
        ],
      });
    });

    it('should have required properties for each provider', () => {
      PROVIDERS.forEach((provider) => {
        expect(provider).toHaveProperty('id');
        expect(provider).toHaveProperty('name');
        expect(provider).toHaveProperty('url');
        expect(provider).toHaveProperty('topLevelUrl');
        expect(provider).toHaveProperty('icon');
        expect(provider).toHaveProperty('iconDark');
        expect(provider).toHaveProperty('enabled');
      });
    });
  });

  describe('getProviderById', () => {
    it('should return provider by id', () => {
      const provider = getProviderById('chatgpt');

      expect(provider).toBeDefined();
      expect(provider.id).toBe('chatgpt');
      expect(provider.name).toBe('ChatGPT');
    });

    it('should return undefined for non-existent provider', () => {
      const provider = getProviderById('nonexistent');

      expect(provider).toBeUndefined();
    });
  });

  describe('getProviderByIdWithSettings', () => {
    it('should return provider with default URL', async () => {
      chrome.storage.sync.get.mockResolvedValue({});

      const provider = await getProviderByIdWithSettings('chatgpt');

      expect(provider).toBeDefined();
      expect(provider.url).toBe('https://chatgpt.com');
    });

    it('should return null for non-existent provider', async () => {
      const provider = await getProviderByIdWithSettings('nonexistent');

      expect(provider).toBeNull();
    });
  });

  describe('getEnabledProviders', () => {
    it('should return enabled providers from settings', async () => {
      chrome.storage.sync.get.mockResolvedValue({
        enabledProviders: ['chatgpt', 'claude'],
      });

      const providers = await getEnabledProviders();

      expect(providers).toHaveLength(2);
      expect(providers[0].id).toBe('chatgpt');
      expect(providers[1].id).toBe('claude');
    });

    it('keeps synced optional preferences but excludes providers unavailable on this device', async () => {
      chrome.storage.sync.get.mockResolvedValue({
        enabledProviders: ['chatgpt', 'qwen-cn', 'chatglm'],
        providerOrder: ['chatgpt', 'qwen-cn', 'chatglm'],
      });
      chrome.permissions = {
        contains: vi.fn(({ origins }) => Promise.resolve(
          origins.includes('https://chatglm.cn/*') || origins.includes('http://chatglm.cn/*')
        )),
      };

      const providers = await getEnabledProviders();

      expect(providers.map(({ id }) => id)).toEqual(['chatgpt', 'chatglm']);
      expect(chrome.storage.sync.set).not.toHaveBeenCalled();
    });

    it('should use default settings when not provided', async () => {
      chrome.storage.sync.get.mockImplementation((defaults) =>
        Promise.resolve(defaults)
      );

      const providers = await getEnabledProviders();

      expect(providers.length).toBeGreaterThan(0);
    });
  });

  describe('getProviderIcon', () => {
    it('returns the dark icon when theme is dark', () => {
      const provider = getProviderById('doubao');

      expect(getProviderIcon(provider, 'dark')).toBe(provider.iconDark);
    });

    it('returns the light icon when theme is light', () => {
      const provider = getProviderById('doubao');

      expect(getProviderIcon(provider, 'light')).toBe(provider.icon);
    });
  });
});
