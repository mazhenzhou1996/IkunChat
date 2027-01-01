function formatTime(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
}

async function refreshStatus() {
  const res = await chrome.runtime.sendMessage({ type: 'CHECK_SERVER' });
  const serverEl = document.getElementById('server-status');
  const lastEl = document.getElementById('last-sync');
  if (res && res.connected) {
    serverEl.textContent = `✓ 已连接 IkunChat（端口 ${res.status.port}）`;
    serverEl.className = 'status-ok';
  } else {
    serverEl.textContent = '✕ 未检测到 IkunChat 桌面端，请先打开软件';
    serverEl.className = 'status-err';
  }
  const local = (res && res.local) || {};
  const parts = [];
  if (local.lastSyncAt) parts.push(`上次同步 ${formatTime(local.lastSyncAt)}`);
  if (local.lastCookieCount) parts.push(`写入 Cookie ${local.lastCookieCount} 条`);
  lastEl.textContent = parts.join(' · ');
}

document.getElementById('sync-btn').addEventListener('click', async () => {
  const btn = document.getElementById('sync-btn');
  const out = document.getElementById('result-text');
  btn.disabled = true;
  btn.textContent = '正在同步…';
  out.textContent = '';
  try {
    const res = await chrome.runtime.sendMessage({ type: 'SYNC_NOW' });
    if (res && res.ok) {
      out.textContent = `同步完成：写入 ${res.cookieOk || 0} 条 Cookie、${res.storageOrigins || 0} 个站点网页令牌。`;
    } else {
      out.textContent = `同步未完成：${(res && res.error) || '请重试'}`;
    }
  } catch (err) {
    out.textContent = `同步失败：${err.message || err}`;
  } finally {
    btn.disabled = false;
    btn.textContent = '立即同步 Chrome 登录';
    refreshStatus();
  }
});

refreshStatus();
