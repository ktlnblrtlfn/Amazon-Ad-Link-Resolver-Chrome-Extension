// Amazon Ad Link Resolver - Background Service Worker

// Set up declarativeNetRequest rules on install
chrome.runtime.onInstalled.addListener(() => {
  // Define fallback redirect rules for blocked Amazon ad domains
  // Rule 1: Redirects URLs like:
  // https://aax-eu.amazon.de/x/c/HASH/https://www.amazon.de/gp/product/...
  // directly to the target URL
  const rules = [
    {
      id: 1,
      priority: 1,
      action: {
        type: 'redirect',
        redirect: {
          regexSubstitution: '\\1'
        }
      },
      condition: {
        regexFilter: '^https?://[^/]*amazon[^/]*/.*/(https?://[^/]*amazon\\.[a-z.]+/.*)$',
        resourceTypes: ['main_frame', 'sub_frame']
      }
    },
    // Rule 2: Redirects amazon-adsystem.com URLs containing target Amazon pages
    {
      id: 2,
      priority: 1,
      action: {
        type: 'redirect',
        redirect: {
          regexSubstitution: '\\1'
        }
      },
      condition: {
        regexFilter: '^https?://[^/]*amazon-adsystem\\.com/.*/(https?://[^/]*amazon\\.[a-z.]+/.*)$',
        resourceTypes: ['main_frame', 'sub_frame']
      }
    }
  ];

  // Retrieve existing rules and update them
  chrome.declarativeNetRequest.getDynamicRules(oldRules => {
    const oldIds = oldRules.map(r => r.id);
    chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: oldIds,
      addRules: rules
    }, () => {
      if (chrome.runtime.lastError) {
        console.error('[Amazon Ad Resolver] Error registering dynamic rules:', chrome.runtime.lastError);
      } else {
        console.log('[Amazon Ad Resolver] Successfully registered dynamic network redirection rules.');
      }
    });
  });

  // Initialize storage stats if not present
  chrome.storage.local.get({ bypassCount: 0 }, (result) => {
    chrome.storage.local.set({ bypassCount: result.bypassCount || 0 });
  });
});
