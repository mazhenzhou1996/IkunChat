import { preserveForeignCustomIds } from './provider-order.js';
import { hasProviderDescriptor } from './provider-registry.js';

export const LEGACY_DEFAULT_PROVIDER_IDS = [
  'chatgpt',
  'perplexity',
  'gemini',
  'grok',
  'deepseek',
  'kimi',
  'google',
];

export const DEFAULT_PROVIDER_IDS = [
  ...LEGACY_DEFAULT_PROVIDER_IDS,
  'doubao',
];

// One-time catalog migration for installs created before Perplexity replaced
// Claude in the provider list. Stored arrays are otherwise left untouched so
// users can keep their own enabled/provider/panel arrangement.
export const PROVIDER_CATALOG_REVISION = 2;
const REMOVED_PROVIDER_IDS = new Set(['claude']);
const SWAP_PROVIDER_ID = 'perplexity';
const MAX_MIGRATED_PANEL_SLOTS = 12;

function migrateProviderIdList(ids, { addSwapIfMissing = false } = {}) {
  const sourceHasSwap = ids.includes(SWAP_PROVIDER_ID);
  const migrated = [];
  let replacedRemoved = false;

  for (const id of ids) {
    if (typeof id !== 'string' || id.length === 0) {
      continue;
    }
    if (REMOVED_PROVIDER_IDS.has(id)) {
      if (!replacedRemoved && !sourceHasSwap && !migrated.includes(SWAP_PROVIDER_ID)) {
        migrated.push(SWAP_PROVIDER_ID);
        replacedRemoved = true;
      }
      continue;
    }
    if (!migrated.includes(id)) {
      migrated.push(id);
    }
  }

  if (addSwapIfMissing && !migrated.includes(SWAP_PROVIDER_ID)) {
    migrated.push(SWAP_PROVIDER_ID);
  }

  return migrated;
}

function migratePanelSlots(rawSlots) {
  const sourceHasSwap = rawSlots.some(
    (slot) => slot && typeof slot === 'object' && slot.providerId === SWAP_PROVIDER_ID
  );
  const migrated = [];
  let replacedRemoved = false;

  for (const slot of rawSlots) {
    if (!slot || typeof slot !== 'object') {
      continue;
    }
    const providerId = typeof slot.providerId === 'string' ? slot.providerId.trim() : '';
    if (!providerId) {
      continue;
    }
    if (REMOVED_PROVIDER_IDS.has(providerId)) {
      if (!replacedRemoved && !sourceHasSwap) {
        migrated.push({ providerId: SWAP_PROVIDER_ID });
        replacedRemoved = true;
      }
      continue;
    }
    if (providerId === SWAP_PROVIDER_ID) {
      if (migrated.some((entry) => entry.providerId === SWAP_PROVIDER_ID)) {
        continue;
      }
      migrated.push({ providerId });
      continue;
    }
    migrated.push({ ...slot, providerId });
    if (migrated.length >= MAX_MIGRATED_PANEL_SLOTS) {
      break;
    }
  }

  return migrated.slice(0, MAX_MIGRATED_PANEL_SLOTS);
}

/**
 * Builds the one-time storage patch that removes retired provider ids and
 * swaps the first removed panel slot for Perplexity. Returns null when the
 * catalog revision has already been applied.
 */
export function migrateProviderCatalogSettings(settings) {
  const source = settings && typeof settings === 'object' ? settings : {};
  const currentRevision = Number(source.providerCatalogRevision) || 0;
  if (currentRevision >= PROVIDER_CATALOG_REVISION) {
    return null;
  }

  const migrated = {
    providerCatalogRevision: PROVIDER_CATALOG_REVISION
  };

  if (Array.isArray(source.enabledProviders)) {
    migrated.enabledProviders = migrateProviderIdList(source.enabledProviders, {
      addSwapIfMissing: true
    });
  }

  if (Array.isArray(source.providerOrder)) {
    migrated.providerOrder = migrateProviderIdList(source.providerOrder, {
      addSwapIfMissing: true
    });
  }

  if (Array.isArray(source.multiPanelSlots)) {
    migrated.multiPanelSlots = migratePanelSlots(source.multiPanelSlots);
  }

  if (Array.isArray(source.multiPanelProviders)) {
    migrated.multiPanelProviders = migrateProviderIdList(source.multiPanelProviders);
  }

  if (source.defaultProvider === 'claude') {
    migrated.defaultProvider = SWAP_PROVIDER_ID;
  }
  if (source.lastSelectedProvider === 'claude') {
    migrated.lastSelectedProvider = SWAP_PROVIDER_ID;
  }

  return migrated;
}

export function migrateEnabledProvidersOnUpdate(enabledProviders, providerOrder) {
  const nextEnabledProviders = Array.isArray(enabledProviders)
    ? [...enabledProviders]
    : null;
  const nextProviderOrder = Array.isArray(providerOrder)
    ? [...providerOrder]
    : null;

  const enabledProvidersAreLegacyDefault =
    nextEnabledProviders === null ||
    arraysContainSameIds(nextEnabledProviders, LEGACY_DEFAULT_PROVIDER_IDS);

  if (!enabledProvidersAreLegacyDefault) {
    return null;
  }

  const migratedProviderIds = buildMigratedProviderOrder(nextProviderOrder || nextEnabledProviders);
  const preservedProviderOrder = preserveForeignCustomIds(
    migratedProviderIds,
    nextProviderOrder,
    hasProviderDescriptor
  );

  return {
    enabledProviders: migratedProviderIds,
    providerOrder: preservedProviderOrder,
  };
}

function arraysContainSameIds(left, right) {
  if (!Array.isArray(left) || !Array.isArray(right) || left.length !== right.length) {
    return false;
  }

  const leftIds = new Set(left);
  const rightIds = new Set(right);
  return leftIds.size === rightIds.size && left.every((value) => rightIds.has(value));
}

function buildMigratedProviderOrder(providerOrder) {
  if (!Array.isArray(providerOrder) || providerOrder.length === 0) {
    return DEFAULT_PROVIDER_IDS;
  }

  const filteredExistingOrder = providerOrder.filter((providerId) =>
    LEGACY_DEFAULT_PROVIDER_IDS.includes(providerId)
  );
  const uniqueExistingOrder = [...new Set(filteredExistingOrder)];
  const missingLegacyProviders = LEGACY_DEFAULT_PROVIDER_IDS.filter(
    (providerId) => !uniqueExistingOrder.includes(providerId)
  );

  return [...uniqueExistingOrder, ...missingLegacyProviders, 'doubao'];
}
