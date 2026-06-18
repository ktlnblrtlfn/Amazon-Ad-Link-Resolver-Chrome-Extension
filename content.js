// Amazon Ad Link Resolver - Content Script

// Function to extract original URL from an ad redirect URL
function extractOriginalUrl(urlStr) {
  if (!urlStr) return null;
  
  // Skip already resolved links
  if (urlStr.startsWith('javascript:') || urlStr.startsWith('#')) return null;

  try {
    const url = new URL(urlStr);
    
    // Check common redirect parameters
    const redirectParams = ['adurl', 'redirect', 'target', 'dest', 'destination', 'url', 'adUrl'];
    for (const param of redirectParams) {
      const val = url.searchParams.get(param);
      if (val) {
        if (val.startsWith('http://') || val.startsWith('https://')) {
          return val;
        } else if (val.startsWith('/')) {
          return new URL(val, url.origin).href;
        }
      }
    }
  } catch (e) {
    // Not a valid absolute URL, but could be a relative path or contain embedded URL
  }
  
  // Fallback: Decode and search for another http:// or https:// inside
  let decodedUrl = urlStr;
  try {
    decodedUrl = decodeURIComponent(urlStr);
  } catch (e) {}
  
  const httpIdx = decodedUrl.indexOf('http://', 10);
  const httpsIdx = decodedUrl.indexOf('https://', 10);
  
  let targetIdx = -1;
  if (httpIdx !== -1 && httpsIdx !== -1) {
    targetIdx = Math.min(httpIdx, httpsIdx);
  } else {
    targetIdx = Math.max(httpIdx, httpsIdx);
  }
  
  if (targetIdx !== -1) {
    const extracted = decodedUrl.substring(targetIdx);
    if (extracted.startsWith('http://') || extracted.startsWith('https://')) {
      return extracted;
    }
  }
  
  return null;
}

function isAmazonUrl(urlStr) {
  try {
    const url = new URL(urlStr);
    const host = url.hostname.toLowerCase();
    
    // Ignore ad/redirect domains matching 'amazon' to prevent loopback redirects
    if (host.includes('adsystem') || host.includes('aax') || host.includes('assoc-')) {
      return false;
    }
    
    // Matches amazon.de, amazon.com, amazon.co.uk, amazon.com.tr, smile.amazon.de, etc.
    return /(?:^|\.)amazon\.(?:[a-z]{2,3}(?:\.[a-z]{2})?)$/.test(host);
  } catch (e) {
    return false;
  }
}


// Storage bypass counter batching
let localBypassedCount = 0;
let saveTimeout = null;

function recordBypasses(count = 1) {
  localBypassedCount += count;
  if (saveTimeout) clearTimeout(saveTimeout);
  
  saveTimeout = setTimeout(() => {
    const toAdd = localBypassedCount;
    localBypassedCount = 0;
    chrome.storage.local.get({ bypassCount: 0 }, (result) => {
      chrome.storage.local.set({ bypassCount: (result.bypassCount || 0) + toAdd });
    });
  }, 500);
}

// Rewrite function
function processLinks() {
  const links = document.querySelectorAll('a:not([data-ad-resolved="true"])');
  let rewrittenCount = 0;
  
  links.forEach(link => {
    const originalHref = link.href;
    if (!originalHref) return;
    
    // Check if it's an ad domain or we need to extract it
    const isAdDomain = originalHref.includes('amazon-adsystem.com') || 
                       originalHref.includes('aax') || 
                       originalHref.includes('/gp/slredirect/');
                       
    if (isAdDomain) {
      const targetUrl = extractOriginalUrl(originalHref);
      if (targetUrl && isAmazonUrl(targetUrl)) {
        // Rewrite the link!
        link.setAttribute('data-original-href', originalHref);
        link.setAttribute('data-ad-resolved', 'true');
        link.href = targetUrl;
        
        // Add styling indicator if desired (e.g. green border or badge, but keeping it clean)
        link.style.borderBottom = '1px dashed #FF9900'; // Amazon Orange color to show resolved links
        link.title = `Amazon Ad Resolver: Bypassed tracking redirection to: ${targetUrl}`;
        
        rewrittenCount++;
      }
    }
  });
  
  if (rewrittenCount > 0) {
    recordBypasses(rewrittenCount);
    console.log(`[Amazon Ad Resolver] Successfully resolved ${rewrittenCount} ad links on this page.`);
  }
}

// Click interception fallback
document.addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (!link) return;
  
  const href = link.href;
  if (!href || link.getAttribute('data-ad-resolved') === 'true') return;
  
  const isAdDomain = href.includes('amazon-adsystem.com') || 
                     href.includes('aax') || 
                     href.includes('/gp/slredirect/');
                     
  if (isAdDomain) {
    const targetUrl = extractOriginalUrl(href);
    if (targetUrl && isAmazonUrl(targetUrl)) {
      e.preventDefault();
      recordBypasses(1);
      console.log(`[Amazon Ad Resolver] Intercepted ad click, redirecting to: ${targetUrl}`);
      
      // Navigate
      if (e.ctrlKey || e.metaKey || link.target === '_blank') {
        window.open(targetUrl, '_blank');
      } else {
        window.location.href = targetUrl;
      }
    }
  }
}, true); // Use capture phase to intercept before other event listeners

// Debounced version of processing to run smoothly on heavy pages
let processTimeout = null;
function debouncedProcessLinks() {
  if (processTimeout) return;
  processTimeout = requestAnimationFrame(() => {
    processLinks();
    processTimeout = null;
  });
}

// Initial Run
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', debouncedProcessLinks);
} else {
  debouncedProcessLinks();
}

// Watch for DOM changes (infinite scrolls, carousels, dynamic ads)
const observer = new MutationObserver((mutations) => {
  let shouldProcess = false;
  for (const mutation of mutations) {
    if (mutation.addedNodes.length > 0) {
      shouldProcess = true;
      break;
    }
  }
  if (shouldProcess) {
    debouncedProcessLinks();
  }
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true
});
