/**
 * Exports every open AI panel's conversation as one Markdown file.
 *
 * The content scripts answer IKUNCHAT_SUMMARY_COLLECT with all Q&A turns
 * currently rendered in each panel. This module only reads those turns, builds
 * a readable document, and triggers a browser download; no clipboard access
 * and no modal page are involved.
 */

import { t } from './i18n.js';

function lt(key, fallback, substitutions = null) {
  const message = t(key, substitutions);
  const values = substitutions === null ? [] : (Array.isArray(substitutions) ? substitutions : [substitutions]);
  const resolvedFallback = values.reduce(
    (text, value, index) => text.replaceAll(`${index + 1}`, String(value)),
    fallback
  );
  return message && message !== key ? message : resolvedFallback;
}

const COLLECT_REQUEST_TYPE = 'IKUNCHAT_SUMMARY_COLLECT';
const COLLECT_RESULT_TYPE = 'IKUNCHAT_SUMMARY_RESULT';
const COLLECT_TIMEOUT_MS = 8000;
const MAX_TURN_CHARS = 100000;
const PROGRESS_POLL_ACTIVE_MS = 700;
const PROGRESS_POLL_IDLE_MS = 1800;
const PROGRESS_REQUEST_TIMEOUT_MS = 2500;
const PROGRESS_FALLBACK_CONFIRM_MS = 2200;
const PROGRESS_SETTLE_MS = 6000;

let deps = null;
let initialized = false;
let buttonEl = null;
let busy = false;
let runToken = 0;
const pendingRequests = new Map();
let progressEl = null;
let progressPollTimer = null;
let progressPollRunning = false;
let progressCycle = 0;
let progressStatuses = new Map();
let progressRound = null;
let lastProgressState = { percent: 0, active: false, standby: true };

function pad2(value) {
  return String(value).padStart(2, '0');
}

function formatLocalDateTime(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
}

function formatFileTimestamp(date) {
  return `${date.getFullYear()}${pad2(date.getMonth() + 1)}${pad2(date.getDate())}-${pad2(date.getHours())}${pad2(date.getMinutes())}${pad2(date.getSeconds())}`;
}

function collectPanelInfos(sourcePanels) {
  const source = sourcePanels || ((deps && typeof deps.getPanels === 'function' ? deps.getPanels() : []) || []);
  const usedNames = new Map();
  return source
    .map((panel, index) => {
      if (!panel || !panel.iframe) return null;
      const providerId = panel.providerId || '';
      const baseName = (deps.getProviderName && deps.getProviderName(providerId)) || providerId || `AI ${index + 1}`;
      const seen = usedNames.get(baseName) || 0;
      usedNames.set(baseName, seen + 1);
      const key = `${panel.id || 'panel'}-${index}`;
      return {
        key,
        panelId: String(panel.id || key),
        providerId,
        name: seen > 0 ? `${baseName} ${seen + 1}` : baseName,
        iframe: panel.iframe,
        nativeView: panel.nativeView === true,
      };
    })
    .filter(Boolean);
}

function normalizeTurns(rawTurns) {
  if (!Array.isArray(rawTurns)) return [];
  return rawTurns
    .map((turn) => ({
      role: turn && turn.role === 'user' ? 'user' : 'assistant',
      text: String(turn && turn.text ? turn.text : '')
        .replace(/\r\n?/g, '\n')
        .trim()
        .slice(0, MAX_TURN_CHARS),
    }))
    .filter((turn) => turn.text);
}

function normalizeResult(payload, panelInfo) {
  const turns = normalizeTurns(payload && payload.turns);
  let status = payload && typeof payload.status === 'string' ? payload.status : 'error';
  if (!['complete', 'generating', 'empty', 'error'].includes(status)) status = 'error';
  const hasAnswer = turns.some((turn) => turn.role === 'assistant');
  if (status === 'complete' && !hasAnswer) status = 'empty';
  if (status === 'error' && hasAnswer) status = 'complete';
  let note = '';
  if (!payload) note = '无法读取该 AI 面板';
  else if (status === 'empty') note = '没有读取到已加载的对话内容';
  else if (status === 'error') note = '读取失败，未能获取该 AI 的对话';
  return {
    key: panelInfo.key,
    providerId: panelInfo.providerId,
    name: panelInfo.name,
    status,
    turns,
    url: (payload && typeof payload.url === 'string' && payload.url) || '',
    note,
  };
}

