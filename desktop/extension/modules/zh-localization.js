// 扩展页面中文补全：把扩展里硬编码为英文的按钮提示、弹窗、选项与动态文案
// 翻成中文，让 Chrome 插件页面与桌面版一样完整显示中文。
// 仅在界面语言为中文时生效。

export const ZH_TOOLTIP_TITLES = {
  'Add Panel': '添加面板',
  'Switch Mode': '切换模式',
  'Collapse Toolbar': '收起工具栏',
  'Expand Toolbar': '展开工具栏',
  'New Chat for All': '为所有面板新建对话',
  'Temporary Chat for All': '为所有面板开启临时对话',
  'Change Layout': '切换布局',
  'Settings': '设置',
  'Prompt Library': '提示词库',
  'Clear All Inputs': '清空所有输入',
  'Fill Input Boxes': '填充输入框',
  'Send to All': '发送给所有面板',
  'Retry Failed Panels': '重试失败的面板',
  'Retry Failed': '重试失败',
  'Refresh': '刷新',
  'Switch Provider': '切换 AI',
  'Remove panel': '移除面板',
  'Google mode': 'Google 模式',
  'Google provider mode': 'Google 模式',
  'Google account (/u/0, /u/1, …)': 'Google 账号（/u/0、/u/1…）',
  'Switch to Tab Mode': '切换到标签页模式',
  'Switch to Popup Mode': '切换到弹窗模式',
  'Attach images or documents': '添加图片或文档',
  'Close': '关闭',
  'Default': '默认',
  'Snapshot area': '截图区域',
  'Show favorites only': '仅显示收藏',
  'Recently used': '最近使用',
  'Panels per page': '每页显示',
  'Model': '模型',
  'model': '模型',
  'New conversation': '新建对话',
  'Attach image or text document': '添加图片或文本文档',
  'Message': '消息',
  'Stop generating': '停止生成',
  'Send message': '发送消息',
  'Remove image': '移除图片',
  'Retry': '重试',
  'Copy': '复制',
  'Single Panel': '单面板',
  '1x2 Column': '1×2 单列 2 行',
  '1x2 Row': '1×2 一行 2 列',
  '1x3 Row': '1×3 一行 3 列',
  '1x4 Row': '1×4 一行 4 列',
  '1x5 Row': '1×5 一行 5 列',
  '1x6 Row': '1×6 一行 6 列',
  '1x7 Row': '1×7 一行 7 列',
  '1x8 Row': '1×8 一行 8 列',
  '1x9 Row': '1×9 一行 9 列',
  '1x10 Row': '1×10 一行 10 列',
  '1x11 Row': '1×11 一行 11 列',
  '1x12 Row': '1×12 一行 12 列',
  '1x20 Row': '1×20 一行 20 列',
  '2x1 Column': '2×1 单列 2 行',
  '2x2 Grid': '2×2 网格',
  '2x3 Grid': '2×3 网格',
  '2x4 Grid': '2×4 网格',
  '2x5 Grid': '2×5 网格',
  '2x6 Grid': '2×6 网格',
  '3x1 Row': '3×1 一行 3 列',
  '3x2 Grid': '3×2 网格',
  '3x3 Grid': '3×3 网格',
  '4x2 Grid': '4×2 网格'
};

