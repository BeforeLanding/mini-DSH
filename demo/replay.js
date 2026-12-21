// Curated milestones. Keep the fixture and historical records separate.
// Each step has a timeline label, finding, explanation, excerpt, and evidence rows.
const cases = [
  {
    id: 'timeout', name: '中断与恢复', icon: 'restore',
    title: '一次超时配置修复，两个测试结果',
    summary: 'HTTP 和队列客户端共用超时配置。空值应回退到 30 秒，显式设置的 0 必须保留。',
    path: 'src/app/portfolio-demo.ts',
    steps: [
      ['局部修复', 'HTTP 测试通过了，队列仍然失败',
        'Agent 只在 HTTP 入口处理了空字符串。联合测试又调用了队列入口，暴露出共享函数仍会把空字符串转成 0。',
        'src/http.mjs', [
          '  import { timeoutSeconds } from \'./timeout.mjs\'',
          '- export const requestTimeout = timeoutSeconds',
          '+ export const requestTimeout = value =>',
          "+   timeoutSeconds(value === '' ? undefined : value)"],
        [['HTTP 回归测试', '通过', 'ok'], ['双客户端契约测试', '失败', 'bad'], ['独立验收', '失败', 'bad']]],
      ['预算耗尽', '第 5 次请求用完了本轮额度',
        '模型已提出读取共享文件的计划，但工具还没启动。日志把这次读取记为跳过，保留了之前的修改和失败记录。',
        'run-1 / budget', ['  modelRequests      5 / 5', '  read-shared        skipped', '  run/finish         max_steps'],
        [['模型请求', '5 / 5'], ['读取共享文件', '已跳过', 'warn'], ['任务进度', '暂停', 'warn']]],
      ['恢复会话', '从跳过的读取继续',
        '重新打开日志后，第二轮沿用同一个任务。首次实际读取发生在这一轮。结果未知的工具仍需人工核查，恢复不会回滚磁盘。',
        'run-2 / session', ['  previousRunId      run-1', '  taskId             task-1', '  read-shared        src/timeout.mjs'],
        [['任务标识', '保持不变'], ['已执行的工具重复运行', '0 次', 'ok'], ['读取共享文件', '已执行', 'ok']]],
      ['共享修复', '让两个客户端使用同一条规则',
        '撤去 HTTP 入口的临时处理，将空白判断放进共享函数。文件版本已改变，旧测试结果不能证明当前补丁有效。',
        'src/timeout.mjs', ['  export function timeoutSeconds(value) {', '-   return value === undefined ? 30 : Number(value)',
          "+   return (value === undefined || (typeof value === 'string'", "+     && value.trim() === '')) ? 30 : Number(value)", '  }'],
        [['最终变更文件', '1 个'], ['此前的 HTTP 检查', '已过期', 'warn'], ['当前版本', '需要复验', 'warn']]],
      ['独立验收', '两个入口都保留了显式的 0',
        '重新运行两组公开检查后，工作区外的验收器分别对两个客户端检查 7 种输入。这些断言只覆盖本例定义的行为。',
        'independent-timeout-check.mjs', ['  input           HTTP     queue', "  undefined        30        30", "  '' / 空白        30        30", "  0  / '0'          0         0", "  12 / '12'        12        12"],
        [['HTTP 回归测试', '通过', 'ok'], ['双客户端契约测试', '通过', 'ok'], ['独立验收', '14 项通过', 'ok']]],
    ],
  },
  {
    id: 'astropy', name: 'Astropy', icon: 'box', title: '预算耗尽后，补丁去了哪里？',
    summary: '同一道题，两个运行器在停止时留下了不同的交付物。沿着补丁的去向，看它如何影响评分。',
    path: 'docs/samples/trace-astropy-13236.json',
    steps: [
      ['写入代码', '运行约 94 秒后，记录到第一次编辑', 'Full 组已改动工作区。此刻只能确认文件被修改，无法由此推断最终成绩。',
        'full / file/change', ['  elapsedMs          94285', '  providerTokens     268548'], [['首次原生编辑', '已记录', 'ok']]],
      ['预算停止', '第 34 次请求后，Full 组停止运行', '停止原因描述执行过程。要知道最终能交付什么，还要检查运行器从哪里提取补丁。',
        'full / run/finish', ['  requests           34', '  inputTokens        388655', '  outputTokens       15653'], [['停止原因', 'Token 预算', 'warn']]],
      ['回收补丁', '工作区导出的补丁通过了评分', 'Full 和 Minimal 都在停止后导出工作区。两个补丁均进入官方评分流程。',
        'evidence/patch', ['  artifact           workspace-export', '  officialResolved   true'], [['Full', '通过', 'ok'], ['Minimal', '通过', 'ok']]],
      ['对照基线', '基线留下了修改，却交了空补丁', '基线在原生提交前被终止。事后发现留存 diff 与通过的补丁逐字节相同，但缺少触线快照与独立重评分，不能改写原始成绩。',
        'baseline / evidence/patch', ['  watchdogSignal        SIGTERM', '  officialEmptyPatch    true', '  matchesPassingPatch   true', '  rescoredOutcome       null'], [['基线原始评分', '未通过', 'bad'], ['留存修改重评分', '未知', 'warn']]],
    ],
  },
  {
    id: 'matplotlib', name: 'Matplotlib', icon: 'check', title: '271 项测试通过，为什么仍然交付失败？',
    summary: '一次布局修复改动了 HPacker 的调用点。沿着测试和官方评分，检查这次改动覆盖了哪些行为。',
    path: 'docs/samples/trace-matplotlib-24570.json',
    steps: [
      ['修改调用点', '只调整了一个调用方', 'Full 组的最终修改落在 HPacker 的调用点，另一个调用方仍依赖原来的共享函数。',
        'full / file/change', ['  sourceSeq                 417', '  postHocFinalContentMatch  true'], [['变更位置', 'HPacker'], ['共享函数', '未修改', 'warn']]],
      ['已有测试', '同一套检查连续两次通过', '两次 offsetbox 测试给出了相同结果。重复运行原来的测试，并没有覆盖另一个调用方。',
        'full / verification/result', ['  sourceSeq          442', '  reportedPassed     271', '  reportedSkipped    1'], [['第一次检查', '271 通过，1 跳过', 'ok'], ['第二次检查', '271 通过，1 跳过', 'ok']]],
      ['运行完成', '模型宣告完成，补丁等待评分', '模型完成任务后，运行器导出当前工作区。运行状态和需求验收分别记录。',
        'full / run/finish', ['  status             completed', '  inputTokens        328912', '  outputTokens       19751'], [['模型请求', '32 次'], ['工具调用', '37 次']]],
      ['官方评分', '共享行为仍有缺口', 'Full 组没有通过官方评分。Minimal 与外部基线都改在共享函数，两份补丁均通过。这个案例说明了补充跨调用方测试的价值。',
        'full / evidence/score', ['  artifact           workspace-export', '  officialResolved   false'], [['Full', '未通过', 'bad'], ['Minimal', '通过', 'ok'], ['外部基线', '通过', 'ok']]],
    ],
  },
  {
    id: 'sklearn', name: 'scikit-learn', icon: 'pulse', title: '代码定稿后，为什么还用了 343,013 Token？',
    summary: '回看一次长任务，区分事后可见的最终文件内容与运行时能用来决定停止的证据。',
    path: 'docs/samples/trace-scikit-learn-10297.json',
    steps: [
      ['内容匹配', '第二次编辑已写出最终文件内容', '事后比对发现，此刻的源文件与最终补丁中唯一的源文件一致。运行中的 Agent 当时并不知道这一点。',
        'full / file/change', ['  sourceSeq                 90', '  providerTokens            55885', '  postHocFinalContentMatch  true'], [['累计用量', '55,885 Token'], ['最终内容匹配', '事后确认']]],
      ['检查输出', '两次摘要都显示通过，退出码却未知', 'Shell 管道截取了输出，无法据此确认底层测试进程的退出状态。另一次复现也遇到了标签问题。',
        'full / verification/result', ['  firstSourceSeq      132', '  secondSourceSeq     143', '  directExitProven    false'], [['底层退出状态', '未知', 'warn']]],
      ['继续探索', '复核提示后仍在调查', '后续还有 Git 调查、搜索与摘要，但没有新的结构化检查报告。仅凭反复搜索无法断定需求已经满足。',
        'full / context/review', ['  sourceSeq             168', '  requestsAfter         21', '  providerTokensAfter   288379'], [['复核提示后请求', '21 次']]],
      ['预算停止', '内容匹配后又发出了 26 次请求', '从第二次编辑到预算停止，后续请求包含 24 次主模型调用和 2 次摘要。它们记录的是实际消耗，提前停止能节约多少仍需验证。',
        'full / run/finish', ['  mainRequestsAfter     24', '  summaryRequestsAfter  2', '  providerTokensAfter   343013'], [['后续消耗', '343,013 Token'], ['整次运行', '398,898 Token']]],
      ['官方评分', '最终补丁通过，提前停止的结果未知', '最终补丁有官方成绩。若要评估早停规则，需要在建议停止时另存补丁，再用同一评分器分别验收。',
        'full / evidence/score', ['  artifact            workspace-export', '  officialResolved    true'], [['最终补丁', '通过', 'ok'], ['提前停止的补丁', '未独立评分', 'warn']]],
    ],
  },
]

