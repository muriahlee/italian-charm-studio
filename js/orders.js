/**
 * Order history for My Bracelet.
 * local-demo keeps orders on this device and labels them as demo.
 * A later checkout provider can replace CS.orders.provider without changing the page.
 */
(function (root) {
  'use strict';

  var KEY = 'orders';

  function load() {
    var data = root.Store.read(KEY, null);
    if (!data || !Array.isArray(data.orders)) return { orders: [] };
    return data;
  }

  function save(data) {
    root.Store.write(KEY, data);
    return data.orders;
  }

  function demoOrders() {
    return [
      {
        id: 'demo-box-dec',
        demo: true,
        kind: 'box',
        label: 'Sample December box',
        status: 'shipped',
        items: [
          { id: 'demo-star', charmId: 'believe-star', name: 'Shooting Star', status: 'shipped' },
          { id: 'demo-wings', charmId: 'believe-wings', name: 'Open Wings', status: 'ordered' },
        ],
      },
      {
        id: 'demo-one-off',
        demo: true,
        kind: 'one-off',
        label: 'Sample one-off purchase',
        status: 'ordered',
        items: [
          { id: 'demo-heart', charmId: 'heart-little', name: 'Little Heart', status: 'received' },
          { id: 'demo-link', sku: 'LINK-PLAIN', name: 'Additional plain link', status: 'ordered' },
          { id: 'demo-tool', sku: 'TOOL-ASM', name: 'Charm-changing tool', status: 'ordered' },
        ],
      },
    ];
  }

  var LocalDemo = {
    id: 'local-demo',

    list: function () {
      return Promise.resolve(load().orders);
    },

    loadDemo: function () {
      return Promise.resolve(save({ orders: demoOrders() }));
    },

    clear: function () {
      return Promise.resolve(save({ orders: [] }));
    },

    markReceived: function (orderId, itemId) {
      var data = load();
      data.orders.forEach(function (order) {
        if (order.id !== orderId) return;
        order.items.forEach(function (item) {
          if (item.id === itemId) item.status = 'received';
        });
        if (order.items.every(function (item) { return item.status === 'received'; })) order.status = 'received';
      });
      return Promise.resolve(save(data));
    },
  };

  var Unconnected = {
    id: 'unconnected',
    unavailable: true,
    list: function () { return Promise.resolve([]); },
    loadDemo: function () { return Promise.resolve([]); },
    clear: function () { return Promise.resolve([]); },
    markReceived: function () { return Promise.resolve([]); },
  };

  function current() {
    var provider = root.CS.orders && root.CS.orders.provider;
    if (!provider || provider === 'local-demo') return LocalDemo;
    return Unconnected;
  }

  root.Orders = { current: current, demoOrders: demoOrders };
})(typeof window !== 'undefined' ? window : globalThis);