function statusLabel(result) {
  const answerCount = result.turns.filter((turn) => turn.role !== 'user').length;
  if (result.status === 'generating') {
    return `正在生成（已导出点击时的已生成内容，共 ${answerCount} 条回答）`;
  }
  if (result.status === 'empty') return '没有读取到对话';
  if (result.status === 'error') return '读取失败';
  return `已导出（${answerCount} 条回答）`;
}

function buildMarkdown(results, exportedAt) {
  const lines = [];
  lines.push('# IkunChat 全部 AI 对话导出', '');
  lines.push(`- 导出时间：${formatLocalDateTime(exportedAt)}`);
  lines.push(`- 打开的 AI 面板：${results.length} 个`);
  lines.push('- 导出范围：工作台内每个 AI 面板的全部对话，从最早一条消息到点击“一键总结”时的最新消息。');
  lines.push('- 说明：只读取各 AI 面板当前已加载的页面内容；正在生成中的回答已保留点击时已生成的部分，并在对应位置注明。');
  lines.push('', '---', '');

  results.forEach((result, index) => {
    lines.push(`## ${index + 1}. ${result.name}`, '');
    lines.push(`- 导出状态：${statusLabel(result)}`);
    if (result.url) lines.push(`- 页面：${result.url}`);
    if (!result.turns.length) {
      lines.push('', result.note || '没有读取到对话内容。', '', '---', '');
      return;
    }

    const answers = result.turns.filter((turn) => turn.role !== 'user');
    const questions = result.turns.filter((turn) => turn.role === 'user');
    lines.push(`- 对话内容：${questions.length} 条提问 · ${answers.length} 条回答`, '');

    let questionIndex = 0;
    let answerIndex = 0;
    let lastAssistantTurn = null;
    for (let turnIndex = result.turns.length - 1; turnIndex >= 0; turnIndex -= 1) {
      if (result.turns[turnIndex].role !== 'user') {
        lastAssistantTurn = result.turns[turnIndex];
        break;
      }
    }
    for (const turn of result.turns) {
      if (turn.role === 'user') {
        questionIndex += 1;
        lines.push(`### 提问 ${questionIndex}`, '', turn.text, '');
      } else {
        answerIndex += 1;
        lines.push(`### 回答 ${answerIndex}`, '', turn.text, '');
        if (result.status === 'generating' && turn === lastAssistantTurn) {
          lines.push('> 注：点击“一键总结”时该回答仍在生成，以上为当时已生成的内容，并非完整回答。', '');
        }
      }
    }
    lines.push('---', '');
  });

  return `${lines.join('\n').trimEnd()}\n`;
}

function triggerDownload(content, fileName) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

function handleCollectionMessage(event) {
  const data = event && event.data;
  if (!data || data.type !== COLLECT_RESULT_TYPE || data.context !== 'multi-panel' || !data.requestId) return;
  const pending = pendingRequests.get(data.requestId);
  if (!pending) return;
  const matchesNative = Boolean(pending.nativePanelId) && event.__ikunNativePanelId === pending.nativePanelId;
  const matchesIframe = Boolean(pending.iframe) && pending.iframe.contentWindow === event.source;
  if (!matchesNative && !matchesIframe) return;
  pendingRequests.delete(data.requestId);
  clearTimeout(pending.timerId);
  pending.resolve({ payload: data, timedOut: false, failed: '' });
}

function requestPanelConversation(panelInfo, token, requestId, options = {}) {
  return new Promise((resolve) => {
    const isNative = panelInfo.nativeView === true;
    if (isNative) {
      if (typeof deps?.postToPanel !== 'function') {
        resolve({ payload: null, timedOut: false, failed: 'no-frame' });
        return;
      }
    } else if (!panelInfo.iframe || !panelInfo.iframe.contentWindow) {
      resolve({ payload: null, timedOut: false, failed: 'no-frame' });
      return;
    }
    const timeoutMs = options.timeoutMs || COLLECT_TIMEOUT_MS;
    const timerId = setTimeout(() => {
      if (pendingRequests.has(requestId)) {
        pendingRequests.delete(requestId);
        resolve({ payload: null, timedOut: true, failed: 'timeout' });
      }
    }, timeoutMs);
    pendingRequests.set(requestId, {
      iframe: isNative ? null : panelInfo.iframe,
      nativePanelId: isNative ? panelInfo.panelId : null,
      token,
      timerId,
      resolve: (value) => resolve({ ...value, token }),
    });
    try {
      const request = {
        type: COLLECT_REQUEST_TYPE,
        context: 'multi-panel',
        requestId,
        providerId: panelInfo.providerId,
      };
      if (options.statusOnly) request.statusOnly = true;
      if (isNative) deps.postToPanel(panelInfo, request);
      else panelInfo.iframe.contentWindow.postMessage(request, '*');
    } catch (error) {
      clearTimeout(timerId);
      pendingRequests.delete(requestId);
      resolve({ payload: null, timedOut: false, failed: 'post-failed' });
    }
  });
}