export const ZH_TEXTS = {
  'Mode': '模式',
  'Fill': '填充',
  'Send All': '发送给全部',
  'New Prompt': '新建提示词',
  'Select Layout': '选择布局',
  'Prompt Library': '提示词库',
  'All Categories': '全部分类',
  'Title': '标题',
  'Content': '内容',
  'Category': '分类',
  'Tags (comma separated)': '标签（用逗号分隔）',
  'Delete': '删除',
  'Save': '保存',
  'Reset': '重置',
  'Fill in Variables': '填写变量',
  'This prompt contains variables. Please fill in the values:': '此提示词包含变量，请填写对应的值：',
  'Apply': '应用',
  'Share comparison': '分享对比',
  'Current view': '当前视图',
  'Full answers': '完整回答',
  'Sharing this tab for snapshots': '正在共享此标签页以生成截图',
  'Check the image before you share it: it may show chat history in sidebars, account names or avatars.':
    '分享前请检查图片：可能包含侧边栏聊天记录、账号名或头像。',
  'Download PNG': '下载 PNG',
  'Copy to clipboard': '复制到剪贴板',
  'Stop': '停止',
  'Enjoying IkunChat? Leave a quick rating': '喜欢 IkunChat 吗？欢迎给它评个分',
  'Rate': '去评分',
  'Later': '以后再说',
  "Don't ask again": '不再询问',
  'Cancel': '取消',
  'Refresh': '刷新',
  'Switch Provider': '切换 AI',
  'Retry Failed': '重试失败',
  'Retry Failed Panels': '重试失败的面板',
  'You': '你',
  'Export': '导出',
  'Import': '导入',
  'Search': '搜索',
  'AI Mode': 'AI 模式',
  'Popup Mode': '弹窗模式',
  'Tab Mode': '标签页模式',
  'Muted': '已屏蔽',
  'Edit Prompt': '编辑提示词',
  'At least one panel is required': '至少需要保留一个面板',
  'Document size must be less than 10MB': '文档大小不能超过 10MB',
  'Image size must be less than 20MB': '图片大小不能超过 20MB',
  'Failed to add attachment': '添加附件失败',
  'Failed to delete prompt': '删除提示词失败',
  'Failed to load prompt': '加载提示词失败',
  'Failed to save prompt': '保存提示词失败',
  'No prompts available': '暂无提示词',
  'No matching prompts': '没有匹配的提示词',
  'Failed to load prompts': '加载提示词失败',
  'New chat created for all AIs': '已为所有 AI 新建对话',
  'Prompt deleted': '提示词已删除',
  'Prompt saved successfully': '提示词保存成功',
  'Prompt updated successfully': '提示词已更新',
  'Temporary chat disabled': '已关闭临时对话',
  'Temporary chat enabled where supported': '已在支持的面板开启临时对话',
  'Unable to switch window mode right now. Please try again.': '暂时无法切换窗口模式，请重试。',
  'Title and content are required': '标题和内容不能为空',
  'Are you sure you want to delete this prompt?': '确定要删除这个提示词吗？',
  'Layout updated': '布局已更新',
  'Open mode updated': '打开模式已更新',
  'Panel width updated': '每页显示已更新',
  'Panel width reset': '每页显示已重置',
  'All inputs cleared': '已清空所有输入',
  'Ready for side-by-side comparison': '已就绪，开始并排对比',
  'Send from the unified prompt bar below or type directly in this panel. Conversations stay in memory only for this session.':
    '从下方统一输入栏发送，或直接在此面板输入。对话仅保存在本次会话内存中。',
  'Message this model...': '给这个模型发送消息…',
  'Generating...': '生成中…',
  'Copied': '已复制',
  'Reasoning': '思考过程',
  'Attached image': '已附加图片',
  'API request failed.': 'API 请求失败。',
  'Failed to read image': '读取图片失败',
  '1x1 Single Panel (1 panel)': '1×1 单面板（1 个面板）',
  '1x2 Two Columns (2 panels)': '1×2 两列（2 个面板）',
  '1x3 Three Columns (3 panels)': '1×3 三列（3 个面板）',
  '1x4 Four Columns (4 panels)': '1×4 四列（4 个面板）',
  '1x5 Five Columns (5 panels)': '1×5 五列（5 个面板）',
  '1x6 Six Columns (6 panels)': '1×6 六列（6 个面板）',
  '1x7 Seven Columns (7 panels)': '1×7 七列（7 个面板）',
  '1x8 Eight Columns (8 panels)': '1×8 八列（8 个面板）',
  '1x9 Nine Columns (9 panels)': '1×9 九列（9 个面板）',
  '1x10 Ten Columns (10 panels)': '1×10 十列（10 个面板）',
  '1x11 Eleven Columns (11 panels)': '1×11 十一列（11 个面板）',
  '1x12 Twelve Columns (12 panels)': '1×12 十二列（12 个面板）',
  '1x20 Twenty Columns (20 panels)': '1×20 二十列（20 个面板）',
  '2x1 Stacked (2 panels)': '2×1 两行堆叠（2 个面板）',
  '2x2 Grid (4 panels)': '2×2 网格（4 个面板）',
  '2x3 Grid (6 panels)': '2×3 网格（6 个面板）',
  '2x4 Grid (8 panels)': '2×4 网格（8 个面板）',
  '2x5 Grid (10 panels)': '2×5 网格（10 个面板）',
  '2x6 Grid (12 panels)': '2×6 网格（12 个面板）',
  '3x1 Three Rows (3 panels)': '3×1 三行（3 个面板）',
  '3x2 Grid (6 panels)': '3×2 网格（6 个面板）',
  '3x3 Grid (9 panels)': '3×3 网格（9 个面板）',
  '4x2 Grid (8 panels)': '4×2 网格（8 个面板）'
};

