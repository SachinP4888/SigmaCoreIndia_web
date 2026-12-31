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
  const page = searchParams.get('page') || '1';
  const limit = Math.min(Number(searchParams.get('limit') || 100), 100).toString();
  const bypass = searchParams.get('refresh') === '1';

  try {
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

    if (userId) {
      const enc = encodeURIComponent(userId);
      const [user, userDevices, activity] = await Promise.all([
        iotGet('/app-users/' + enc, bypass),
        iotGet('/app-users/' + enc + '/devices', bypass).catch(() => []),
        iotGet('/app-users/' + enc + '/activity', bypass).catch(() => []),
      ]);
      return NextResponse.json({ user, devices: toArray(userDevices), activity: toArray(activity) });
    }

    const qs = new URLSearchParams({ page, limit });
    if (uid) qs.set('uid', uid);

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
    let ownerships = toArray(ownershipsRaw);

    // Fallback: if /device-ownerships is restricted, build links from /app-users/:id/devices
    if (!ownerships.length && rawUsers.length) {
      const perUser = await Promise.all(
        rawUsers.map(async (u) => {
          const id = String(u.id || u.user_id || '');
          if (!id) return [];
          const devs = toArray(await iotGet('/app-users/' + encodeURIComponent(id) + '/devices', bypass).catch(() => []));
          return devs.map((d) => ({
            user_id: id,
            device_id: d.id || d.device_id || d.device?.id,
            uid: d.uid || d.device?.uid,
            relationship_type: d.relationship_type || d.role || 'OWNER',
            added_at: d.added_at || null,
            user: u,
            device: d.device || d,
          }));
        })
      );
      ownerships = perUser.flat();
    }

    const userById = new Map(rawUsers.map((u) => [String(u.id || u.user_id || ''), u]));
    const deviceById = new Map();
    devices.forEach((d) => {
      if (d.id) deviceById.set(String(d.id), d);
      if (d.uid) deviceById.set(String(d.uid), d);
    });

    const appUsers = rawUsers.map((u) => {
      const id = String(u.id || u.user_id || '');
      const links = ownerships.filter((o) => String(o.user_id || o.userId || '') === id);
      const linkedDevices = links.map((o) => {
        const dev = o.device || deviceById.get(String(o.device_id || o.uid || '')) || {};
        return {
          uid: dev.uid || o.uid || 'Unknown',
          model: dev.model || 'Device',
          status: dev.status || 'offline',
          role: o.relationship_type || o.role || 'OWNER',
          addedAt: o.added_at || null,
        };
      });
      return {
        id,
        name: u.name || 'Customer',
        email: u.email || '',
        createdAt: u.created_at || u.createdAt || null,
        lastLoginAt: u.last_login_at || u.lastLoginAt || null,
        deviceCount: linkedDevices.length,
        linkedDevices,
      };
    });

    const enrichedDevices = devices.map((d) => {
      const links = ownerships.filter(
        (o) => String(o.device_id || '') === String(d.id || '') || String(o.uid || '') === String(d.uid || '')
      );
      const owners = links.map((o) => {
        const u = o.user || userById.get(String(o.user_id || '')) || {};
        return { id: u.id || o.user_id || '', name: u.name || 'Customer', email: u.email || '', role: o.relationship_type || 'OWNER' };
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
      appUsers,
      system: { health, metrics, mqtt: mqttStatus },
    });
  } catch (err) {
    return fail('IoT connection error: ' + err.message, 502);
  }
}