async function exportAllConversations() {
  if (busy) return;
  const token = ++runToken;
  busy = true;
  if (buttonEl) {
    buttonEl.disabled = true;
    buttonEl.classList.add('is-busy');
  }

  try {
    const panels = collectPanelInfos();
    if (!panels.length) {
      deps?.showToast?.(lt('toastNoPanelsToExport', 'No AI panels to export'));
      return;
    }

    deps?.showToast?.(lt('toastReadingConversations', 'Reading conversations from all AIs…'));
    const startedAt = Date.now();
    const responses = await Promise.all(panels.map((panel, index) =>
      requestPanelConversation(panel, token, `export-${token}-${index}-${startedAt}-${Math.random().toString(36).slice(2, 8)}`)
    ));
    if (token !== runToken) return;

    const results = panels.map((panel, index) => {
      const response = responses[index];
      if (!response || !response.payload) {
        let note = '无法读取该 AI 面板';
        if (response && response.failed === 'timeout') note = '读取超时，未能获取该 AI 的对话';
        else if (response && response.failed === 'no-frame') note = '面板尚未加载完成，未能获取该 AI 的对话';
        else if (response && response.failed === 'post-failed') note = '无法向该面板发送读取请求';
        return {
          key: panel.key,
          providerId: panel.providerId,
          name: panel.name,
          status: 'error',
          turns: [],
          url: '',
          note,
        };
      }
      return normalizeResult(response.payload, panel);
    });

    const exportedAt = new Date();
    const markdown = buildMarkdown(results, exportedAt);
    const fileName = `IkunChat-全部AI对话-${formatFileTimestamp(exportedAt)}.md`;
    triggerDownload(markdown, fileName);
    deps?.showToast?.(lt('toastExportedConversations', 'Exported conversations from $1 AIs', [String(results.length)]));
  } catch (error) {
    console.error('[Conversation Export] Failed to export all conversations:', error);
    deps?.showToast?.(lt('toastExportFailed', 'Failed to export conversations. Please try again.'));
  } finally {
    if (token === runToken) {
      busy = false;
      if (buttonEl) {
        buttonEl.disabled = false;
        buttonEl.classList.remove('is-busy');
      }
    }
  }
}

function getProgressPanels() {
  const activePanels = deps && typeof deps.getActivePanels === 'function' ? deps.getActivePanels() : null;
  return collectPanelInfos(Array.isArray(activePanels) ? activePanels : null);
}

function updateProgressDisplay(percent, detail, active = false, standby = false) {
  if (!progressEl) return;
  const value = Math.max(0, Math.min(100, Math.round(Number(percent) || 0)));
  const isComplete = value >= 100;
  const isActive = active && !isComplete;
  const isStandby = standby && !isComplete && !isActive;
  const statusText = isActive
    ? lt('completionProgressWorking', 'Working')
    : isStandby
      ? lt('completionProgressPending', 'Pending')
      : lt('completionProgressDone', 'Done');
  progressEl.textContent = `${value}% ${statusText}`;
  lastProgressState = { percent: value, active: isActive, standby: isStandby };
  progressEl.dataset.progress = String(value);
  progressEl.classList.toggle('is-complete', isComplete);
  progressEl.classList.toggle('is-active', isActive);
  progressEl.classList.toggle('is-standby', isStandby);
  const label = detail || lt('completionProgressLabel', 'AI answer completion progress: $1%', [String(value)]);
  progressEl.title = label;
  progressEl.setAttribute('aria-label', label);
}

