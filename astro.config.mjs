import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import AstroPWA from '@vite-pwa/astro';

export default defineConfig({
  site: 'https://joniec.dev',
  trailingSlash: 'never',
  server: {
    host: true,
    port: 4321,
    allowedHosts: ['.joniec.dev'],
  },
  devToolbar: {
    enabled: false,
  },
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) => page !== 'https://joniec.dev/offline',
    }),
    {
      name: 'dev-sw-cleanup',
      hooks: {
        'astro:config:setup': ({ command, updateConfig }) => {
          if (command !== 'dev') return;
          updateConfig({
            vite: {
              plugins: [
                {
                  name: 'vite-dev-sw-unregister',
                  configureServer(server) {
                    server.middlewares.use('/sw.js', (_req, res) => {
                      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
                      res.setHeader('Cache-Control', 'no-store');
                      res.end(
                        "self.addEventListener('install',()=>self.skipWaiting());" +
                          "self.addEventListener('activate',e=>e.waitUntil(" +
                          "caches.keys().then(k=>Promise.all(k.map(n=>caches.delete(n))))" +
                          ".then(()=>self.registration.unregister())" +
                          ".then(()=>self.clients.matchAll({type:'window'}))" +
                          ".then(c=>c.forEach(w=>w.navigate(w.url)))" +
                          "));"
                      );
                    });
                  },
                },
              ],
            },
          });
        },
      },
    },
    AstroPWA({
      strategies: 'generateSW',
      registerType: 'autoUpdate',
      injectRegister: false,
      experimental: {
        directoryAndTrailingSlashHandler: true,
      },
      manifest: false,
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        navigateFallback: null,
        globPatterns: [
          'offline/index.html',
          'fonts/*.woff2',
          'favicon.svg',
          'icon-*.png',
          'manifest*.webmanifest',
        ],
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkOnly',
            options: {
              plugins: [
                {
                  requestWillFetch: async ({ request }) =>
                    new Request(request.url, {
                      method: request.method,
                      cache: request.cache === 'only-if-cached' ? 'default' : request.cache,
                      credentials: 'same-origin',
                      redirect: 'follow',
                    }),
                  fetchDidSucceed: async ({ response }) =>
                    response.redirected
                      ? new Response(await response.blob(), {
                          status: response.status,
                          statusText: response.statusText,
                          headers: response.headers,
                        })
                      : response,
                },
              ],
              precacheFallback: {
                fallbackURL: '/offline',
              },
            },
          },
        ],
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      transformers: [
        {
          root(node) {
            const preNode = node.children.find(
              (child) => child.type === 'element' && child.tagName === 'pre'
            );
            const rawLang =
              typeof preNode?.properties?.dataLanguage === 'string'
                ? preNode.properties.dataLanguage.trim().toLowerCase()
                : '';
            const langLabel = !rawLang || rawLang === 'plaintext' ? 'text' : rawLang;

            const headerNode = {
              type: 'element',
              tagName: 'div',
              properties: { className: ['code-header'] },
              children: [
                {
                  type: 'element',
                  tagName: 'span',
                  properties: { className: ['code-lang'] },
                  children: [{ type: 'text', value: langLabel }],
                },
                {
                  type: 'element',
                  tagName: 'button',
                  properties: {
                    type: 'button',
                    className: ['code-copy-btn'],
                    ariaLabel: 'Copy code',
                    title: 'Copy code',
                  },
                  children: [
                    {
                      type: 'element',
                      tagName: 'svg',
                      properties: {
                        className: ['copy-icon', 'w-4', 'h-4', 'block'],
                        fill: 'none',
                        viewBox: '0 0 24 24',
                        stroke: 'currentColor',
                        strokeWidth: '1.75',
                        strokeLinecap: 'round',
                        strokeLinejoin: 'round',
                        ariaHidden: 'true',
                      },
                      children: [
                        {
                          type: 'element',
                          tagName: 'rect',
                          properties: { x: '9', y: '9', width: '13', height: '13', rx: '2', ry: '2' },
                          children: [],
                        },
                        {
                          type: 'element',
                          tagName: 'path',
                          properties: { d: 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' },
                          children: [],
                        },
                      ],
                    },
                    {
                      type: 'element',
                      tagName: 'svg',
                      properties: {
                        className: ['check-icon', 'w-4', 'h-4', 'hidden'],
                        fill: 'none',
                        viewBox: '0 0 24 24',
                        stroke: 'currentColor',
                        strokeWidth: '2',
                        strokeLinecap: 'round',
                        strokeLinejoin: 'round',
                        ariaHidden: 'true',
                      },
                      children: [
                        {
                          type: 'element',
                          tagName: 'polyline',
                          properties: { points: '20 6 9 17 4 12' },
                          children: [],
                        },
                      ],
                    },
                  ],
                },
              ],
            };

            node.children = [
              {
                type: 'element',
                tagName: 'div',
                properties: { className: ['code-wrapper'] },
                children: [headerNode, ...node.children],
              },
            ];
          },
          pre(node) {
            if (typeof node.properties.style === 'string') {
              node.properties.style = node.properties.style.replace(/#24292e/gi, '#141414');
            }
          },
          span(node) {
            if (typeof node.properties.style === 'string') {
              node.properties.style = node.properties.style.replace(/#6a737d/gi, '#8c959f');
            }
          },
        },
      ],
    },
    rehypePlugins: [
      () => (tree) => {
        const visit = (node, parent, index) => {
          if (node.type === 'element') {
            if (node.tagName === 'img') {
              node.properties = node.properties || {};
              node.properties.loading ??= 'lazy';
              node.properties.decoding ??= 'async';
            }

            if (node.tagName === 'ol') {
              node.properties = node.properties || {};
              node.properties.role ??= 'list';
            }

            if (
              node.tagName === 'ul' &&
              Array.isArray(node.properties?.className) &&
              node.properties.className.includes('contains-task-list')
            ) {
              node.tagName = 'section';
              node.properties.role = 'list';
            }

            if (
              node.tagName === 'li' &&
              Array.isArray(node.properties?.className) &&
              node.properties.className.includes('task-list-item')
            ) {
              node.tagName = 'section';
              node.properties.role = 'listitem';
              const findCheckbox = (n) => {
                if (n.type === 'element' && n.tagName === 'input' && n.properties?.type === 'checkbox') {
                  return n;
                }
                if (Array.isArray(n.children)) {
                  for (const child of n.children) {
                    const found = findCheckbox(child);
                    if (found) return found;
                  }
                }
                return null;
              };
              const checkbox = findCheckbox(node);
              if (checkbox) {
                const isChecked = Boolean(checkbox.properties?.checked);
                checkbox.tagName = 'span';
                checkbox.properties = {
                  className: ['task-checkbox'],
                  'data-checked': isChecked ? 'true' : 'false',
                };
                checkbox.children = [{ type: 'text', value: isChecked ? '☑' : '☐' }];
              }
            }
          }

          if (Array.isArray(node.children)) {
            for (let i = 0; i < node.children.length; i++) {
              visit(node.children[i], node, i);
            }
          }

          if (node.type === 'element' && node.tagName === 'table' && parent && typeof index === 'number') {
            const isAlreadyWrapped =
              parent.type === 'element' &&
              parent.tagName === 'div' &&
              Array.isArray(parent.properties?.className) &&
              parent.properties.className.includes('table-wrapper');

            if (!isAlreadyWrapped) {
              parent.children[index] = {
                type: 'element',
                tagName: 'div',
                properties: { className: ['table-wrapper'] },
                children: [node],
                position: node.position,
              };
            }
          }
        };
        visit(tree, null, null);
      },
    ],
  },
  build: {
    inlineStylesheets: 'always',
  },
});