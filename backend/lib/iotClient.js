const IOT_BASE = (process.env.IOT_API_URL || ['https://api', 'sigmacoreindia.com'].join('.')).trim().replace(/\/$/, '');

const store = globalThis.__iotStore || (globalThis.__iotStore = {
  token: null,
  tokenExpiresAt: 0,
  loginPromise: null,
  cache: new Map(),
});

async function loginToIot() {
  if (store.loginPromise) return store.loginPromise;

  store.loginPromise = (async () => {
    const email = (process.env.IOT_ADMIN_EMAIL || '').trim();
    const password = (process.env.IOT_ADMIN_PASSWORD || '').trim();
    if (!email || !password) {
      throw new Error('Missing IOT_ADMIN_EMAIL or IOT_ADMIN_PASSWORD in backend/.env.local');
    }

    const res = await fetch(IOT_BASE + '/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
      cache: 'no-store',
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.message || data.error || 'IoT login failed (' + res.status + ')');
    }

    const token = data.accessToken || data.access_token || data.token;
    if (!token) {
      throw new Error('IoT login succeeded but no accessToken was returned.');
    }

    store.token = token;
    store.tokenExpiresAt = Date.now() + 12 * 60 * 1000; // Refresh before 900s expiry
    return token;
  })();

  try {
    return await store.loginPromise;
  } finally {
    store.loginPromise = null;
  }
}

async function getToken(forceRefresh = false) {
  if (!forceRefresh && store.token && Date.now() < store.tokenExpiresAt) {
    return store.token;
  }
  return loginToIot();
}

export async function iotGet(endpoint, bypassCache = false) {
  const cached = store.cache.get(endpoint);
  if (!bypassCache && cached && Date.now() < cached.expiresAt) {
    return cached.data;
  }

  let token = await getToken(false);
  let res = await fetch(IOT_BASE + endpoint, {
    headers: { Authorization: 'Bearer ' + token },
    cache: 'no-store',
  });

  if (res.status === 401) {
    token = await getToken(true);
    res = await fetch(IOT_BASE + endpoint, {
      headers: { Authorization: 'Bearer ' + token },
      cache: 'no-store',
    });
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 429 && cached) return cached.data;
    throw new Error(data.message || data.error || 'IoT API error (' + res.status + ')');
  }

  store.cache.set(endpoint, { data, expiresAt: Date.now() + 45 * 1000 });
  return data;
}