export const ZH_PLACEHOLDERS = {
  'Enter your question to send to all AI providers...': '输入你的问题，一键发送给所有 AI 面板…',
  'Search prompts...': '搜索提示词…',
  'Enter prompt title...': '输入提示词标题…',
  'Enter prompt content... Use {variable} for variables': '输入提示词内容…使用 {变量} 表示变量',
  'e.g., Writing, Coding, Research': '例如：写作、编程、研究',
  'e.g., writing, creative, blog': '例如：writing、creative、blog',
  'Add a title (optional)': '添加标题（可选）'
};

const TITLE_DICT = {
  'IkunChat - AI Comparison': 'IkunChat',
  'IkunChat - Settings': 'IkunChat - 设置',
  'IkunChat API Panel': 'IkunChat API 面板'
};

const DYNAMIC_TRANSLATIONS = [
  [/^Maximum number of panels reached \((\d+)\)$/, '已达到最大面板数量（$1）'],
  [/^Loading (.+)\.\.\.$/, '正在加载 $1…'],
  [/^Failed to load (.+)$/, '加载 $1 失败'],
  [/^Failed to clear previous (.+) session cookies\. Refresh panel to retry\.$/, '清除之前的 $1 会话 Cookie 失败，请刷新面板后重试。'],
  [/^(\d+)x(\d+)$/, '$1×$2'],
  [/^Prompt with id (\d+) not found$/, '未找到 ID 为 $1 的提示词'],
  [/^Prompt (\d+) not found$/, '未找到提示词 $1'],
  [/^Failed to send: (.+)$/, '发送失败：$1'],
  [/^Failed to fill: (.+)$/, '填充失败：$1'],
  [/^Sent to (\d+)\/(\d+); (\d+) failed$/, '已发送 $1/$2 个面板；$3 个失败'],
  [/^Sent to (\d+)\/(\d+)$/, '已发送 $1/$2 个面板'],
  [/^Filled (\d+)\/(\d+)$/, '已填充 $1/$2 个面板'],
  [/^Filled (\d+)\/(\d+); (\d+) failed$/, '已填充 $1/$2 个面板；$3 个失败']
];

const ATTRS = ['title', 'aria-label', 'placeholder'];
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'IFRAME', 'TEXTAREA']);
const ATTR_DICT = Object.assign({}, ZH_TOOLTIP_TITLES, ZH_TEXTS, ZH_PLACEHOLDERS);
const TEXT_DICT = Object.assign({}, ZH_TEXTS, ZH_TOOLTIP_TITLES);

function isZhLocale(value) {
  if (value === null || value === undefined) {
    return String(navigator.language || '').toLowerCase().startsWith('zh');
  }
  return String(value).toLowerCase().startsWith('zh');
}

function lookup(dict, value) {
  if (typeof value !== 'string') return null;
  const key = value.trim();
  return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : null;
}

function translateDynamic(value) {
  if (typeof value !== 'string') return null;
  const key = value.trim();
  for (const [pattern, replacement] of DYNAMIC_TRANSLATIONS) {
    if (pattern.test(key)) return key.replace(pattern, replacement);
  }
  return null;
}

