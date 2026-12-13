(() => {
  "use strict";

  const byId = (id) => document.getElementById(id);
  const number = new Intl.NumberFormat();
  const pageSize = 80;
  const familyLabels = {
    run: "Run",
    model: "Model",
    tool: "Tool",
    context: "Context",
    budget: "Budget",
    verification: "Checks",
    workspace: "Changes",
    recovery: "Recovery",
    agents: "Agents",
    other: "Other",
  };
  const issues = /(?:^|[\s:/_-])(?:aborted|cancel(?:led|ed)?|declined|denied|error|failed|failure|incomplete|interrupted|rejected|stale|timed.?out|timeout|unknown|unrecorded|exhausted|skipped)(?:$|[\s:/_-])/i;
  const names = {
    "run/start": "Run started", "run/finish": "Run stopped", "run/error": "Run error",
    "model/start": "Request prepared", "model/dispatch": "Dispatch boundary",
    "model/end": "Response ended", "model/usage": "Usage recorded", "model/retry": "Request retry",
    "model/rejected": "Request rejected", "tool/start": "Tool started", "tool/result": "Tool result",
    "file/baseline": "File baseline", "file/observed": "File observed", "file/change": "Change planned",
    "file/change-result": "Change result", "verification/start": "Check started", "verification/result": "Check result",
    "context/projection": "Context projected", "context/summary-start": "Compaction started",
    "context/summary": "Summary recorded", "context/summary-end": "Compaction ended",
    "session/start": "Session started", "session/config": "Session configured",
  };
  const controls = { search: byId("search"), family: byId("family"), run: byId("run"), problems: byId("problems") };
  const svgNamespace = "http://www.w3.org/2000/svg";

  let trace = null;
  let bySequence = new Map();
  let indexed = [];
  let visible = [];
  let related = new Map();
  let selected = null;
  let page = 0;

  function el(name, contents, className) {
    const node = document.createElement(name);
    if (contents !== undefined) node.textContent = contents;
    if (className) node.className = className;
    return node;
  }

  function family(type) {
    if (/^(?:verify|verification|validation|evidence)(?:[/:_.-]|$)/.test(type)) return "verification";
    if (/^(?:agent|agents|worker|group|task|orchestration|planner|delegate|delegation)(?:[/:_.-]|$)/.test(type)) return "agents";
    const prefix = type.split(/[/:_.-]/)[0];
    if (prefix === "file") return "workspace";
    return Object.hasOwn(familyLabels, prefix) ? prefix : "other";
  }

  function fieldLabel(key) {
    return key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/^./, (character) => character.toUpperCase());
  }

  function humanType(type) {
    return Object.hasOwn(names, type) ? names[type]
      : fieldLabel(type.split(/[/:]/).filter(Boolean).at(-1)?.replace(/[_-]/g, " ") || type);
  }

  function evidenceStale(event) {
    return typeof event.fields?.evidence === "string" && event.fields.evidence.startsWith("stale");
  }

  function isIssue(event) {
    return issues.test([event.type, event.status, event.fields?.evidence].join(" "));
  }

  function present(value) {
    if (value === null || value === undefined || value === "") return "Unknown";
    return typeof value === "number" ? number.format(value) : String(value);
  }

  function validPrimitive(value) {
    return value === null || typeof value === "string" || typeof value === "boolean"
      || (typeof value === "number" && Number.isFinite(value));
  }

  function record(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function readProjection(raw) {
    if (!record(raw) || raw.version !== 1 || !Array.isArray(raw.events)) {
      throw new Error("Expected a version 1 Trace Viewer JSON projection. Export raw JSONL with the trace viewer CLI first.");
    }
    if (raw.events.length > 100_000) throw new Error("The projection exceeds the 100,000-event browser limit.");
    const seen = new Set();
    for (const event of raw.events) {
      if (!record(event) || !Number.isSafeInteger(event.seq) || event.seq < 0
          || seen.has(event.seq) || typeof event.type !== "string" || event.type.length === 0) {
        throw new Error("Each event must have a unique non-negative integer sequence and a type.");
      }
      for (const key of ["at", "runId", "taskId", "label", "detail", "tool", "status"]) {
        if (event[key] != null && typeof event[key] !== "string") throw new Error("An event has invalid metadata.");
      }
      if (event.link != null && (!Number.isSafeInteger(event.link) || event.link < 0)) {
        throw new Error("A related event has an invalid sequence.");
      }
      if (event.fields != null && (!record(event.fields) || Object.keys(event.fields).length > 60
          || !Object.values(event.fields).every(validPrimitive))) {
        throw new Error("An event has invalid inspection fields.");
      }
      seen.add(event.seq);
    }
    for (const key of ["title", "source", "sessionId"]) {
      if (raw[key] != null && typeof raw[key] !== "string") throw new Error("The projection has invalid metadata.");
    }
    if (raw.metrics != null && (!record(raw.metrics) || !Object.values(raw.metrics).every(validPrimitive))) {
      throw new Error("The projection has invalid metrics.");
    }
    if (raw.integrity != null && (!record(raw.integrity) || typeof raw.integrity.complete !== "boolean"
        || (raw.integrity.warning != null && typeof raw.integrity.warning !== "string"))) {
      throw new Error("The projection has invalid trace integrity metadata.");
    }
    return raw;
  }

  function stat(list, label, value, category, suffix) {
    const group = el("div", undefined, "metric" + (category ? " " + category : ""));
    group.append(el("dt", label), el("dd", present(value), value == null ? "missing" : undefined));
    if (suffix) group.append(el("small", suffix));
    list.append(group);
  }

  function overview() {
    const metrics = trace?.metrics ?? {};
    byId("trace-title").textContent = trace?.title || "Trace Viewer";
    const meta = byId("trace-meta");
    meta.replaceChildren();
    if (metrics.status) meta.append(el("span", metrics.status, "badge" + (issues.test(metrics.status) ? " issue" : "")));
    if (metrics.model) meta.append(el("span", metrics.model));
    if (metrics.stopReason && metrics.stopReason !== metrics.status) meta.append(el("span", "Stop · " + metrics.stopReason));
    const lastRun = indexed.findLast(({ event }) => Boolean(event.runId))?.event.runId;
    const taskIds = new Set(indexed.map(({ event }) => event.taskId).filter(Boolean));
    if (lastRun) meta.append(el("span", "Run · " + lastRun, "trace-id"));
    if (taskIds.size === 1) meta.append(el("span", "Task · " + [...taskIds][0], "trace-id"));
    if (taskIds.size > 1) meta.append(el("span", present(taskIds.size) + " tasks", "trace-id"));
    if (trace?.source) meta.append(el("span", trace.source));
    if (!trace) meta.append(el("span", "Open a Trace Viewer JSON projection to inspect a local run."));
    byId("session").textContent = trace?.sessionId || "—";
    const integrity = byId("integrity");
    integrity.replaceChildren();
    if (trace) {
      const complete = trace.integrity?.complete;
      integrity.append(el("span", undefined, complete ? undefined : "issue"),
        document.createTextNode(complete ? "Trace complete" : trace.integrity?.warning || "Trace completeness unknown"));
      if (complete && trace.integrity.warning) integrity.append(el("p", trace.integrity.warning));
    }
    const summary = byId("metrics");
    summary.replaceChildren();
    summary.hidden = !trace;
    stat(summary, "Model requests", metrics.requests);
    stat(summary, "Tool calls", metrics.tools);
    stat(summary, "Reported tokens", metrics.providerTokens, "known");
    stat(summary, "Estimated tokens", metrics.estimatedTokens, "estimate");
    const duration = typeof metrics.elapsedMs === "number" ? metrics.elapsedMs / 1000 : null;
    stat(summary, "Duration (s)", duration);
    if (trace) {
      const recordedChecks = indexed.filter(({ event }) => event.type === "verification/result");
      const changes = indexed.filter(({ event }) => event.type === "file/change-result" && event.status === "applied");
      const problemCount = indexed.filter(({ problem }) => problem).length;
      const evidence = [
        metrics.cacheReadTokens == null ? null : "Cache reads " + present(metrics.cacheReadTokens),
        metrics.compactions == null ? null : present(metrics.compactions) + " compactions",
        metrics.retries == null ? null : present(metrics.retries) + " retries",
        changes.length ? present(changes.length) + " applied changes" : null,
        recordedChecks.length ? present(recordedChecks.length) + " checks" : null,
        problemCount ? present(problemCount) + " issue events" : null,
      ].filter(Boolean);
      if (evidence.length) meta.append(el("span", evidence.join(" · "), "trace-derived"));
    }
  }

  function fillSelect(select, entries, label) {
    select.replaceChildren(new Option(label, ""));
    for (const [key, text] of entries) select.append(new Option(text, key));
  }

  function load(raw) {
    trace = raw;
    const events = [...(trace?.events ?? [])].sort((left, right) => left.seq - right.seq);
    bySequence = new Map(events.map((event) => [event.seq, event]));
    related = new Map();
    for (const event of events) {
      if (event.link != null && bySequence.has(event.link)) {
        const links = related.get(event.link) ?? [];
        links.push(event.seq);
        related.set(event.link, links);
      }
    }
    indexed = events.map((event) => ({
      event,
      family: family(event.type),
      problem: isIssue(event),
      haystack: [event.seq, event.type, event.label, event.detail, event.tool, event.status,
        event.runId, event.taskId, ...Object.entries(event.fields ?? {}).flat()].join(" ").toLowerCase(),
    }));
    const families = new Set(indexed.map((row) => row.family));
    fillSelect(controls.family, Object.entries(familyLabels).filter(([key]) => families.has(key)), "All events");
    const types = el("optgroup");
    types.label = "Exact event types";
    for (const type of [...new Set(events.map((event) => event.type))].sort()) {
      types.append(new Option(type, "type:" + type));
    }
    if (types.childElementCount) controls.family.append(types);
    const ids = new Set(events.map((event) => event.runId).filter(Boolean));
    fillSelect(controls.run, [...ids].map((id) => [id, id]), "All runs");
    controls.search.value = "";
    controls.problems.setAttribute("aria-pressed", "false");
    byId("sequence").value = "";
    byId("jump-status").textContent = "";
    byId("jump-status").className = "visually-hidden";
    document.querySelector('[data-view="agents"]').hidden = !families.has("agents");
    selected = events.find((event) => /^model[/:]usage$/.test(event.type)) ?? events[0] ?? null;
    page = 0;
    overview();
    switchView("timeline");
    applyFilters();
    renderInspector();
  }

  function applyFilters(reset = true) {
    const query = controls.search.value.trim().toLowerCase();
    const category = controls.family.value;
    const run = controls.run.value;
    const onlyIssues = controls.problems.getAttribute("aria-pressed") === "true";
    visible = indexed.filter((row) => (!query || row.haystack.includes(query))
      && (!category || category === row.family || category === "type:" + row.event.type) && (!run || run === row.event.runId)
      && (!onlyIssues || row.problem));
    if (reset) page = 0;
    renderTimeline();
  }

  function eventTime(timestamp) {
    if (!timestamp) return "—";
    const date = new Date(timestamp);
    if (!Number.isFinite(+date)) return timestamp;
    return date.toISOString().slice(11, 23);
  }

  function renderTimeline() {
    byId("match-count").textContent = number.format(visible.length) + " / " + number.format(indexed.length) + " events";
    const list = byId("events");
    list.replaceChildren();
    const pages = Math.max(1, Math.ceil(visible.length / pageSize));
    page = Math.min(page, pages - 1);
    const rows = visible.slice(page * pageSize, (page + 1) * pageSize);
    if (!rows.length) {
      list.append(el("li", indexed.length ? "No events match these filters."
        : trace ? "This projection contains no events." : "No trace is open.", "notice"));
    }
    const fragment = document.createDocumentFragment();
    for (const row of rows) {
      const { event } = row;
      const boundary = row.family === "run" ? " boundary" : "";
      const color = row.problem ? "problem" : "family-" + row.family;
      const item = el("li");
      const button = el("button", undefined, "event-row" + boundary);
      button.type = "button";
      button.id = "event-" + event.seq;
      button.setAttribute("aria-pressed", String(event.seq === selected?.seq));
      const title = el("span", undefined, "event-title");
      const marker = el("span", undefined, "event-marker " + color);
      marker.setAttribute("aria-hidden", "true");
      title.append(marker, el("span", familyLabels[row.family], "event-family " + color),
        el("span", event.label || humanType(event.type), "event-name"));
      if (event.tool) title.append(el("span", event.tool, "event-tool"));
      if (row.problem) title.append(el("span", evidenceStale(event) ? "stale" : event.status || "issue", "event-status problem"));
      const time = el("span", eventTime(event.at), "event-time");
      if (event.at) time.title = event.at;
      button.append(el("span", String(event.seq).padStart(3, "0"), "seq"), title, time);
      button.addEventListener("click", () => select(event));
      item.append(button);
      fragment.append(item);
    }
    list.append(fragment);
    byId("pagination").hidden = pages === 1;
    byId("page-label").textContent = (page + 1) + " / " + pages;
    byId("previous").disabled = page === 0;
    byId("next").disabled = page === pages - 1;
  }

  function select(event) {
    if (selected) byId("event-" + selected.seq)?.setAttribute("aria-pressed", "false");
    selected = event;
    byId("event-" + event.seq)?.setAttribute("aria-pressed", "true");
    renderInspector();
  }

  function fields(entries) {
    const list = el("dl", undefined, "fields");
    for (const [key, value] of entries) {
      const entry = el("div");
      entry.append(el("dt", fieldLabel(key)), el("dd", present(value)));
      list.append(entry);
    }
    return list;
  }

  function renderInspector() {
    const panel = byId("inspector-content");
    panel.replaceChildren();
    byId("inspector-seq").textContent = selected ? "#" + selected.seq : "";
    if (!selected) {
      panel.append(el("p", "Select a timeline event to inspect the evidence.", "notice"));
      return;
    }
    const event = selected;
    panel.append(el("p", event.type, "kind"), el("h3", event.label || humanType(event.type)));
    if (event.status) panel.append(el("span", event.status, "badge" + (isIssue(event) ? " issue" : "")));
    if (event.detail) panel.append(el("p", event.detail, "detail"));
    const metadata = [["Run", event.runId], ["Task", event.taskId], ["Time", event.at], ["Tool", event.tool]]
      .filter(([, value]) => value != null);
    if (metadata.length) panel.append(fields(metadata));
    const eventFields = Object.entries(event.fields ?? {});
    if (eventFields.length) {
      const details = el("details");
      details.open = true;
      details.append(el("summary", "Recorded fields"), fields(eventFields));
      panel.append(details);
    }
    const links = [...new Set([event.link, ...(related.get(event.seq) ?? [])].filter((seq) => seq != null))];
    for (const seq of links) {
      if (bySequence.has(seq)) panel.append(eventLink(seq, "Related event #" + seq));
      else panel.append(el("p", "Related event #" + seq + " is unavailable in this projection.", "notice"));
    }
    if (!metadata.length && !eventFields.length && !event.detail && !links.length) {
      panel.append(el("p", "No additional fields were recorded.", "notice"));
    }
  }

  function eventLink(seq, label) {
    const button = el("button", label, "button event-link");
    button.type = "button";
    button.addEventListener("click", () => jump(seq));
    return button;
  }

  function jump(seq) {
    const event = bySequence.get(seq);
    const message = byId("jump-status");
    if (!event) {
      message.textContent = "Event #" + seq + " is not in this projection.";
      message.className = "notice";
      return;
    }
    message.textContent = "";
    message.className = "visually-hidden";
    if (!visible.some((item) => item.event.seq === seq)) {
      controls.search.value = "";
      controls.family.value = "";
      controls.run.value = "";
      controls.problems.setAttribute("aria-pressed", "false");
      applyFilters();
    }
    page = Math.floor(visible.findIndex((item) => item.event.seq === seq) / pageSize);
    switchView("timeline");
    select(event);
    renderTimeline();
    byId("event-" + seq)?.focus();
    byId("event-" + seq)?.scrollIntoView({ block: "nearest" });
  }

  function renderEvidence(target, rows, emptyText) {
    const panel = byId(target);
    panel.replaceChildren();
    if (!rows.length) {
      panel.append(el("p", emptyText, "notice"));
      return;
    }
    for (const { event, problem } of rows.slice(0, 200)) {
      const details = el("details", undefined, "evidence");
      const summary = el("summary");
      summary.append(el("span", "#" + event.seq, "seq"), el("strong", event.label || humanType(event.type)));
      if (event.status) summary.append(el("span", event.status, "badge" + (problem ? " issue" : "")));
      if (evidenceStale(event)) summary.append(el("span", "Stale evidence", "badge issue"));
      details.append(summary);
      if (event.detail) details.append(el("p", event.detail));
      const entries = Object.entries(event.fields ?? {});
      if (entries.length) details.append(fields(entries));
      details.append(eventLink(event.seq, "Show in timeline"));
      panel.append(details);
    }
    if (rows.length > 200) panel.append(el("p", "First 200 matching events. Use the timeline to inspect the rest.", "notice"));
  }

  function renderBudget() {
    const metrics = trace?.metrics ?? {};
    const summary = byId("budget-metrics");
    summary.replaceChildren();
    stat(summary, "Reported input", metrics.inputTokens, "known");
    stat(summary, "Reported output", metrics.outputTokens, "known");
    stat(summary, "Cache reads", metrics.cacheReadTokens, "known");
    stat(summary, "Unknown usage", metrics.unknownUsage, "unknown", "requests");
    stat(summary, "Compactions", metrics.compactions);
    stat(summary, "Retries", metrics.retries);
    stat(summary, "Reported total", metrics.providerTokens, "known");
    stat(summary, "Estimates", metrics.estimatedTokens, "estimate");
    const series = byId("budget-series");
    series.replaceChildren();
    const runs = indexed.filter(({ event }) => event.type === "run/start");
    const limits = runs.at(-1)?.event.fields ?? {};
    const policy = Object.entries(limits).filter(([key]) =>
      /^(?:max|contextWindowTokens|inputTargetTokens|requestTimeoutMs)/.test(key));
    if (policy.length) {
      const section = el("section", undefined, "series");
      section.append(el("h3", "Last recorded run policy"));
      const progress = [
        ["Reported tokens", metrics.providerTokens, limits.maxTotalTokens],
        ["Observed requests", metrics.requests, limits.maxModelRequests],
      ];
      if (runs.length === 1) {
        for (const [label, used, limit] of progress) {
          if (typeof limit !== "number") continue;
          section.append(el("p", label + " · " + present(used) + " / " + present(limit) + " run limit"));
        }
      }
      section.append(fields(policy));
      series.append(section);
    }
    appendSeries(series, "Cumulative reported token use", "Running total of available provider usage, in event order.",
      usageSeries("provider"), false);
    appendSeries(series, "Cumulative estimated token use", "Running total of recorded usage estimates, in event order.",
      usageSeries("estimated"), true);
    appendSeries(series, "Input projections", "Estimated input and reserved output for each request.",
      sourceSeries("context/projection", "estimatedInputTokens", ["estimatedInputTokens", "reservedOutputTokens"]), true);
    appendSeries(series, "Context compaction", "Projected, shadowed, and summary tokens where recorded.",
      sourceSeries("context/summary", "projectedTokens", ["projectedTokens", "shadowedTokens", "summaryTokens"]), true);
  }

  function usageSeries(source) {
    let cumulative = 0;
    return indexed.map(({ event }) => event)
      .filter((event) => event.type === "model/usage" && event.fields?.source === source).flatMap((event) => {
      const fields = event.fields;
      const total = finiteUsage(fields.totalTokens)
        ?? (finiteUsage(fields.inputTokens) !== null && finiteUsage(fields.outputTokens) !== null
          ? fields.inputTokens + fields.outputTokens : null);
      if (total == null) return [];
      cumulative += total;
      return [{ event, value: cumulative, detail: "Input " + present(fields.inputTokens)
        + " · Output " + present(fields.outputTokens) + " · Cached " + present(fields.cacheReadTokens)
        + " · Cumulative " + present(cumulative) + (fields.retry ? " · Retry" : "") }];
    });
  }

  function finiteUsage(value) {
    return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;
  }

  function sourceSeries(type, key, keys) {
    return indexed.map(({ event }) => event).filter((event) => event.type === type && finiteUsage(event.fields?.[key]) !== null)
      .map((event) => ({
        event,
        value: event.fields[key],
        detail: keys.map((field) => fieldLabel(field) + " " + present(event.fields[field])).join(" · "),
      }));
  }

  function appendSeries(parent, heading, caption, readings, estimated) {
    const section = el("section", undefined, "series" + (estimated ? " estimate" : ""));
    section.append(el("h3", heading), el("p", caption));
    if (!readings.length) {
      section.append(el("p", "No measurements recorded.", "notice"));
      parent.append(section);
      return;
    }
    const shown = readings.slice(-80);
    const peak = Math.max(1, ...shown.map(({ value }) => value));
    const plot = document.createElementNS(svgNamespace, "svg");
    plot.setAttribute("class", "series-bars");
    plot.setAttribute("viewBox", "0 0 " + shown.length * 12 + " 46");
    plot.setAttribute("preserveAspectRatio", "none");
    plot.setAttribute("aria-hidden", "true");
    shown.forEach(({ value }, index) => {
      const height = Math.max(1, Math.round((value / peak) * 44));
      const bar = document.createElementNS(svgNamespace, "rect");
      bar.setAttribute("x", String(index * 12));
      bar.setAttribute("y", String(46 - height));
      bar.setAttribute("width", "9");
      bar.setAttribute("height", String(height));
      plot.append(bar);
    });
    section.append(plot);
    const details = el("details", undefined, "series-details");
    details.append(el("summary", "Recorded chart values · " + shown.length));
    details.append(fields(shown.map(({ event, detail }) => ["#" + event.seq, detail])));
    if (shown.length < readings.length) section.append(el("p", "Last 80 measurements shown. See the timeline for earlier values."));
    section.append(details);
    parent.append(section);
  }

  function switchView(next) {
    for (const button of document.querySelectorAll("#views button")) {
      const active = button.dataset.view === next;
      const target = byId(button.dataset.view);
      target.hidden = !active;
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    }
    if (next === "budget") renderBudget();
    if (next === "verification") renderEvidence("check-events",
      indexed.filter(({ family, event }) => family === "verification" || family === "workspace"
        || /(?:change|patch|diff|edit|write|check|verify|test)/i.test(event.tool ?? "")),
      "No workspace changes or validation events were recorded.");
    if (next === "recovery") {
      const interruptionRuns = new Set(indexed.filter(({ event, family, problem }) =>
        event.runId && (event.type === "run/error" || (family === "run" && problem)
          || (family === "tool" && ["unknown", "skipped"].includes(event.status)))).map(({ event }) => event.runId));
      renderEvidence("recovery-events", indexed.filter(({ event, family, problem }) => family === "recovery" || family === "run"
        || /resume|recover|interrupt/i.test(event.type) || (family === "model" && problem)
        || (event.type === "tool/result" && interruptionRuns.has(event.runId))),
        "No recovery or run-boundary evidence was recorded.");
    }
    if (next === "agents") renderEvidence("agent-events", indexed.filter(({ family }) => family === "agents"),
      "No multi-agent events were recorded.");
  }

  function errorText(message) {
    const node = byId("file-error");
    node.textContent = message;
    node.hidden = !message;
  }

  controls.search.addEventListener("input", () => applyFilters());
  controls.family.addEventListener("change", () => applyFilters());
  controls.run.addEventListener("change", () => applyFilters());
  controls.problems.addEventListener("click", () => {
    const enabled = controls.problems.getAttribute("aria-pressed") === "true";
    controls.problems.setAttribute("aria-pressed", String(!enabled));
    applyFilters();
  });
  byId("filters").addEventListener("submit", (event) => {
    event.preventDefault();
    const sequence = byId("sequence").value.trim();
    if (sequence !== "" && /^[0-9]+$/.test(sequence)) jump(Number(sequence));
  });
  byId("previous").addEventListener("click", () => { page -= 1; renderTimeline(); });
  byId("next").addEventListener("click", () => { page += 1; renderTimeline(); });
  byId("views").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-view]");
    if (button) switchView(button.dataset.view);
  });
  byId("trace-file").addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      if (file.size > 32 * 1024 * 1024) throw new Error("The projection exceeds the 32 MiB browser limit.");
      load(readProjection(JSON.parse(await file.text())));
      errorText("");
    } catch (error) {
      errorText(error instanceof SyntaxError ? "Invalid JSON. Open a Trace Viewer JSON projection." : error.message);
    } finally {
      event.target.value = "";
    }
  });
  try {
    const embedded = byId("trace-data")?.textContent.trim();
    load(embedded ? readProjection(JSON.parse(embedded)) : null);
  } catch {
    load(null);
    errorText("This file contains an invalid embedded trace projection.");
  }
})();
