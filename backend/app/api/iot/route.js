import { NextResponse } from 'next/server';
import { currentAdmin, fail } from '@/lib/auth';
import { iotGet } from '@/lib/iotClient';

export async function GET(req) {
  const admin = await currentAdmin();
  if (!admin) return fail('Please sign in.', 401);

  const { searchParams } = new URL(req.url);
  const uid = searchParams.get('uid') || '';
  const category = searchParams.get('category') || '';
  const severity = searchParams.get('severity') || '';
  const eventType = searchParams.get('eventType') || '';
  const page = searchParams.get('page') || '1';
  const limit = searchParams.get('limit') || '25';

  try {
    // Single device detail lookup
    if (searchParams.get('single') === '1' && uid) {
      const [device, eventsRes] = await Promise.all([
        iotGet('/devices/' + encodeURIComponent(uid)),
        iotGet('/device-events?uid=' + encodeURIComponent(uid) + '&limit=50').catch(() => ({ data: [] })),
      ]);
      return NextResponse.json({
        device,
        events: Array.isArray(eventsRes?.data) ? eventsRes.data : [],
      });
    }

    // Full overview: devices + filtered/paginated logs
    const qs = new URLSearchParams({ page, limit });
    if (uid) qs.set('uid', uid);
    if (category) qs.set('category', category);
    if (severity) qs.set('severity', severity);
    if (eventType) qs.set('eventType', eventType);

    const [devicesRaw, eventsRes] = await Promise.all([
      iotGet('/devices'),
      iotGet('/device-events?' + qs.toString()),
    ]);

    const devices = Array.isArray(devicesRaw) ? devicesRaw : devicesRaw?.data || [];
    const online = devices.filter((d) => String(d.status).toLowerCase() === 'online').length;

    return NextResponse.json({
      stats: {
        totalDevices: devices.length,
        onlineDevices: online,
        offlineDevices: devices.length - online,
        totalEvents: eventsRes?.pagination?.total ?? (eventsRes?.data?.length || 0),
      },
      devices,
      events: Array.isArray(eventsRes?.data) ? eventsRes.data : [],
      pagination: eventsRes?.pagination || { total: 0, page: 1, limit: 25, totalPages: 1 },
    });
  } catch (err) {
    return fail('IoT connection error: ' + err.message, 502);
  }
}