function recalculateCompletionProgress() {
  const currentIds = Array.from(progressStatuses.keys());
  if (!currentIds.length) {
    progressRound = null;
    updateProgressDisplay(0, lt('completionProgressNoPanels', 'AI answer completion progress: no panels to monitor'), false, true);
    return;
  }

  if (progressRound) {
    const validIds = Array.from(progressRound.panelIds).filter((id) => progressStatuses.has(id));
    if (!validIds.length) {
      progressRound = null;
    } else {
      if (validIds.length !== progressRound.panelIds.size) {
        progressRound.panelIds = new Set(validIds);
        for (const id of [...progressRound.completed]) {
          if (!progressRound.panelIds.has(id)) progressRound.completed.delete(id);
        }
        for (const id of [...progressRound.observedGenerating]) {
          if (!progressRound.panelIds.has(id)) progressRound.observedGenerating.delete(id);
        }
        for (const id of [...progressRound.pendingSignature.keys()]) {
          if (!progressRound.panelIds.has(id)) progressRound.pendingSignature.delete(id);
        }
        for (const id of [...progressRound.baseline.keys()]) {
          if (!progressRound.panelIds.has(id)) progressRound.baseline.delete(id);
        }
      }
    }
  }

  if (progressRound) {
    const total = progressRound.panelIds.size;
    const done = progressRound.completed.size;
    const generating = Array.from(progressRound.panelIds)
      .filter((id) => progressStatuses.get(id)?.status === 'generating').length;
    const percent = total ? Math.round((done / total) * 100) : 0;
    updateProgressDisplay(
      percent,
      generating > 0
        ? lt('completionProgressCountGenerating', 'AI answer completion progress: $1/$2 done, $3 generating', [String(done), String(total), String(generating)])
        : lt('completionProgressCount', 'AI answer completion progress: $1/$2 done', [String(done), String(total)]),
      percent < 100
    );
    return;
  }

  const total = currentIds.length;
  const done = currentIds.filter((id) => progressStatuses.get(id)?.status === 'complete').length;
  const generating = currentIds.filter((id) => progressStatuses.get(id)?.status === 'generating').length;
  const percent = total ? Math.round((done / total) * 100) : 0;
  if (generating > 0) {
    updateProgressDisplay(
      percent,
      lt('completionProgressCountGenerating', 'AI answer completion progress: $1/$2 done, $3 generating', [String(done), String(total), String(generating)]),
      percent < 100
    );
    return;
  }
  updateProgressDisplay(0, lt('completionProgressWaiting', 'AI answer completion progress: waiting to send'), false, true);
}

function updateProgressRoundFromResponse(panelId, status, signature, now) {
  if (!progressRound || !progressRound.panelIds.has(panelId)) return;
  if (status === 'generating') {
    progressRound.observedGenerating.add(panelId);
    progressRound.completed.delete(panelId);
    progressRound.pendingSignature.delete(panelId);
    return;
  }
  if (status === 'error' || status === 'empty') {
    // A single slow/timed-out status poll must not undo an answer that has
    // already been confirmed complete. Empty/error panels that stay settled
    // are counted after the grace period in pollCompletionProgress().
    progressRound.pendingSignature.delete(panelId);
    return;
  }
  if (status !== 'complete') {
    progressRound.completed.delete(panelId);
    progressRound.pendingSignature.delete(panelId);
    return;
  }
  const baseline = progressRound.baseline.get(panelId);
  const elapsed = now - progressRound.startedAt;
  const eligible = progressRound.observedGenerating.has(panelId)
    || (baseline == null
      ? elapsed >= PROGRESS_FALLBACK_CONFIRM_MS
      : Boolean(signature) && signature !== baseline);
  if (!eligible) {
    progressRound.pendingSignature.delete(panelId);
    return;
  }
  const previous = progressRound.pendingSignature.get(panelId);
  if (previous !== undefined && previous === signature) {
    progressRound.completed.add(panelId);
  } else {
    if (progressRound.completed.has(panelId) && previous !== undefined) {
      progressRound.completed.delete(panelId);
    }
    progressRound.pendingSignature.set(panelId, signature);
  }
}

function scheduleNextProgressPoll(delay) {
  clearTimeout(progressPollTimer);
  const active = progressRound && progressRound.completed.size < progressRound.panelIds.size;
  const interval = delay != null ? delay : (active ? PROGRESS_POLL_ACTIVE_MS : PROGRESS_POLL_IDLE_MS);
  progressPollTimer = setTimeout(() => {
    progressPollTimer = null;
    pollCompletionProgress();
  }, interval);
}

