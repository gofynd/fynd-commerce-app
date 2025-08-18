import {NATIVE_ROUTE_MAPPING} from '../app/config/config';
import {RootState} from '../app/types/use-application-client.type';

export const addUserDataInWebStore = (
  userData: RootState['auth']['user_data'],
) => {
  return ` (function waitForStore() {
      const interval = setInterval(function () {
        if (window.fpi?.store?.dispatch) {
          console.log("Injecting mobile user data into Redux store");

          window.fpi.store.dispatch({
            type: "auth/setUserData",
            payload: ${JSON.stringify({
              ...userData,
              isUserLogin: true,
              user_exists: true,
            })}
          });

         

           

          window.mobileUserData = ${JSON.stringify({
            ...userData,
            isUserLogin: true,
            user_exists: true,
          })};


          clearInterval(interval);
        }
      }, 100);
    })();`;
};

export const listenToLogoutEvent = () => {
  return `
   (function waitForFPI() {
      const interval = setInterval(function () {
        if (window?.FPI?.event) {
         window.FPI.event.on("user.logout",(e)=>{
        window?.ReactNativeWebView?.postMessage(JSON.stringify({eventName: "user.logout", eventData: e}))
    });
      clearInterval(interval);
        }
      }, 100);
    })();

`;
};

export const nativeNavigation = () => {
  return `(function () {
    try {
      if (window.__NATIVE_NAV_INSTALLED__) return;
      window.__NATIVE_NAV_INSTALLED__ = true;

      const targetPaths = ${JSON.stringify(Object.keys(NATIVE_ROUTE_MAPPING))};
      let debounceTimer = null;

      function normalizePath(path) {
        return path.replace(/\\/+/g, '/').replace(/\\/$/, '');
      }

      function getCleanPath() {
        let path = window.location.pathname;
        return normalizePath(path.startsWith('/') ? path.slice(1) : path);
      }

      function handleBlockedNavigation(currentPath, fullPath) {
      document.documentElement.style.display = 'none';
        const navState = window.__NAVIGATION_STATE__ || {};
        const message = JSON.stringify({
          eventName: 'navigation',
          eventData: {
            path: currentPath,
            fullPath: fullPath,
            params: navState.params || {},
          },
        });

        if (window.ReactNativeWebView?.postMessage) {
          window.ReactNativeWebView.postMessage(message);
          console.log('[WebView] Intercepted native path:', currentPath);
        }

        window.history.back();
      
      }

      function interceptNavigation() {
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          const currentPath = getCleanPath();
          const fullPath = window.location.pathname + window.location.search;

          if (targetPaths.includes(currentPath)) {
            handleBlockedNavigation(currentPath, fullPath);
          }
        }, 500);
      }

      const originalPush = history.pushState;
      history.pushState = function (...args) {
        originalPush.apply(this, args);
        interceptNavigation();
      };

      const originalReplace = history.replaceState;
      history.replaceState = function (...args) {
        originalReplace.apply(this, args);
        interceptNavigation();
      };

      window.addEventListener('popstate', interceptNavigation);

      interceptNavigation();
    } catch (e) {
      if (window.ReactNativeWebView?.postMessage) {
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'error',
          message: 'nativeNavigation error: ' + (e.message || e),
        }));
      }
      console.error('nativeNavigation error:', e);
    }
  })();
  
 (function () {
  const sendRouteChange = () => {
    const path = window.location.pathname;
    window.ReactNativeWebView.postMessage(JSON.stringify({
      eventName: 'routeChange',
      eventData: { path }
    }));
  };

  const originalPushState = history.pushState;
  const originalReplaceState = history.replaceState;

  history.pushState = function (...args) {
    originalPushState.apply(this, args);
    setTimeout(sendRouteChange, 0);
  };

  history.replaceState = function (...args) {
    originalReplaceState.apply(this, args);
    setTimeout(sendRouteChange, 0);
  };

  window.addEventListener('popstate', () => {
    setTimeout(sendRouteChange, 0);
  });


})();
  `;
};

export const getWebViewLocation = () => {
  return `
  (function () {
  function postEvent(eventName, eventData) {
    window.ReactNativeWebView?.postMessage(
      JSON.stringify({ eventName, eventData })
    );
  }

  if (!navigator.geolocation) {
    postEvent("location_error", { message: "Geolocation is not supported" });
    return;
  }

  navigator.geolocation.getCurrentPosition(
    function (position) {
      postEvent("location_success", {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude
      });
    },
    function (error) {
      postEvent("location_error", { message: error.message });
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 1000
    }
  );
})();

  `;
};

export const goBackInWebScript = () => {
  return `(function () {
  if (window.history.length > 1) {
    window.history.back();
  } else {
    console.warn("No history to go back to.");
  }
})();`;
};

export const clearAllCookies = () => `
(function () {
  var cookies = document.cookie.split(";");

  for (var i = 0; i < cookies.length; i++) {
    var cookie = cookies[i];
    var eqPos = cookie.indexOf("=");
    var name = eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim();

    var domains = [location.hostname];
    var parts = location.hostname.split(".");
    if (parts.length > 2) {
      for (var j = 1; j < parts.length - 1; j++) {
        domains.push(parts.slice(j).join("."));
      }
    }

    domains.forEach(function(domain) {
      document.cookie = name + "=; path=/; domain=" + domain + "; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
      document.cookie = name + "=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    });
  }

  window.ReactNativeWebView?.postMessage("Cookies cleared");
})();
`;

export const clearStorageScript = `
  localStorage.clear();
  sessionStorage.clear();
  if ('caches' in window) {
    caches.keys().then(function(names) {
      for (let name of names) caches.delete(name);
    });
  }
  window.ReactNativeWebView?.postMessage("Storage cleared");
`;

export const nativeShareScript = `
 navigator.share = (param) => {
    alert("share");
     window.ReactNativeWebView.postMessage(JSON.stringify({eventName: "share", eventData: param}));
  };

 
`;
