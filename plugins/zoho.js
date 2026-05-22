export default (context) => {
  if (!process.client) return;

  const hiddenRoutes = [
    '/login',
    '/tvdisplay',
  ];

  const shouldHide = (path) => hiddenRoutes.some(route => path.startsWith(route));

  // Inject the script once
  if (!document.getElementById("zohodeskasapscript")) {
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.id = "zohodeskasapscript";
    script.defer = true;
    script.src = "https://desk.zoho.com/portal/api/web/asapApp/794565000033679003?orgId=794551009";

    const style = document.createElement('style');
    style.innerHTML = `
      #zohohc-asap-web-button { 
        width: 40px !important; height: 40px !important; 
        top: 10px !important; right: 250px !important; bottom: auto !important; 
        z-index: 999999 !important;
      }
      #zohoasap_root {
        top: 80px !important; bottom: auto !important;
      }
      @media (max-width: 992px) { 
        #zohohc-asap-web-button { 
          top: 15px !important; right: 100px !important; bottom: auto !important; 
        }
      }
      @media (max-width: 767px) {
        #zohoasap_root {
          top: 0px !important; bottom: auto !important;
        }
      }
      #zohohc-asap-web-button > div { 
        width: 50px !important; height: 50px !important; 
      }
      #zohohc-asap-web-panel-container { 
        top: 80px !important; bottom: auto !important; 
      }
    `;
    document.head.appendChild(style);

    const firstScript = document.getElementsByTagName("script")[0];
    firstScript.parentNode.insertBefore(script, firstScript);

    window.ZohoDeskAsapReady = function (callback) {
      const queue = (window.ZohoDeskAsap__asyncalls = window.ZohoDeskAsap__asyncalls || []);
      if (window.ZohoDeskAsapReadyStatus) {
        if (callback) queue.push(callback);
        queue.forEach((fn) => fn && fn());
        window.ZohoDeskAsap__asyncalls = null;
      } else if (callback) {
        queue.push(callback);
      }
    };
  }

  // Helper to show/hide the button
  let suppressInterval = null;

  const setVisibility = (path) => {
    const hide = shouldHide(path);

    // Clear any existing interval
    if (suppressInterval) {
      clearInterval(suppressInterval);
      suppressInterval = null;
    }

    if (hide) {
      // Continuously suppress - Zoho SDK re-shows elements after it loads
      suppressInterval = setInterval(() => {
        const btn = document.querySelector('#zohohc-asap-web-button');
        const root = document.querySelector('#zohoasap_root');
        if (btn) btn.style.display = 'none';
        if (root) root.style.display = 'none';
      }, 300);
    } else {
      // Just wait for elements to exist then show
      const tryShow = () => {
        const btn = document.querySelector('#zohohc-asap-web-button');
        if (btn) {
          btn.style.display = 'block';
        } else {
          setTimeout(tryShow, 500);
        }
      };
      setTimeout(tryShow, 500);
    }
  };

  // Set visibility on initial load
  setVisibility(context.route.path);

  // Update visibility on every route change
  context.app.router.afterEach((to) => {
    setVisibility(to.path);
  });
};