async function pollCompletionProgress() {
  if (progressPollRunning) return;
  progressPollRunning = true;
  const cycle = ++progressCycle;
  try {
    const panels = getProgressPanels();
    if (!panels.length) {
      progressStatuses = new Map();
      progressRound = null;
      recalculateCompletionProgress();
      return;
    }
    const startedAt = Date.now();
    const responses = await Promise.all(panels.map((panel, index) =>
      requestPanelConversation(
        panel,
        -1,
        `progress-${cycle}-${index}-${startedAt}-${Math.random().toString(36).slice(2, 8)}`,
        { timeoutMs: PROGRESS_REQUEST_TIMEOUT_MS, statusOnly: true }
      )
    ));
    const nextStatuses = new Map();
    const now = Date.now();
    responses.forEach((response, index) => {
      const panel = panels[index];
      const payload = response && response.payload;
      let status = payload && typeof payload.status === 'string' ? payload.status : 'error';
      if (!['generating', 'complete', 'empty', 'error'].includes(status)) status = 'error';
      const signature = payload && typeof payload.signature === 'string' ? payload.signature : '';
      nextStatuses.set(panel.panelId, { status, signature, updatedAt: now });
      updateProgressRoundFromResponse(panel.panelId, status, signature, now);
    });
    if (progressRound) {
      const anyGenerating = Array.from(nextStatuses.values()).some((entry) => entry.status === 'generating');
      const elapsed = now - progressRound.startedAt;
      if (!anyGenerating && elapsed >= PROGRESS_SETTLE_MS) {
        for (const id of progressRound.panelIds) {
          if (progressRound.completed.has(id)) continue;
          const status = nextStatuses.get(id)?.status;
          if (status === 'empty' || status === 'error') {
            progressRound.completed.add(id);
            progressRound.pendingSignature.delete(id);
          }
        }
      }
    }
    progressStatuses = nextStatuses;
    recalculateCompletionProgress();
  } catch (error) {
    console.warn('[Conversation Export] Progress monitor failed:', error);
  } finally {
    progressPollRunning = false;
    scheduleNextProgressPoll();
  }
}

export function notifyCompletionRoundStarted(panelIds) {
  const ids = Array.from(new Set((panelIds || []).map((id) => String(id)).filter(Boolean)));
  if (!ids.length) return;
  const baseline = new Map();
  for (const id of ids) {
    const previous = progressStatuses.get(id);
    baseline.set(id, previous && previous.signature ? previous.signature : null);
  }
  progressRound = {
    panelIds: new Set(ids),
    baseline,
    completed: new Set(),
    observedGenerating: new Set(),
    pendingSignature: new Map(),
    startedAt: Date.now(),
  };
  updateProgressDisplay(0, lt('completionProgressStart', 'AI answer completion progress: 0/$1 done', [String(ids.length)]), true);
  scheduleNextProgressPoll(50);
}

export function restrictCompletionRound(panelIds) {
  if (!progressRound) return;
  const keep = new Set((panelIds || []).map((id) => String(id)));
  progressRound.panelIds = new Set(Array.from(progressRound.panelIds).filter((id) => keep.has(id)));
  if (!progressRound.panelIds.size) {
    progressRound = null;
    recalculateCompletionProgress();
    return;
  }
  for (const id of [...progressRound.completed]) {
    if (!progressRound.panelIds.has(id)) progressRound.completed.delete(id);
  }
  for (const id of [...progressRound.observedGenerating]) {
    if (!progressRound.panelIds.has(id)) progressRound.observedGenerating.delete(id);
  }
  for (const id of [...progressRound.pendingSignature.keys()]) {
    if (!progressRound.panelIds.has(id)) progressRound.pendingSignature.delete(id);
  }
  for (const id of [...progressRound.baseline.keys()]) {
    if (!progressRound.panelIds.has(id)) progressRound.baseline.delete(id);
  }
  recalculateCompletionProgress();
}

export function refreshConversationExportLanguage() {
  if (progressRound || progressStatuses.size > 0) {
    recalculateCompletionProgress();
  } else {
    updateProgressDisplay(lastProgressState.percent, null, lastProgressState.active, lastProgressState.standby);
  }
}

export function setupConversationExport(options) {
  deps = options || {};
  if (initialized) return;
  initialized = true;
  buttonEl = document.getElementById('export-all-btn');
  buttonEl?.addEventListener('click', exportAllConversations);
  progressEl = document.getElementById('completion-progress');
  window.addEventListener('message', handleCollectionMessage);
  updateProgressDisplay(0, lt('completionProgressZero', 'AI answer completion progress: 0%'), false, true);
  scheduleNextProgressPoll(350);
}