export function installZhLocalization() {
  if (typeof document === 'undefined') return;
  let enabled = String(navigator.language || '').toLowerCase().startsWith('zh');
  let started = false;
  const trackedTextNodes = new Map();
  const trackedAttrElements = new Map();
  let titleOriginal = document.title || '';
  let titleTranslated = null;

  const translateAttr = (value) => {
    if (!enabled || typeof value !== 'string') return null;
    return lookup(ATTR_DICT, value);
  };

  const translateText = (value) => {
    if (!enabled || typeof value !== 'string') return null;
    const exact = lookup(TEXT_DICT, value);
    if (exact !== null) return exact;
    return translateDynamic(value);
  };

  const processAttrElement = (el) => {
    if (!el || el.nodeType !== 1 || !enabled) return;
    for (const name of ATTRS) {
      if (!el.hasAttribute(name)) continue;
      const current = el.getAttribute(name);
      const next = translateAttr(current);
      if (next === null || next === current) continue;
      let attrMap = trackedAttrElements.get(el);
      if (!attrMap) {
        attrMap = new Map();
        trackedAttrElements.set(el, attrMap);
      }
      const existing = attrMap.get(name);
      if (existing && current === existing.translated) {
        existing.translated = next;
      } else {
        attrMap.set(name, { original: current, translated: next });
      }
      el.setAttribute(name, next);
    }
  };

  const processTextNode = (node) => {
    if (!node || node.nodeType !== 3 || !enabled) return;
    const parent = node.parentElement;
    if (parent && SKIP_TAGS.has(parent.tagName)) return;
    const raw = node.nodeValue || '';
    const next = translateText(raw);
    if (next === null || next === raw) return;
    const existing = trackedTextNodes.get(node);
    if (existing && raw === existing.translated) {
      existing.translated = next;
    } else {
      trackedTextNodes.set(node, { original: raw, translated: next });
    }
    node.nodeValue = next;
  };

  const processNode = (node) => {
    if (!node || !enabled) return;
    if (node.nodeType === 3) {
      processTextNode(node);
      return;
    }
    if (node.nodeType !== 1) return;
    processAttrElement(node);
    if (SKIP_TAGS.has(node.tagName)) return;
    if (node.tagName === 'OPTION' || node.tagName === 'SELECT') {
      for (const child of node.childNodes) processNode(child);
      return;
    }
    for (const child of node.childNodes) processNode(child);
  };

  const translateTitle = () => {
    if (!enabled) return;
    const current = document.title;
    if (titleTranslated !== null && current === titleTranslated) return;
    if (Object.prototype.hasOwnProperty.call(TITLE_DICT, current)) {
      titleOriginal = current;
      titleTranslated = TITLE_DICT[current];
      document.title = titleTranslated;
    }
  };

  const restoreAll = () => {
    for (const [node, record] of trackedTextNodes) {
      if (node.nodeValue === record.translated) node.nodeValue = record.original;
    }
    trackedTextNodes.clear();
    for (const [el, attrMap] of trackedAttrElements) {
      for (const [name, record] of attrMap) {
        if (el.getAttribute(name) === record.translated) el.setAttribute(name, record.original);
      }
    }
    trackedAttrElements.clear();
    if (titleTranslated !== null && document.title === titleTranslated) {
      document.title = titleOriginal;
    }
    titleTranslated = null;
  };

  const scan = () => {
    if (!enabled) return;
    if (!document.body) return;
    translateTitle();
    processNode(document.body);
    if (document.documentElement && document.documentElement !== document.body) {
      processAttrElement(document.documentElement);
    }
  };

  const startObserver = () => {
    if (started) return;
    started = true;
    const observer = new MutationObserver((mutations) => {
      if (!enabled) return;
      for (const m of mutations) {
        if (m.type === 'attributes') {
          processAttrElement(m.target);
        } else if (m.type === 'characterData') {
          processTextNode(m.target);
        } else if (m.type === 'childList') {
          for (const added of m.addedNodes) processNode(added);
        }
      }
    });
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS
    });
  };

  const boot = () => {
    scan();
    startObserver();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  // 原生 alert / confirm 弹窗正文翻译（弹窗按钮由系统提供，已是中文）
  try {
    const nativeAlert = window.alert;
    const nativeConfirm = window.confirm;
    if (typeof nativeAlert === 'function') {
      window.alert = function (message, ...rest) {
        const translated = translateText(String(message));
        return nativeAlert.call(window, translated !== null ? translated : message, ...rest);
      };
    }
    if (typeof nativeConfirm === 'function') {
      window.confirm = function (message, ...rest) {
        const translated = translateText(String(message));
        return nativeConfirm.call(window, translated !== null ? translated : message, ...rest);
      };
    }
  } catch {
    // ignore
  }

  const applyLanguageState = (nowEnabled) => {
    if (nowEnabled === enabled) {
      if (enabled) scan();
      return;
    }
    enabled = nowEnabled;
    if (enabled) scan();
    else restoreAll();
  };

  // 读取并监听界面语言设置：切到中文时启用翻译，切到其他语言时恢复英文原文
  try {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.get({ language: null }).then((res) => {
        applyLanguageState(isZhLocale(res ? res.language : null));
      }).catch(() => {});
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'sync' || !changes.language) return;
        applyLanguageState(isZhLocale(changes.language.newValue));
      });
    }
  } catch {
    // ignore
  }
}