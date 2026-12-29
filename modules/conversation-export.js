/**
 * Exports every open AI panel's conversation as one Markdown file.
 *
 * The content scripts answer IKUNCHAT_SUMMARY_COLLECT with all Q&A turns
 * currently rendered in each panel. This module only reads those turns, builds
 * a readable document, and triggers a browser download; no clipboard access
 * and no modal page are involved.
 */

const COLLECT_REQUEST_TYPE = 'IKUNCHAT_SUMMARY_COLLECT';
const COLLECT_RESULT_TYPE = 'IKUNCHAT_SUMMARY_RESULT';
const COLLECT_TIMEOUT_MS = 8000;
const MAX_TURN_CHARS = 100000;

let deps = null;
let initialized = false;
let buttonEl = null;
let busy = false;
let runToken = 0;
const pendingRequests = new Map();

function pad2(value) {
  return String(value).padStart(2, '0');
}

function formatLocalDateTime(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
}

function formatFileTimestamp(date) {
  return `${date.getFullYear()}${pad2(date.getMonth() + 1)}${pad2(date.getDate())}-${pad2(date.getHours())}${pad2(date.getMinutes())}${pad2(date.getSeconds())}`;
}

function collectPanelInfos() {
  const sourcePanels = (deps && typeof deps.getPanels === 'function' ? deps.getPanels() : []) || [];
  const usedNames = new Map();
  return sourcePanels
    .map((panel, index) => {
      if (!panel || !panel.iframe) return null;
      const providerId = panel.providerId || '';
      const baseName = (deps.getProviderName && deps.getProviderName(providerId)) || providerId || `AI ${index + 1}`;
      const seen = usedNames.get(baseName) || 0;
      usedNames.set(baseName, seen + 1);
      return {
        key: `${panel.id || 'panel'}-${index}`,
        providerId,
        name: seen > 0 ? `${baseName} ${seen + 1}` : baseName,
        iframe: panel.iframe,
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
  if (!pending.iframe || pending.iframe.contentWindow !== event.source) return;
  pendingRequests.delete(data.requestId);
  clearTimeout(pending.timerId);
  pending.resolve({ payload: data, timedOut: false, failed: '' });
}

function requestPanelConversation(panelInfo, token, requestId) {
  return new Promise((resolve) => {
    if (!panelInfo.iframe || !panelInfo.iframe.contentWindow) {
      resolve({ payload: null, timedOut: false, failed: 'no-frame' });
      return;
    }
    const timerId = setTimeout(() => {
      if (pendingRequests.has(requestId)) {
        pendingRequests.delete(requestId);
        resolve({ payload: null, timedOut: true, failed: 'timeout' });
      }
    }, COLLECT_TIMEOUT_MS);
    pendingRequests.set(requestId, {
      iframe: panelInfo.iframe,
      token,
      timerId,
      resolve: (value) => resolve({ ...value, token }),
    });
    try {
      panelInfo.iframe.contentWindow.postMessage({
        type: COLLECT_REQUEST_TYPE,
        context: 'multi-panel',
        requestId,
        providerId: panelInfo.providerId,
      }, '*');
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
      deps?.showToast?.('当前没有可导出的 AI 面板');
      return;
    }

    deps?.showToast?.('正在读取所有 AI 的对话…');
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
    deps?.showToast?.(`已导出 ${results.length} 个 AI 的对话`);
  } catch (error) {
    console.error('[Conversation Export] Failed to export all conversations:', error);
    deps?.showToast?.('导出对话失败，请重试');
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

export function setupConversationExport(options) {
  deps = options || {};
  if (initialized) return;
  initialized = true;
  buttonEl = document.getElementById('export-all-btn');
  buttonEl?.addEventListener('click', exportAllConversations);
  window.addEventListener('message', handleCollectionMessage);
}