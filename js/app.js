(function () {
  const {
    PROFILE,
    BREAKFASTS,
    DINNERS,
    LUNCH_TIPS,
    DAILY_POSTURE,
    WEEKLY_WORKOUTS,
    LEVELS,
    EQUIPMENT_NOTE,
    MEAL_INGREDIENTS,
    WEEKLY_STAPLES,
  } = window.HEALTH_DATA;

  const STORAGE_KEY = "healthRoutine_v1";

  function todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function dayOfYear(d = new Date()) {
    const start = new Date(d.getFullYear(), 0, 0);
    return Math.floor((d - start) / 86400000);
  }

  function pickByDay(arr, offset = 0) {
    return arr[(dayOfYear() + offset) % arr.length];
  }

  function pickForDate(arr, date, offset = 0) {
    const start = new Date(date.getFullYear(), 0, 0);
    const doy = Math.floor((date - start) / 86400000);
    return arr[(doy + offset) % arr.length];
  }

  function getMonday(d = new Date()) {
    const date = new Date(d);
    const day = date.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    date.setDate(date.getDate() + diff);
    date.setHours(0, 0, 0, 0);
    return date;
  }

  function weekKey(d = new Date()) {
    return getMonday(d).toISOString().slice(0, 10);
  }

  function formatWeekRange(d = new Date()) {
    const mon = getMonday(d);
    const sun = new Date(mon);
    sun.setDate(mon.getDate() + 6);
    return `${mon.getMonth() + 1}/${mon.getDate()} (월) ~ ${sun.getMonth() + 1}/${sun.getDate()} (일)`;
  }

  function getWorkoutForDate(date) {
    return WEEKLY_WORKOUTS[date.getDay()];
  }

  function buildWeeklyGrocery(refDate = new Date()) {
    const mon = getMonday(refDate);
    const aggregated = new Map();

    // 월~금만 집계 (주말 1~2끼는 외식·자유 식사)
    for (let i = 0; i < 5; i++) {
      const date = new Date(mon);
      date.setDate(mon.getDate() + i);
      const workout = getWorkoutForDate(date);
      const isLightMeal = workout.type === "rest";
      const dinnerPool = isLightMeal ? DINNERS.rest : DINNERS.workout;

      const breakfast = pickForDate(BREAKFASTS, date, 0);
      const dinner = pickForDate(dinnerPool, date, 3);

      [breakfast, dinner].forEach((meal) => {
        const items = MEAL_INGREDIENTS[meal.name] ?? [];
        items.forEach((item) => {
          const id = `${item.key}:${item.unit}`;
          const prev = aggregated.get(id);
          if (prev) {
            prev.count += item.count;
          } else {
            aggregated.set(id, { ...item });
          }
        });
      });
    }

    const byCategory = {};
    aggregated.forEach((item) => {
      if (!byCategory[item.category]) byCategory[item.category] = [];
      const amount =
        item.unit === "g"
          ? `${Math.round(item.count)}g`
          : item.unit === "개" || item.unit === "스coop" || item.unit === "캔" || item.unit === "팩"
            ? `${Math.round(item.count * 10) / 10}${item.unit}`
            : `${Math.round(item.count * 10) / 10}${item.unit}`;
      byCategory[item.category].push({ key: item.key, name: item.name, amount });
    });

    WEEKLY_STAPLES.forEach((item) => {
      if (!byCategory[item.category]) byCategory[item.category] = [];
      byCategory[item.category].push({ key: item.key, name: item.name, amount: item.amount, staple: true });
    });

    const order = ["단백질", "채소", "과일", "탄수", "유제품", "간식", "기본"];
    return { byCategory, order, weekLabel: formatWeekRange(refDate) };
  }

  function formatGroceryAmount(item) {
    if (item.key === "egg" && item.amount.endsWith("개")) {
      const n = parseFloat(item.amount);
      if (n >= 15) return `약 ${Math.round(n)}개 (30구 tray 1개)`;
    }
    if (item.key === "chicken" && item.amount.endsWith("g")) {
      const n = parseFloat(item.amount);
      if (n >= 400) return `약 ${Math.round(n)}g (냉장 2팩)`;
    }
    return item.amount;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { stats: {}, checks: {}, groceryChecks: {} };
  }

  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function computeLevel(levels, stats) {
    let current = 1;
    for (const def of levels) {
      const passed = Object.entries(def.tests).every(([key, t]) => (stats[key] ?? 0) >= t.target);
      if (passed) current = def.level + 1;
    }
    return Math.min(current, levels.length);
  }

  function getLevelDef(level) {
    return LEVELS.find((l) => l.level === level) ?? LEVELS[0];
  }

  function getNextGoals(level, stats) {
    const def = getLevelDef(Math.min(level, LEVELS.length));
    if (level > LEVELS.length) {
      return { title: "최고 레벨 달성!", items: [], allDone: true };
    }

    const items = Object.entries(def.tests).map(([key, t]) => {
      const current = stats[key] ?? 0;
      const done = current >= t.target;
      return {
        key,
        label: t.label,
        current,
        target: t.target,
        unit: t.unit,
        done,
        gap: Math.max(0, t.target - current),
      };
    });

    return {
      title: `Lv.${def.level} ${def.title} → 다음 단계`,
      desc: def.desc,
      items,
      allDone: items.every((i) => i.done),
    };
  }

  function formatDate(d = new Date()) {
    const days = ["일", "월", "화", "수", "목", "금", "토"];
    return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 (${days[d.getDay()]})`;
  }

  function setHtml(id, html) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }

  function mealCard(meal, icon) {
    return `
      <div class="meal-card">
        <div class="meal-head"><span class="meal-icon">${icon}</span><strong>${meal.name}</strong></div>
        <p class="meal-detail">${meal.detail}</p>
        <span class="tag">단백질 약 ${meal.protein}g</span>
      </div>`;
  }

  function weekendMealsHtml() {
    return `
      <div class="meal-card weekend">
        <div class="meal-head"><span class="meal-icon">🍽</span><strong>주말 — 자유 식사</strong></div>
        <p class="meal-detail">1~2끼는 여자친구랑 먹고 싶은 거 OK · 외식·배달·데이트 모두 가능</p>
        <span class="tag tag-warn">엄격한 식단 X</span>
      </div>
      <div class="meal-card">
        <div class="meal-head"><span class="meal-icon">💡</span><strong>집에서 혼자 먹을 때</strong></div>
        <p class="meal-detail">계란 2~3개, 그릭요거트, 샐러드, 두부, 참치캔 등 간단한 단백질</p>
      </div>
      <p class="hint">운동은 평일과 동일하게 혼자 진행 · 주말 식단은 크게 신경 쓰지 않아도 OK</p>`;
  }

  function weekdayMealsHtml(breakfast, lunchTip, dinner) {
    return `
      ${mealCard(breakfast, "🌅")}
      <div class="meal-card lunch">
        <div class="meal-head"><span class="meal-icon">🍱</span><strong>점심 — 회사밥</strong></div>
        <p class="meal-detail">${lunchTip}</p>
        <span class="tag tag-warn">직접 조리 X · 선택만</span>
      </div>
      ${mealCard(dinner, "🌙")}
      <p class="hint">하루 단백질 목표 <strong>${PROFILE.proteinGoal}g</strong> · 점심에서 25~35g 확보하면 OK</p>`;
  }

  function exerciseList(list, prefix, checks) {
    return list
      .map((ex, i) => {
        const id = `${prefix}-${i}`;
        const checked = checks[id] ? "checked" : "";
        const equip = ex.equipment ? `<span class="equip">${ex.equipment}</span>` : "";
        const note = ex.note ? `<span class="note">${ex.note}</span>` : "";
        return `
          <label class="exercise-item ${checks[id] ? "done" : ""}">
            <input type="checkbox" data-check="${id}" ${checked} />
            <div class="ex-body">
              <span class="ex-name">${ex.name}</span>
              <span class="ex-sets">${ex.sets}</span>
              ${equip}${note}
            </div>
          </label>`;
      })
      .join("");
  }

  function groceryListHtml(grocery, checks, weekId) {
    const categories = grocery.order.filter((c) => grocery.byCategory[c]?.length);
    return `
      <p class="grocery-week">${grocery.weekLabel} · 월~금 아침·저녁 기준 (점심 회사밥·주말 외식 제외)</p>
      ${categories
        .map((cat) => {
          const items = grocery.byCategory[cat];
          return `
          <div class="grocery-category">
            <h3>${cat}</h3>
            ${items
              .map((item) => {
                const id = `grocery-${item.key}`;
                const checkKey = `${weekId}:${item.key}`;
                const checked = checks[checkKey] ? "checked" : "";
                const amount = formatGroceryAmount(item);
                return `
                <label class="grocery-item ${checks[checkKey] ? "done" : ""}">
                  <input type="checkbox" data-grocery="${checkKey}" ${checked} />
                  <span class="grocery-name">${item.name}</span>
                  <span class="grocery-amount">${amount}</span>
                </label>`;
              })
              .join("")}
          </div>`;
        })
        .join("")}
      <p class="hint">월~금 아침·저녁 기준 · 주말 1~2끼(외식)는 제외 · 토·일 장보기 불필요</p>`;
  }

  function renderStatsForm(stats) {
    const keys = new Set();
    LEVELS.forEach((l) => Object.keys(l.tests).forEach((k) => keys.add(k)));

    const labels = {
      pushups: "푸시업 (최대)",
      plank: "플랭크 (초)",
      squats: "스쿼트 (최대)",
      deadHang: "매달리기 (초)",
      hollow: "Hollow hold (초)",
      pullups: "턱걸이 (최대)",
      dips: "딥스 (최대)",
      lSit: "L-시트 (초)",
      handstand: "벽 핸드스탠드 (초)",
    };

    return [...keys]
      .map(
        (key) => `
      <label class="stat-field">
        <span>${labels[key] ?? key}</span>
        <input type="number" min="0" data-stat="${key}" value="${stats[key] ?? 0}" />
      </label>`
      )
      .join("");
  }

  function updateDailySummary(checks, workout) {
    const postureTotal = DAILY_POSTURE.length;
    const postureDone = DAILY_POSTURE.filter((_, i) => checks[`posture-${i}`]).length;
    const workoutTotal = workout.exercises.length;
    const workoutDone = workout.exercises.filter((_, i) => checks[`workout-${i}`]).length;

    setHtml(
      "summary-bar",
      `
      <span>자세 ${postureDone}/${postureTotal}</span>
      <span>${workout.type === "rest" ? "휴식일" : `운동 ${workoutDone}/${workoutTotal}`}</span>`
    );
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2000);
  }

  function bindEvents(state, dateKey, weekId) {
    document.querySelectorAll("[data-check]").forEach((el) => {
      el.onchange = () => {
        const key = `${dateKey}:${el.dataset.check}`;
        state.checks[key] = el.checked;
        saveState(state);
        render();
      };
    });

    document.querySelectorAll("[data-grocery]").forEach((el) => {
      el.onchange = () => {
        state.groceryChecks = state.groceryChecks ?? {};
        state.groceryChecks[el.dataset.grocery] = el.checked;
        saveState(state);
        render();
      };
    });

    const saveBtn = document.getElementById("save-stats");
    if (saveBtn) {
      saveBtn.onclick = () => {
        document.querySelectorAll("[data-stat]").forEach((input) => {
          state.stats[input.dataset.stat] = Number(input.value) || 0;
        });
        saveState(state);
        render();
        showToast("기록 저장됐어요!");
      };
    }

    const panel = document.getElementById("stats-panel");
    const toggle = document.getElementById("toggle-stats");
    if (toggle && panel) {
      toggle.onclick = () => panel.classList.toggle("open");
    }
  }

  function render() {
    const state = loadState();
    const today = new Date();
    const dow = today.getDay();
    const workout = WEEKLY_WORKOUTS[dow];
    const isRest = workout.type === "rest";
    const isWeekend = dow === 0 || dow === 6;
    const isLightMeal = isRest;
    const dinnerPool = isLightMeal ? DINNERS.rest : DINNERS.workout;

    const breakfast = pickByDay(BREAKFASTS, 0);
    const dinner = pickByDay(dinnerPool, 3);
    const lunchTip = pickByDay(LUNCH_TIPS, 1);

    const level = computeLevel(LEVELS, state.stats);
    const currentDef = getLevelDef(Math.min(level, LEVELS.length));
    const next = getNextGoals(level, state.stats);

    const dateKey = todayKey();
    const dayChecks = Object.fromEntries(
      Object.entries(state.checks).filter(([k]) => k.startsWith(`${dateKey}:`))
    );
    const checks = Object.fromEntries(
      Object.entries(dayChecks).map(([k, v]) => [k.replace(`${dateKey}:`, ""), v])
    );

    const wKey = weekKey(today);
    const grocery = buildWeeklyGrocery(today);
    const groceryChecks = state.groceryChecks ?? {};

    setHtml("app-date", formatDate());
    setHtml("level-badge", `Lv.${Math.min(level, LEVELS.length)} ${currentDef.title}`);

    setHtml(
      "meals-section",
      isWeekend ? weekendMealsHtml() : weekdayMealsHtml(breakfast, lunchTip, dinner)
    );

    setHtml("grocery-section", groceryListHtml(grocery, groceryChecks, wKey));

    setHtml(
      "posture-section",
      exerciseList(DAILY_POSTURE, "posture", checks) +
        `<p class="section-note">매일 필수 · 거북목·라운드숄더 교정</p>`
    );

    const typeLabel =
      workout.type === "workout" ? "근력" : workout.type === "stretch" ? "스트레칭" : "휴식";

    const workoutHtml = isRest
      ? `<p class="rest-msg">${workout.note ?? "오늘은 휴식일입니다."}</p>`
      : exerciseList(workout.exercises, "workout", checks) +
        (workout.note ? `<p class="section-note">${workout.note}</p>` : "");

    setHtml(
      "workout-section",
      `
      <div class="workout-header">
        <h3>${workout.title}</h3>
        <span class="type-badge type-${workout.type}">${typeLabel}</span>
      </div>
      ${workoutHtml}`
    );

    const progressPct =
      next.items.length === 0
        ? 100
        : Math.round((next.items.filter((i) => i.done).length / next.items.length) * 100);

    setHtml(
      "level-section",
      `
      <p class="level-desc">${currentDef.desc}</p>
      <div class="progress-bar"><div class="progress-fill" style="width:${progressPct}%"></div></div>
      <p class="progress-label">다음 단계까지 ${progressPct}%</p>
      <h4>${next.title}</h4>
      ${
        next.allDone
          ? `<div class="level-up">🎉 조건 충족! 아래에서 기록을 저장하면 레벨이 올라갑니다.</div>`
          : ""
      }
      <ul class="goal-list">
        ${next.items
          .map(
            (g) => `
          <li class="${g.done ? "goal-done" : ""}">
            <span>${g.label}</span>
            <span class="goal-num">${g.current} / ${g.target}${g.unit}${g.done ? " ✓" : ` (${g.gap}${g.unit} 남음)`}</span>
          </li>`
          )
          .join("")}
      </ul>
      <p class="equip-note">${EQUIPMENT_NOTE}</p>`
    );

    setHtml("stats-form", renderStatsForm(state.stats));

    bindEvents(state, dateKey, wKey);
    updateDailySummary(checks, workout);
  }

  document.addEventListener("DOMContentLoaded", render);
})();
