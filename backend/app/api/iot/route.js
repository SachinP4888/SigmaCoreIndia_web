import { NextResponse } from 'next/server';
import { currentAdmin, fail } from '@/lib/auth';
import { iotGet } from '@/lib/iotClient';

function toArray(res) {
  if (Array.isArray(res)) return res;
  if (Array.isArray(res?.data)) return res.data;
  if (Array.isArray(res?.users)) return res.users;
  if (Array.isArray(res?.items)) return res.items;
  return [];
}

export async function GET(req) {
  const admin = await currentAdmin();
  if (!admin) return fail('Please sign in.', 401);

  const { searchParams } = new URL(req.url);
  const uid = searchParams.get('uid') || '';
  const userId = searchParams.get('userId') || '';
  const category = searchParams.get('category') || '';
  const severity = searchParams.get('severity') || '';
  const from = searchParams.get('from') || '';
  const to = searchParams.get('to') || '';
  const page = searchParams.get('page') || '1';
  const limit = Math.min(Number(searchParams.get('limit') || 50), 100).toString();
  const bypass = searchParams.get('refresh') === '1';

  try {
    // 1. Single device full diagnostics
    if (searchParams.get('single') === '1' && uid) {
      const enc = encodeURIComponent(uid);
      const [device, ownersRes, topicsRes, connRes, errRes, eventsRes] = await Promise.all([
        iotGet('/devices/' + enc, bypass),
        iotGet('/devices/' + enc + '/owners', bypass).catch(() => []),
        iotGet('/devices/' + enc + '/topics', bypass).catch(() => []),
        iotGet('/devices/' + enc + '/connections', bypass).catch(() => []),
        iotGet('/devices/' + enc + '/errors', bypass).catch(() => []),
        iotGet('/device-events?uid=' + enc + '&limit=50', bypass).catch(() => ({ data: [] })),
      ]);
      return NextResponse.json({
        device,
        owners: toArray(ownersRes),
        topics: toArray(topicsRes),
        connections: toArray(connRes),
        errors: toArray(errRes),
        events: toArray(eventsRes),
      });
    }

    // 2. Single app user verification details
    if (userId) {
      const enc = encodeURIComponent(userId);
      const [user, userDevices, activity] = await Promise.all([
        iotGet('/app-users/' + enc, bypass),
        iotGet('/app-users/' + enc + '/devices', bypass).catch(() => []),
        iotGet('/app-users/' + enc + '/activity', bypass).catch(() => []),
      ]);
      return NextResponse.json({
        user,
        devices: toArray(userDevices),
        activity: toArray(activity),
      });
    }

    // 3. Full overview + snake_case PostgreSQL mapping
    const qs = new URLSearchParams({ page, limit });
    if (uid) qs.set('uid', uid);
    if (category) qs.set('category', category);
    if (severity) qs.set('severity', severity);
    if (from) qs.set('from', from);
    if (to) qs.set('to', to);

    const [devicesRaw, eventsRes, usersRaw, ownershipsRaw, health, metrics, mqttStatus] = await Promise.all([
      iotGet('/devices', bypass),
      iotGet('/device-events?' + qs.toString(), bypass),
      iotGet('/app-users', bypass).catch(() => null),
      iotGet('/device-ownerships', bypass).catch(() => null),
      iotGet('/system/health', bypass).catch(() => null),
      iotGet('/system/metrics', bypass).catch(() => null),
      iotGet('/mqtt/status', bypass).catch(() => null),
    ]);

    const devices = toArray(devicesRaw);
    const rawUsers = toArray(usersRaw);
    const ownerships = toArray(ownershipsRaw);

    const userById = new Map();
    rawUsers.forEach((u) => {
      const id = String(u.id || u._id || u.user_id || u.userId || '');
      if (id) userById.set(id, u);
    });

    const deviceById = new Map();
    devices.forEach((d) => {
      if (d.id) deviceById.set(String(d.id), d);
      if (d.uid) deviceById.set(String(d.uid), d);
    });

    // Map app_users + public.app_user_devices
    const appUsers = rawUsers.map((u) => {
      const id = String(u.id || u._id || u.user_id || u.userId || '');
      const links = ownerships.filter(
        (o) => String(o.user_id || o.userId || o.app_user_id || o.user?.id || '') === id
      );
      const linkedDevices = links.map((o) => {
        const dev = o.device || deviceById.get(String(o.device_id || o.deviceId || o.uid || '')) || {};
        return {
          uid: dev.uid || o.uid || o.device_uid || 'Unknown',
          model: dev.model || o.model || 'Device',
          status: dev.status || 'offline',
          role: o.relationship_type || o.role || 'OWNER',
          addedAt: o.added_at || o.addedAt || null,
          syncedAt: o.synced_at || o.syncedAt || null,
        };
      });
      return {
        id,
        name: u.name || 'Customer',
        email: u.email || '',
        createdAt: u.created_at || u.createdAt || u.created || null,
        lastLoginAt: u.last_login_at || u.lastLoginAt || null,
        deviceCount: linkedDevices.length || Number(u.device_count || u.deviceCount || 0),
        linkedDevices,
      };
    });

    // Attach primary owner info to each device
    const enrichedDevices = devices.map((d) => {
      const links = ownerships.filter(
        (o) =>
          String(o.device_id || o.deviceId || '') === String(d.id || '') ||
          String(o.uid || o.device_uid || '') === String(d.uid || '')
      );
      const owners = links.map((o) => {
        const u = o.user || userById.get(String(o.user_id || o.userId || '')) || {};
        return {
          id: u.id || o.user_id || o.userId || '',
          name: u.name || 'Customer',
          email: u.email || '',
          role: o.relationship_type || o.role || 'OWNER',
          addedAt: o.added_at || o.addedAt || null,
        };
      });
      return { ...d, owners };
    });

    const online = devices.filter((d) => String(d.status).toLowerCase() === 'online').length;

    return NextResponse.json({
      stats: {
        totalDevices: devices.length,
        onlineDevices: online,
        offlineDevices: devices.length - online,
        totalEvents: eventsRes?.pagination?.total ?? toArray(eventsRes).length,
        registeredUsers: usersRaw ? appUsers.length : null,
        totalOwnerships: ownerships.length,
      },
      devices: enrichedDevices,
      events: toArray(eventsRes),
      pagination: eventsRes?.pagination || { total: 0, page: 1, limit: Number(limit), totalPages: 1 },
      appUsers,
      system: { health, metrics, mqtt: mqttStatus },
    });
  } catch (err) {
    return fail('IoT connection error: ' + err.message, 502);
  }
}