const paths = {
  restore: 'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l3 2',
  box: 'm12 3 9 5v9l-9 5-9-5V8zM3 8l9 5 9-5m-9 5v9M7 5.8l9 5',
  check: 'M20 12a8 8 0 1 1-5-7m-7 6 4 4 9-11',
  pulse: 'M2 12h5l3-9 4 18 3-9h5',
  play: 'M6 4v16l13-8z', pause: 'M8 5v14m8-14v14',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  next: 'M4 12h16m-6-6 6 6-6 6',
  ok: 'm5 12 5 5 9-10', bad: 'm6 6 12 12M6 18 18 6', warn: 'M12 5v9m0 4v1',
}
function icon(name) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + paths[name] + '"/></svg>'
}
const el = id => document.getElementById(id)
let current
let index
let timer

// Only fixed editorial content is rendered. The URL selects a known case and step.
function render() {
  const data = cases[current]
  const [label, title, text, file, lines, rows] = data.steps[index]
  const historical = current !== 0
  const end = index === data.steps.length - 1
  document.title = label + ' · ' + data.name + ' · mini-DSH'
  el('title').textContent = data.title
  el('summary').textContent = data.summary
  el('source').textContent = historical ? 'SWE-bench Verified  /  ' + data.name + ' #' + data.path.match(/\d+/)[0] : '脚本演示  /  真实 Git 与测试'
  el('progress').textContent = (index + 1) + ' / ' + data.steps.length
  el('note').textContent = historical ? '真实模型历史记录节选，按事件整理。评分沿用当时送评的补丁。' : '模型响应由脚本预设。代码与日志节选经排版，回放不会执行命令。'
  el('evidence').href = 'https://github.com/BeforeLanding/mini-DSH/blob/main/' + data.path
  for (const [i, link] of Array.from(el('cases').children).entries()) {
    link.setAttribute('aria-current', i === current ? 'page' : 'false')
  }
  el('steps').innerHTML = data.steps.map(([name], i) =>
    '<li><a href="#' + data.id + '/' + (i + 1) + '" aria-current="' + (i === index ? 'step' : 'false') +
    '"><span>' + (i + 1) + '</span>' + name + '</a></li>').join('')
  el('scene').innerHTML = '<h2>' + title + '</h2><p>' + text + '</p><div class="code"><div>' + icon('code') + file +
    '</div><pre tabindex="0" aria-label="案例节选">' + lines.map(line =>
      '<span class="' + (line.startsWith('+') ? 'add' : line.startsWith('-') ? 'remove' : '') + '"><code>' +
      line + '</code></span>').join('\n') + '</pre></div><dl>' +
    rows.map(([key, value, state]) => '<div><dt>' + key + '</dt><dd class="' + (state || '') + '">' +
      (state ? icon(state) : '') + value + '</dd></div>').join('') + '</dl>'
  el('prev').disabled = index === 0
  el('next').innerHTML = end ? icon('restore') + '从头回放' : '下一步' + icon('next')
  if (end) pause()
}
function loadLocation() {
  pause()
  const [id, step] = location.hash.slice(1).split('/')
  current = Math.max(0, cases.findIndex(item => item.id === id))
  index = cases[current].id === id && Number.isInteger(Number(step)) && step > 0 && step <= cases[current].steps.length ? Number(step) - 1 : 0
  render()
}
function move(offset) {
  const count = cases[current].steps.length
  index = Math.max(0, index + offset) % count
  history.replaceState(null, '', '#' + cases[current].id + '/' + (index + 1))
  render()
}
function pause() {
  clearInterval(timer)
  timer = null
  el('play').innerHTML = icon('play') + '自动播放'
}
el('cases').innerHTML = cases.map(item =>
  '<a href="#' + item.id + '/1">' + icon(item.icon) + item.name + '</a>').join('')
el('play').onclick = () => {
  if (timer) return pause()
  if (index === cases[current].steps.length - 1) move(1)
  el('play').innerHTML = icon('pause') + '暂停播放'
  timer = setInterval(() => move(1), 8000)
}
el('next').onclick = () => { pause(); move(1) }
el('prev').onclick = () => { pause(); move(-1) }
document.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target.closest('pre')) return
  if (e.key === 'ArrowLeft' && index > 0) el('prev').click()
  if (e.key === 'ArrowRight' && index < cases[current].steps.length - 1) el('next').click()
})
document.addEventListener('visibilitychange', () => { if (document.hidden) pause() })
window.addEventListener('hashchange', loadLocation)
loadLocation()
