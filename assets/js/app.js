/* Pure HTML/CSS/JS SPA Controller for Data + AI + FDE Learning Academy */

(function () {
    const STORAGE_KEY = "data_ai_fde_academy_state_v1";
    const DATA = window.ACADEMY_DATA || {};

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) return JSON.parse(raw);
        } catch (_) {}
        return {
            modules: {},       // slug -> {completed, quizScore, notes}
            videos: {},        // id -> {progress, seconds, completed, bookmarked}
            extraVideos: [],   // saved from YouTube Data API v3
            roadmap: {},       // day_number -> {completed, hours, notes}
            certSkills: {},    // code -> [bool...]
            resBookmarks: {},  // id -> bool
            extraSources: [],  // custom added approved sources
            settings: {
                learnerName: "Principal .NET & Azure Architect",
                dailyHoursTarget: 3.0,
                youtubeApiKey: "",
            },
        };
    }

    let state = loadState();
    function saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (_) {}
    }

    function esc(text) {
        const d = document.createElement("div");
        d.textContent = text == null ? "" : String(text);
        return d.innerHTML;
    }

    function showToast(msg, variant = "info") {
        const container = document.getElementById("toastContainer");
        if (!container) return;
        const el = document.createElement("div");
        el.className = `toast align-items-center text-bg-${variant} border-0 show mb-2`;
        el.innerHTML = `<div class="d-flex"><div class="toast-body small">${esc(msg)}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div>`;
        container.appendChild(el);
        setTimeout(() => el.remove(), 3200);
    }

    function getAllVideos() {
        return (DATA.videos || []).concat(state.extraVideos || []);
    }

    function getModuleState(slug) {
        return state.modules[slug] || { completed: false, quizScore: 0, notes: "" };
    }

    function getVideoState(id) {
        return state.videos[String(id)] || { progress: 0, seconds: 0, completed: false, bookmarked: false };
    }

    function getRoadmapState(dayNum, defaultHours = 3.0) {
        return state.roadmap[String(dayNum)] || { completed: false, hours: 0, notes: "", target: defaultHours };
    }

    function getCertProgress(cert) {
        const skills = cert.skills_measured || [];
        if (!skills.length) return 0;
        const saved = state.certSkills[cert.code] || skills.map((s) => !!s.completed);
        const done = saved.filter(Boolean).length;
        return Math.round((done / skills.length) * 100);
    }

    window.AcademyStore = {
        getAllVideos,
        getVideoState,
        setVideoProgress(videoId, pct, seconds, completed = null) {
            const cur = getVideoState(videoId);
            const nextCompleted = completed !== null ? completed : pct >= 90 ? true : cur.completed;
            state.videos[String(videoId)] = {
                progress: pct,
                seconds: Math.floor(seconds || 0),
                completed: nextCompleted,
                bookmarked: cur.bookmarked,
            };
            saveState();
            const bar = document.getElementById(`videoProgressBar-${videoId}`);
            const lbl = document.getElementById(`videoPctLabel-${videoId}`);
            if (bar) bar.style.width = `${pct}%`;
            if (lbl) lbl.textContent = `${pct}%`;
        },
    };

    function computeMetrics() {
        const tracks = DATA.tracks || [];
        const modules = DATA.modules || [];
        const videos = getAllVideos();
        const days = DATA.roadmapDays || [];
        const certs = DATA.certifications || [];
        const dailyTarget = Number(state.settings.dailyHoursTarget || 3.0);

        const modDone = modules.filter((m) => getModuleState(m.slug).completed).length;
        const vidDone = videos.filter((v) => getVideoState(v.id).completed).length;
        const vidBook = videos.filter((v) => getVideoState(v.id).bookmarked).length;
        const dayDone = days.filter((d) => getRoadmapState(d.day_number).completed).length;
        const hoursLogged = Number(days.reduce((acc, d) => acc + Number(getRoadmapState(d.day_number).hours || 0), 0).toFixed(1));
        const plannedHours = Number((days.length * dailyTarget).toFixed(1));
        const activeCerts = certs.filter((c) => c.status === "active");
        const retiredCerts = certs.filter((c) => c.status === "retired");

        const trackStats = tracks.map((t) => {
            const tMods = modules.filter((m) => m.track_slug === t.slug);
            const tVids = videos.filter((v) => v.track_slug === t.slug);
            const tDays = days.filter((d) => d.track_slug === t.slug);
            const mPct = tMods.length ? (tMods.filter((m) => getModuleState(m.slug).completed).length / tMods.length) * 100 : 0;
            const vPct = tVids.length ? (tVids.filter((v) => getVideoState(v.id).completed).length / tVids.length) * 100 : 0;
            const dPct = tDays.length ? (tDays.filter((d) => getRoadmapState(d.day_number).completed).length / tDays.length) * 100 : 0;
            return {
                slug: t.slug,
                name: t.name,
                color: t.color,
                icon: t.icon,
                modulesTotal: tMods.length,
                modulesDone: tMods.filter((m) => getModuleState(m.slug).completed).length,
                masteryPct: Math.round(mPct * 0.45 + vPct * 0.25 + dPct * 0.30),
            };
        });

        const weeklyStats = [1, 2, 3, 4, 5].map((wk) => {
            const wDays = days.filter((d) => d.week_number === wk);
            return {
                week: `Week ${wk}`,
                hoursLogged: Number(wDays.reduce((a, d) => a + Number(getRoadmapState(d.day_number).hours || 0), 0).toFixed(1)),
                hoursPlanned: Number((wDays.length * dailyTarget).toFixed(1)),
            };
        });

        const overallReadiness = Math.round(
            (modules.length ? (modDone / modules.length) * 100 : 0) * 0.4 +
            (days.length ? (dayDone / days.length) * 100 : 0) * 0.35 +
            (videos.length ? (vidDone / videos.length) * 100 : 0) * 0.25
        );

        const nextDay = days.find((d) => !getRoadmapState(d.day_number).completed) || days[days.length - 1];
        return {
            overallReadiness, modDone, modTotal: modules.length, vidDone, vidTotal: videos.length, vidBook,
            dayDone, dayTotal: days.length, hoursLogged, plannedHours, dailyTarget,
            activeCerts, retiredCerts, trackStats, weeklyStats, nextDay,
            resourcesCount: (DATA.resources || []).length,
        };
    }

    function renderVideoPosterOrCard(vid, options = {}) {
        const vs = getVideoState(vid.id);
        const thumb = vid.thumbnail_url || `https://i.ytimg.com/vi/${vid.youtube_id}/hqdefault.jpg`;
        const cardClass = options.isRowCard ? "netflix-stream-card p-3 d-flex flex-column" : "card academy-card h-100 p-3 d-flex flex-column";
        const stageHtml = options.autoEmbed && vid.embeddable !== false
            ? window.NetflixYT.createIframeHtml(`inlinePlayer-${vid.id}`, window.NetflixYT.buildEmbedUrl(vid.youtube_id, vid.playlist_id, 0), vid.title, vid.id)
            : `<img src="${esc(thumb)}" alt="${esc(vid.title)}" class="yt-thumb-poster" loading="lazy">
               <button type="button" class="netflix-play-overlay" aria-label="Play ${esc(vid.title)}">
                   <span class="netflix-play-circle"><i class="bi bi-play-fill"></i></span>
                   <span class="badge bg-dark bg-opacity-75">Play Official Stream</span>
               </button>`;

        return `
            <div class="${cardClass}">
                <div class="d-flex justify-content-between align-items-center gap-1 mb-1">
                    <span class="badge ${vid.channel_classification === "official" ? "bg-success" : "bg-info-subtle text-info-emphasis"}">
                        <i class="bi bi-patch-check-fill me-1"></i>${vid.channel_classification === "official" ? "Official" : "Community"}
                    </span>
                    <span class="badge bg-light text-dark border">${esc(vid.duration)}</span>
                </div>
                <div class="xsmall text-primary fw-semibold text-truncate mb-1">${esc(vid.topic)}</div>
                <h4 class="h6 fw-bold mb-1 text-dark">${esc(vid.title)}</h4>
                <div class="xsmall text-secondary mb-2">${esc(vid.channel_name)} &bull; ${esc(vid.published_date)}</div>

                <div class="ratio ratio-16x9 video-stage-box border mb-2"
                     data-video-id="${vid.id}"
                     data-youtube-id="${esc(vid.youtube_id || "")}"
                     data-playlist-id="${esc(vid.playlist_id || "")}"
                     data-title="${esc(vid.title)}">
                    ${stageHtml}
                </div>
                <div id="inlineFallback-${vid.id}" class="alert alert-warning py-1 px-2 xsmall mb-2 d-none">
                    Embedding restricted. <a href="${esc(vid.youtube_url)}" target="_blank" rel="noopener noreferrer">Open on YouTube</a>
                </div>

                <div class="mt-auto">
                    <div class="d-flex justify-content-between xsmall mb-1">
                        <span>Watch Progress</span>
                        <span id="videoPctLabel-${vid.id}">${vs.progress}%</span>
                    </div>
                    <div class="progress mb-2" style="height: 6px;">
                        <div class="progress-bar bg-success" id="videoProgressBar-${vid.id}" style="width: ${vs.progress}%"></div>
                    </div>
                    <div class="d-flex flex-wrap gap-1">
                        ${options.showHeroBtn ? `<button type="button" class="btn btn-xs btn-danger stream-in-hero-btn" data-video-id="${vid.id}"><i class="bi bi-play-fill me-1"></i>Hero</button>` : ""}
                        <button type="button" class="btn btn-xs btn-outline-dark open-player-modal-btn" data-video-id="${vid.id}" title="Theater Mode"><i class="bi bi-arrows-fullscreen"></i></button>
                        <button type="button" class="btn btn-xs ${vs.completed ? "btn-success" : "btn-outline-success"} flex-grow-1 video-complete-btn" data-video-id="${vid.id}"><i class="bi bi-check2-circle me-1"></i>Done</button>
                        <button type="button" class="btn btn-xs ${vs.bookmarked ? "btn-warning" : "btn-outline-warning"} video-bookmark-btn" data-video-id="${vid.id}" title="Bookmark"><i class="bi bi-bookmark${vs.bookmarked ? "-fill" : ""}"></i></button>
                        <a href="${esc(vid.youtube_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-xs btn-outline-danger" title="Open on YouTube"><i class="bi bi-box-arrow-up-right"></i></a>
                    </div>
                </div>
            </div>`;
    }

    function renderNetflixRows(prefix, videos) {
        return (DATA.tracks || []).map((t) => {
            const tVids = videos.filter((v) => v.track_slug === t.slug).slice(0, 8);
            if (!tVids.length) return "";
            const rowId = `${prefix}Row-${t.slug}`;
            return `
                <div class="netflix-row-section mb-4">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <h3 class="h6 fw-bold mb-0 d-flex align-items-center gap-2">
                            <span class="badge" style="background-color: ${t.color};">${esc(t.name)}</span>
                            <span>Flowable Official Streams</span>
                        </h3>
                        <div class="d-flex gap-1">
                            <button type="button" class="btn btn-xs btn-outline-secondary row-scroll-btn" data-target="${rowId}" data-dir="-1"><i class="bi bi-chevron-left"></i></button>
                            <button type="button" class="btn btn-xs btn-outline-secondary row-scroll-btn" data-target="${rowId}" data-dir="1"><i class="bi bi-chevron-right"></i></button>
                        </div>
                    </div>
                    <div class="netflix-scroll-track" id="${rowId}">
                        ${tVids.map((v) => renderVideoPosterOrCard(v, { isRowCard: true, showHeroBtn: prefix === "acad" })).join("")}
                    </div>
                </div>`;
        }).join("");
    }

    function renderDashboard() {
        const m = computeMetrics();
        const videos = getAllVideos();
        const nextDay = m.nextDay;
        const blocksHtml = nextDay ? nextDay.schedule_blocks.map((b) => `
            <div class="col-md-4"><div class="p-2 rounded-3 bg-white border h-100 small">
                <div class="fw-semibold text-primary">${esc(b.duration)} &bull; ${esc(b.mode)}</div>
                <div class="text-secondary">${esc(b.activity)}</div>
            </div></div>`).join("") : "";

        const html = `
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
                <div>
                    <span class="badge bg-primary-subtle text-primary-emphasis mb-1">35-DAY CAREER TRANSFORMATION COMMAND CENTER</span>
                    <h1 class="h3 fw-bold mb-1 text-dark">${esc(DATA.appTitle)}</h1>
                    <p class="text-secondary mb-0">Transitioning <strong>13.5 years</strong> of .NET, Azure &amp; Cloud Architecture into Data Engineering, AI &amp; Forward Deployed Engineering.</p>
                </div>
                <div class="d-flex gap-2">
                    <a href="#academy" class="btn btn-danger"><i class="bi bi-play-circle-fill me-1"></i>Netflix-Style Video Academy</a>
                    <a href="#roadmap" class="btn btn-primary"><i class="bi bi-calendar-check me-1"></i>35-Day Roadmap</a>
                </div>
            </div>

            <div class="row g-3 mb-4">
                <div class="col-sm-6 col-xl-3"><div class="card academy-card h-100 p-3">
                    <div class="d-flex justify-content-between"><div><div class="text-secondary small">Transformation Readiness</div><div class="display-6 fw-bold text-primary">${m.overallReadiness}%</div></div><span class="kpi-icon bg-primary-subtle text-primary"><i class="bi bi-rocket-takeoff"></i></span></div>
                    <div class="progress mt-2" style="height:6px"><div class="progress-bar bg-primary" style="width:${m.overallReadiness}%"></div></div>
                    <small class="text-secondary mt-2 d-block">${m.modDone}/${m.modTotal} modules mastered</small>
                </div></div>
                <div class="col-sm-6 col-xl-3"><div class="card academy-card h-100 p-3">
                    <div class="d-flex justify-content-between"><div><div class="text-secondary small">35-Day Roadmap Progress</div><div class="display-6 fw-bold text-success">${m.dayDone}<span class="fs-5 text-secondary">/${m.dayTotal}</span></div></div><span class="kpi-icon bg-success-subtle text-success"><i class="bi bi-calendar3-week"></i></span></div>
                    <div class="small text-secondary mt-3"><strong>${m.hoursLogged}h</strong> logged of ${m.plannedHours}h (${m.dailyTarget}h/day)</div>
                </div></div>
                <div class="col-sm-6 col-xl-3"><div class="card academy-card h-100 p-3">
                    <div class="d-flex justify-content-between"><div><div class="text-secondary small">Official Video Academy</div><div class="display-6 fw-bold text-danger">${m.vidDone}<span class="fs-5 text-secondary">/${m.vidTotal}</span></div></div><span class="kpi-icon bg-danger-subtle text-danger"><i class="bi bi-youtube"></i></span></div>
                    <div class="small text-secondary mt-3"><i class="bi bi-bookmark-fill text-warning me-1"></i>${m.vidBook} bookmarked videos</div>
                </div></div>
                <div class="col-sm-6 col-xl-3"><div class="card academy-card h-100 p-3">
                    <div class="d-flex justify-content-between"><div><div class="text-secondary small">Certifications &amp; Official Docs</div><div class="display-6 fw-bold text-warning">${m.activeCerts.length}</div></div><span class="kpi-icon bg-warning-subtle text-warning"><i class="bi bi-award"></i></span></div>
                    <div class="small text-secondary mt-3">Active exams (${m.retiredCerts.length} retired mapped) &bull; ${m.resourcesCount} docs</div>
                </div></div>
            </div>

            <div class="row g-3 mb-4">
                <div class="col-lg-7"><div class="card academy-card h-100 p-4 spotlight-card">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="badge bg-primary">NEXT RECOMMENDED STUDY SESSION</span>
                        <span class="text-secondary small">${esc(nextDay?.week_title || "")}</span>
                    </div>
                    <h2 class="h4 fw-bold mb-2 text-dark">Day ${nextDay?.day_number}: ${esc(nextDay?.title)}</h2>
                    <p class="text-secondary mb-3">${esc(nextDay?.focus_summary)}</p>
                    <div class="row g-2 mb-3">${blocksHtml}</div>
                    <div class="d-flex flex-wrap gap-2">
                        ${(nextDay?.module_slugs || []).map((s) => `<a href="#module/${s}" class="btn btn-primary btn-sm"><i class="bi bi-book-half me-1"></i>Open Module: ${s}</a>`).join("")}
                        <a href="#roadmap" class="btn btn-outline-dark btn-sm">Open Roadmap</a>
                    </div>
                </div></div>
                <div class="col-lg-5"><div class="card academy-card h-100 p-4">
                    <h3 class="h6 text-uppercase text-secondary fw-bold mb-3">Target Role Readiness</h3>
                    <div class="d-flex flex-wrap gap-2 mb-3">${(DATA.learnerProfile?.target_roles || []).map((r) => `<span class="badge rounded-pill bg-light text-dark border px-3 py-2">${esc(r)}</span>`).join("")}</div>
                    <div class="border-top pt-3">${m.trackStats.map((t) => `
                        <div class="mb-3">
                            <div class="d-flex justify-content-between small mb-1"><a href="#tracks/${t.slug}" class="text-decoration-none fw-semibold text-dark">${esc(t.name)}</a><span>${t.masteryPct}% (${t.modulesDone}/${t.modulesTotal})</span></div>
                            <div class="progress" style="height:8px"><div class="progress-bar" style="width:${t.masteryPct}%;background-color:${t.color};"></div></div>
                        </div>`).join("")}
                    </div>
                </div></div>
            </div>

            <section class="mb-4">
                <div class="d-flex flex-wrap justify-content-between align-items-center mb-3">
                    <div><span class="badge bg-danger mb-1">NETFLIX-INSPIRED STREAMING ACADEMY</span><h2 class="h4 fw-bold mb-0">Official Channel Streaming Rows (Click Any Card to Stream Inline)</h2></div>
                    <a href="#academy" class="btn btn-sm btn-outline-danger">Explore Full Streaming Hub &rarr;</a>
                </div>
                ${renderNetflixRows("dash", videos)}
            </section>

            <div class="row g-3 mb-4">
                <div class="col-lg-6"><div class="card academy-card p-3 h-100"><h3 class="h6 fw-bold mb-3"><i class="bi bi-bar-chart-fill text-primary me-2"></i>Track Mastery Breakdown (%)</h3><div style="height:240px"><canvas id="trackMasteryChart"></canvas></div></div></div>
                <div class="col-lg-6"><div class="card academy-card p-3 h-100"><h3 class="h6 fw-bold mb-3"><i class="bi bi-graph-up-arrow text-success me-2"></i>35-Day Weekly Velocity (Hours)</h3><div style="height:240px"><canvas id="weeklyVelocityChart"></canvas></div></div></div>
            </div>

            <div class="card academy-card p-3">
                <div class="d-flex justify-content-between align-items-center mb-3"><h3 class="h6 fw-bold mb-0"><i class="bi bi-patch-check-fill text-warning me-2"></i>Priority Active Certifications</h3><a href="#certifications" class="btn btn-sm btn-outline-warning">View All Certifications</a></div>
                <div class="row g-2">${m.activeCerts.slice(0, 6).map((c) => {
                    const pct = getCertProgress(c);
                    return `<div class="col-md-4 col-lg-2"><a href="#certifications" class="text-decoration-none"><div class="p-2 rounded-3 border h-100 bg-white">
                        <div class="d-flex justify-content-between mb-1"><span class="fw-bold text-primary small">${esc(c.code)}</span><span class="badge bg-success-subtle text-success-emphasis xsmall">Active</span></div>
                        <div class="xsmall text-secondary text-truncate">${esc(c.name)}</div>
                        <div class="progress mt-2" style="height:4px"><div class="progress-bar bg-warning" style="width:${pct}%"></div></div>
                    </div></a></div>`;
                }).join("")}</div>
            </div>`;

        document.getElementById("appRoot").innerHTML = html;
        window.NetflixYT.bindPageHandlers(videos);
        bindCommonVideoButtons();

        if (window.Chart) {
            new Chart(document.getElementById("trackMasteryChart"), {
                type: "bar",
                data: { labels: m.trackStats.map((t) => t.name), datasets: [{ label: "Mastery %", data: m.trackStats.map((t) => t.masteryPct), backgroundColor: m.trackStats.map((t) => t.color), borderRadius: 8 }] },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100 } }, plugins: { legend: { display: false } } },
            });
            new Chart(document.getElementById("weeklyVelocityChart"), {
                type: "bar",
                data: {
                    labels: m.weeklyStats.map((w) => w.week),
                    datasets: [
                        { label: "Planned Hours", data: m.weeklyStats.map((w) => w.hoursPlanned), backgroundColor: "rgba(100,116,139,0.28)", borderRadius: 6 },
                        { label: "Logged Hours", data: m.weeklyStats.map((w) => w.hoursLogged), backgroundColor: "#10b981", borderRadius: 6 },
                    ],
                },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } },
            });
        }
    }

    function renderTracks(trackSlug = "all") {
        const tracks = DATA.tracks || [];
        const modules = (DATA.modules || []).filter((m) => trackSlug === "all" || m.track_slug === trackSlug);
        const trackMap = Object.fromEntries(tracks.map((t) => [t.slug, t]));

        const html = `
            <div class="mb-4"><h1 class="h3 fw-bold mb-1">Enterprise Curriculum &amp; Learning Tracks</h1><p class="text-secondary mb-0">Focused exclusively on Data Engineering, Artificial Intelligence, and Forward Deployed Engineering.</p></div>
            <ul class="nav nav-pills gap-2 mb-4">
                <li class="nav-item"><a href="#tracks" class="nav-link ${trackSlug === "all" ? "active" : ""}">All Tracks (${(DATA.modules || []).length})</a></li>
                ${tracks.map((t) => `<li class="nav-item"><a href="#tracks/${t.slug}" class="nav-link ${trackSlug === t.slug ? "active" : ""}">${esc(t.name)}</a></li>`).join("")}
            </ul>
            <div class="row g-3">${modules.map((mod) => {
                const tr = trackMap[mod.track_slug] || { name: "", color: "#0284c7" };
                const ms = getModuleState(mod.slug);
                return `<div class="col-md-6 col-xl-4"><div class="card academy-card h-100 p-3 d-flex flex-column">
                    <div class="d-flex justify-content-between mb-2">
                        <span class="badge" style="background-color:${tr.color}22;color:${tr.color};border:1px solid ${tr.color}55">${esc(tr.name)}</span>
                        ${ms.completed ? '<span class="badge bg-success">Completed</span>' : `<span class="badge bg-light text-dark border">${mod.estimated_hours}h est.</span>`}
                    </div>
                    <h3 class="h5 fw-bold mb-1"><a href="#module/${mod.slug}" class="text-decoration-none text-dark">${esc(mod.title)}</a></h3>
                    <p class="small text-secondary mb-3">${esc(mod.subtitle)}</p>
                    <div class="d-flex flex-wrap gap-1 mb-3">${(mod.topics || []).slice(0, 5).map((tp) => `<span class="badge bg-light text-dark border fw-normal">${esc(tp)}</span>`).join("")}</div>
                    ${mod.fde_case_study && mod.fde_case_study.business_problem ? '<div class="alert alert-success py-1 px-2 small mb-3"><i class="bi bi-briefcase-fill me-1"></i>Customer Problem &rarr; Working Solution Case Study</div>' : ""}
                    <div class="mt-auto d-flex justify-content-between align-items-center pt-2 border-top">
                        <small class="text-secondary">Quiz: ${ms.quizScore}%</small>
                        <a href="#module/${mod.slug}" class="btn btn-sm btn-primary">Open Module &rarr;</a>
                    </div>
                </div></div>`;
            }).join("")}</div>`;

        document.getElementById("appRoot").innerHTML = html;
    }

    function renderModuleDetail(slug) {
        const mod = (DATA.modules || []).find((m) => m.slug === slug);
        if (!mod) { renderTracks("all"); return; }
        const track = (DATA.tracks || []).find((t) => t.slug === mod.track_slug) || { name: "", color: "#0284c7" };
        const ms = getModuleState(mod.slug);
        const modVids = getAllVideos().filter((v) => v.module_slug === mod.slug);
        const primary = modVids.find((v) => v.role_in_module === "primary") || modVids[0];
        const otherVids = modVids.filter((v) => v !== primary);
        const resList = (DATA.resources || []).filter((r) => r.track_slug === mod.track_slug).slice(0, 6);
        const certs = (DATA.certifications || []).filter((c) => (mod.related_certifications || []).includes(c.code));

        const html = `
            <nav class="mb-3"><ol class="breadcrumb small"><li class="breadcrumb-item"><a href="#tracks">Tracks</a></li><li class="breadcrumb-item"><a href="#tracks/${track.slug}">${esc(track.name)}</a></li><li class="breadcrumb-item active">${esc(mod.title)}</li></ol></nav>
            <div class="card academy-card p-4 mb-4" style="border-top: 3px solid ${track.color};">
                <div class="d-flex flex-wrap justify-content-between align-items-start gap-3">
                    <div>
                        <div class="d-flex gap-2 mb-2"><span class="badge" style="background-color:${track.color}22;color:${track.color}">${esc(track.name)}</span><span class="badge bg-light text-dark border">${esc(mod.difficulty)}</span><span class="badge bg-info-subtle text-info-emphasis">${mod.estimated_hours}h</span></div>
                        <h1 class="h3 fw-bold mb-1">${esc(mod.title)}</h1>
                        <p class="text-secondary mb-0">${esc(mod.subtitle)}</p>
                    </div>
                    <button type="button" id="toggleModuleCompleteBtn" class="btn ${ms.completed ? "btn-success" : "btn-outline-success"}">${ms.completed ? "Completed" : "Mark Module Complete"}</button>
                </div>
                ${mod.architect_bridge ? `<div class="architect-bridge mt-3 p-3 rounded-3"><div class="fw-bold small text-primary mb-1">13.5-Year .NET &amp; Azure Architect Bridge</div><div class="small">${esc(mod.architect_bridge)}</div></div>` : ""}
                <div class="mt-3 d-flex flex-wrap gap-1">${(mod.topics || []).map((t) => `<span class="badge bg-light text-dark border fw-normal">${esc(t)}</span>`).join("")}</div>
            </div>

            <section class="card academy-card p-4 mb-4">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div><span class="badge bg-danger-subtle text-danger-emphasis mb-1">OFFICIAL YOUTUBE VIDEO LEARNING ACADEMY</span><h2 class="h4 fw-bold mb-0"><i class="bi bi-youtube text-danger me-2"></i>Embedded Official Videos &amp; Playlists</h2></div>
                    <a href="#academy" class="btn btn-sm btn-outline-danger">Open Stream Academy &rarr;</a>
                </div>
                ${primary ? `<div class="mb-4">${renderVideoPosterOrCard(primary, { autoEmbed: true })}</div>` : ""}
                <div class="row g-3">${otherVids.map((v) => `<div class="col-lg-6">${renderVideoPosterOrCard(v, { autoEmbed: true })}</div>`).join("")}</div>
            </section>

            <div class="row g-4">
                <div class="col-lg-8">
                    ${(mod.content_sections || []).map((s) => `<div class="card academy-card p-4 mb-3"><h2 class="h5 fw-bold text-primary mb-2">${esc(s.heading)}</h2><p class="mb-2">${esc(s.body)}</p><ul class="small text-secondary mb-0">${(s.bullets || []).map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>`).join("")}
                    ${mod.fde_case_study && mod.fde_case_study.business_problem ? `
                        <div class="card academy-card p-4 mb-3 border-success">
                            <span class="badge bg-success mb-2 align-self-start">FDE CUSTOMER PROBLEM &rarr; WORKING SOLUTION</span>
                            <h2 class="h5 fw-bold mb-2">${esc(mod.fde_case_study.title)}</h2>
                            <div class="small text-primary mb-2"><strong>Customer:</strong> ${esc(mod.fde_case_study.customer_profile)}</div>
                            <p class="small mb-2"><strong>Problem:</strong> ${esc(mod.fde_case_study.business_problem)}</p>
                            <p class="small mb-2"><strong>Working Solution:</strong> ${esc(mod.fde_case_study.working_solution)}</p>
                            <div class="alert alert-success py-2 px-3 small mb-0"><strong>Outcome:</strong> ${esc(mod.fde_case_study.outcome)}</div>
                        </div>` : ""}
                    ${(mod.code_examples || []).map((ex) => `<div class="card academy-card p-4 mb-3"><div class="d-flex justify-content-between mb-2"><h3 class="h6 fw-bold mb-0">${esc(ex.title)}</h3><span class="badge bg-secondary">${esc(ex.language)}</span></div><pre class="code-block p-3 rounded-3 mb-0"><code>${esc(ex.code)}</code></pre></div>`).join("")}
                </div>
                <div class="col-lg-4">
                    ${mod.mermaid_diagram ? `<div class="card academy-card p-3 mb-3"><h3 class="h6 fw-bold mb-2">Reference Architecture</h3><div class="mermaid bg-light rounded-3 p-2 text-center">${mod.mermaid_diagram}</div></div>` : ""}
                    ${(mod.quiz_questions || []).length ? `
                        <div class="card academy-card p-3 mb-3" id="quizCard">
                            <div class="d-flex justify-content-between mb-2"><h3 class="h6 fw-bold mb-0">Knowledge Check</h3><span class="badge bg-warning-subtle text-warning-emphasis" id="quizScoreBadge">Best: ${ms.quizScore}%</span></div>
                            ${mod.quiz_questions.map((q, qi) => `
                                <div class="mb-3 pb-2 border-bottom quiz-question" data-answer="${q.answer_index}" data-explanation="${esc(q.explanation)}">
                                    <div class="small fw-semibold mb-1">${qi + 1}. ${esc(q.question)}</div>
                                    ${q.options.map((opt, oi) => `<div class="form-check small"><input class="form-check-input" type="radio" name="q_${qi}" id="q_${qi}_${oi}" value="${oi}"><label class="form-check-label" for="q_${qi}_${oi}">${esc(opt)}</label></div>`).join("")}
                                    <div class="quiz-feedback xsmall mt-1 d-none"></div>
                                </div>`).join("")}
                            <button type="button" class="btn btn-warning btn-sm w-100" id="submitQuizBtn">Check Answers &amp; Save</button>
                        </div>` : ""}
                    <div class="card academy-card p-3 mb-3"><h3 class="h6 fw-bold mb-2">Architect Study Notes</h3><textarea id="moduleNotesInput" class="form-control form-control-sm mb-2" rows="4">${esc(ms.notes)}</textarea><button type="button" class="btn btn-sm btn-outline-success w-100" id="saveNotesBtn">Save Notes</button></div>
                    ${certs.length ? `<div class="card academy-card p-3 mb-3"><h3 class="h6 fw-bold mb-2">Mapped Certifications</h3>${certs.map((c) => `<a href="#certifications" class="d-flex justify-content-between p-2 mb-1 rounded border text-decoration-none text-dark small"><span>${esc(c.code)}</span><span class="badge ${c.status === "active" ? "bg-success" : "bg-secondary"}">${esc(c.status.toUpperCase())}</span></a>`).join("")}</div>` : ""}
                    <div class="card academy-card p-3"><h3 class="h6 fw-bold mb-2">Official Documentation</h3>${resList.map((r) => `<a href="${esc(r.official_url)}" target="_blank" rel="noopener noreferrer" class="d-block small text-decoration-none mb-2">${esc(r.title)} <span class="d-block xsmall text-secondary">${esc(r.publisher)}</span></a>`).join("")}</div>
                </div>
            </div>`;

        document.getElementById("appRoot").innerHTML = html;
        window.NetflixYT.bindPageHandlers(modVids);
        bindCommonVideoButtons();
        if (window.mermaid) {
            mermaid.initialize({ startOnLoad: false, theme: "default" });
            mermaid.run({ querySelector: ".mermaid" }).catch(() => {});
        }

        document.getElementById("toggleModuleCompleteBtn")?.addEventListener("click", () => {
            const cur = getModuleState(mod.slug);
            state.modules[mod.slug] = { ...cur, completed: !cur.completed };
            saveState();
            renderModuleDetail(mod.slug);
            showToast(state.modules[mod.slug].completed ? "Module completed!" : "Module unmarked.", "success");
        });

        document.getElementById("saveNotesBtn")?.addEventListener("click", () => {
            const cur = getModuleState(mod.slug);
            state.modules[mod.slug] = { ...cur, notes: document.getElementById("moduleNotesInput").value };
            saveState();
            showToast("Study notes saved locally.", "success");
        });

        document.getElementById("submitQuizBtn")?.addEventListener("click", () => {
            const qs = document.querySelectorAll(".quiz-question");
            let correct = 0;
            qs.forEach((qEl, idx) => {
                const ans = parseInt(qEl.dataset.answer, 10);
                const sel = qEl.querySelector(`input[name="q_${idx}"]:checked`);
                const fb = qEl.querySelector(".quiz-feedback");
                fb.classList.remove("d-none", "text-success", "text-danger");
                if (sel && parseInt(sel.value, 10) === ans) {
                    correct += 1;
                    fb.classList.add("text-success");
                    fb.textContent = `Correct! ${qEl.dataset.explanation}`;
                } else {
                    fb.classList.add("text-danger");
                    fb.textContent = `Review: ${qEl.dataset.explanation}`;
                }
            });
            const score = qs.length ? Math.round((correct / qs.length) * 100) : 0;
            const cur = getModuleState(mod.slug);
            state.modules[mod.slug] = { ...cur, quizScore: score };
            saveState();
            document.getElementById("quizScoreBadge").textContent = `Best: ${score}%`;
            showToast(`Quiz graded: ${score}%`, score >= 70 ? "success" : "warning");
        });
    }

    function renderAcademy() {
        const allVideos = getAllVideos();
        const hero = allVideos[0];
        const html = `
            ${hero ? `
            <section class="netflix-hero p-4 mb-4">
                <div class="row g-4 align-items-center">
                    <div class="col-lg-5">
                        <div class="d-flex flex-wrap gap-2 mb-2">
                            <span class="badge bg-danger">NOW STREAMING &bull; OFFICIAL</span>
                            <span class="badge bg-success" id="heroVideoChannel">${esc(hero.channel_name)}</span>
                        </div>
                        <h1 class="h3 fw-bold mb-2 text-dark" id="heroVideoTitle">${esc(hero.title)}</h1>
                        <p class="text-secondary small mb-3" id="heroVideoMeta">${esc(hero.topic)} &bull; ${esc(hero.difficulty)}</p>
                        <div class="d-flex flex-wrap gap-2">
                            <button type="button" class="btn btn-danger btn-sm" id="heroNextStreamBtn"><i class="bi bi-skip-forward-fill me-1"></i>Flow to Next Official Video</button>
                            <a href="${esc(hero.youtube_url)}" target="_blank" rel="noopener noreferrer" id="heroYtExternalLink" class="btn btn-outline-dark btn-sm"><i class="bi bi-youtube text-danger me-1"></i>Open on YouTube</a>
                        </div>
                    </div>
                    <div class="col-lg-7">
                        <div class="ratio ratio-16x9 video-stage-box border shadow-sm" id="heroStageWrapper">
                            ${window.NetflixYT.createIframeHtml("heroStreamIframe", window.NetflixYT.buildEmbedUrl(hero.youtube_id, hero.playlist_id, 0), hero.title, hero.id)}
                        </div>
                    </div>
                </div>
            </section>` : ""}

            <div class="mb-4">${renderNetflixRows("acad", allVideos)}</div>

            <div class="card academy-card p-3 mb-4">
                <div class="row g-2 align-items-end">
                    <div class="col-md-4"><label class="form-label xsmall text-secondary">Filter Videos / Playlists</label><input type="text" id="acadSearchInput" class="form-control form-control-sm" placeholder="Search Fabric, Foundry, MCP, Databricks..."></div>
                    <div class="col-md-3"><label class="form-label xsmall text-secondary">Track</label><select id="acadTrackSelect" class="form-select form-select-sm"><option value="all">All Tracks</option>${(DATA.tracks || []).map((t) => `<option value="${t.slug}">${esc(t.name)}</option>`).join("")}</select></div>
                    <div class="col-md-3"><label class="form-label xsmall text-secondary">Filter</label><select id="acadStateSelect" class="form-select form-select-sm"><option value="all">All</option><option value="bookmarked">Bookmarked</option><option value="completed">Completed</option><option value="playlist">Playlists Only</option></select></div>
                    <div class="col-md-2"><button type="button" class="btn btn-danger btn-sm w-100" id="acadLiveApiBtn"><i class="bi bi-youtube me-1"></i>API v3 Search</button></div>
                </div>
                <div class="xsmall text-secondary mt-2" id="acadApiStatus">Curated official catalog active (${allVideos.length} items). Add a YouTube Data API v3 key in <a href="#settings">Settings</a> for live search.</div>
            </div>
            <div class="row g-3" id="acadGrid"></div>`;

        document.getElementById("appRoot").innerHTML = html;

        function paintGrid(list) {
            document.getElementById("acadGrid").innerHTML = list.map((v) => `<div class="col-md-6 col-xl-4">${renderVideoPosterOrCard(v, { showHeroBtn: true })}</div>`).join("");
            window.NetflixYT.bindPageHandlers(allVideos);
            bindCommonVideoButtons();
        }
        paintGrid(allVideos.slice(0, 12));

        function applyFilters() {
            const q = (document.getElementById("acadSearchInput").value || "").toLowerCase();
            const tr = document.getElementById("acadTrackSelect").value;
            const st = document.getElementById("acadStateSelect").value;
            const filtered = allVideos.filter((v) => {
                if (tr !== "all" && v.track_slug !== tr) return false;
                if (q && !`${v.title} ${v.topic} ${v.channel_name}`.toLowerCase().includes(q)) return false;
                if (st === "bookmarked" && !getVideoState(v.id).bookmarked) return false;
                if (st === "completed" && !getVideoState(v.id).completed) return false;
                if (st === "playlist" && !v.is_playlist) return false;
                return true;
            });
            paintGrid(filtered);
        }

        document.getElementById("acadSearchInput").addEventListener("input", applyFilters);
        document.getElementById("acadTrackSelect").addEventListener("change", applyFilters);
        document.getElementById("acadStateSelect").addEventListener("change", applyFilters);

        document.getElementById("acadLiveApiBtn").addEventListener("click", async () => {
            const q = document.getElementById("acadSearchInput").value.trim() || "Microsoft Fabric DP-700";
            const apiKey = state.settings.youtubeApiKey;
            const statusEl = document.getElementById("acadApiStatus");
            if (!apiKey) {
                // Try optional serverless proxy /api/youtube/search if deployed on Vercel
                try {
                    const r = await fetch(`/api/youtube/search?q=${encodeURIComponent(q)}`);
                    if (r.ok) {
                        const d = await r.json();
                        if (d.items && d.items.length) {
                            statusEl.textContent = d.message;
                            paintGrid(d.items.map((x, i) => ({ ...x, id: 1000 + i, topic: q, difficulty: "Intermediate", published_date: x.published_date || "2026" })));
                            return;
                        }
                    }
                } catch (_) {}
                statusEl.innerHTML = `No YouTube API key saved. <a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/results?search_query=${encodeURIComponent(q)}">Search "${esc(q)}" directly on YouTube &rarr;</a>`;
                return;
            }
            try {
                const resp = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=6&q=${encodeURIComponent(q)}&key=${encodeURIComponent(apiKey)}`);
                const json = await resp.json();
                const items = (json.items || []).map((it, idx) => ({
                    id: Date.now() + idx,
                    track_slug: "data-engineering",
                    topic: q,
                    title: it.snippet.title,
                    channel_name: it.snippet.channelTitle,
                    channel_classification: "official",
                    youtube_id: it.id.videoId,
                    playlist_id: null,
                    is_playlist: false,
                    duration: "YouTube API",
                    published_date: (it.snippet.publishedAt || "").slice(0, 10),
                    difficulty: "Intermediate",
                    youtube_url: `https://www.youtube.com/watch?v=${it.id.videoId}`,
                    thumbnail_url: it.snippet.thumbnails?.high?.url || "",
                    embeddable: true,
                }));
                statusEl.textContent = `Loaded ${items.length} live results from YouTube Data API v3.`;
                paintGrid(items);
            } catch (err) {
                statusEl.textContent = `YouTube API error: ${err.message}`;
            }
        });
    }

    function renderRoadmap(weekFilter = 0) {
        const days = (DATA.roadmapDays || []).filter((d) => weekFilter === 0 || d.week_number === weekFilter);
        const target = Number(state.settings.dailyHoursTarget || 3.0);
        const html = `
            <div class="d-flex flex-wrap justify-content-between align-items-center mb-4">
                <div><span class="badge bg-primary-subtle text-primary-emphasis mb-1">DAILY STUDY PLANNER (${target} HOURS / DAY)</span><h1 class="h3 fw-bold mb-1">Personalized 35-Day Career Transformation Roadmap</h1></div>
                <a href="#settings" class="btn btn-sm btn-outline-secondary">Customize Daily Hours</a>
            </div>
            <ul class="nav nav-pills gap-2 mb-4">
                ${[0, 1, 2, 3, 4, 5].map((w) => `<li class="nav-item"><button type="button" class="nav-link roadmap-week-btn ${weekFilter === w ? "active" : ""}" data-week="${w}">${w === 0 ? "All 35 Days" : `Week ${w}`}</button></li>`).join("")}
            </ul>
            <div class="d-flex flex-column gap-3">${days.map((d) => {
                const rs = getRoadmapState(d.day_number, target);
                return `<div class="card academy-card p-3 p-lg-4 ${rs.completed ? "border-success" : ""}">
                    <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                        <div>
                            <div class="d-flex gap-2 mb-1"><span class="badge bg-primary">DAY ${d.day_number}</span><span class="badge bg-light text-dark border">${esc(d.week_title)}</span></div>
                            <h2 class="h5 fw-bold mb-1">${esc(d.title)}</h2>
                            <p class="small text-secondary mb-0">${esc(d.focus_summary)}</p>
                        </div>
                        <div class="d-flex align-items-center gap-2">
                            <input type="number" step="0.5" min="0" max="16" value="${rs.hours}" class="form-control form-control-sm roadmap-hours" data-day="${d.day_number}" style="width:80px">
                            <button type="button" class="btn btn-sm ${rs.completed ? "btn-success" : "btn-outline-success"} roadmap-toggle-btn" data-day="${d.day_number}">${rs.completed ? "Done" : "Complete"}</button>
                        </div>
                    </div>
                    <div class="row g-2 my-2">${(d.schedule_blocks || []).map((b) => `<div class="col-md-4"><div class="p-2 rounded border small"><div class="fw-semibold text-primary">${esc(b.duration)} &bull; ${esc(b.mode)}</div><div class="text-secondary">${esc(b.activity)}</div></div></div>`).join("")}</div>
                    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-2 border-top small">
                        <span><strong class="text-success">Deliverable:</strong> ${esc(d.deliverable)}</span>
                        <div class="d-flex gap-1">${(d.module_slugs || []).map((s) => `<a href="#module/${s}" class="btn btn-xs btn-outline-primary">${s}</a>`).join("")}</div>
                    </div>
                    <div class="mt-2 d-flex gap-2">
                        <input type="text" class="form-control form-control-sm roadmap-note" data-day="${d.day_number}" value="${esc(rs.notes)}" placeholder="Day ${d.day_number} reflection...">
                        <button type="button" class="btn btn-sm btn-outline-secondary roadmap-note-btn" data-day="${d.day_number}">Save</button>
                    </div>
                </div>`;
            }).join("")}</div>`;
        document.getElementById("appRoot").innerHTML = html;

        document.querySelectorAll(".roadmap-week-btn").forEach((b) => b.addEventListener("click", () => renderRoadmap(Number(b.dataset.week))));
        document.querySelectorAll(".roadmap-toggle-btn").forEach((b) => b.addEventListener("click", () => {
            const day = b.dataset.day;
            const cur = getRoadmapState(day, target);
            const hrs = Number(document.querySelector(`.roadmap-hours[data-day="${day}"]`)?.value || 0);
            state.roadmap[String(day)] = { ...cur, completed: !cur.completed, hours: !cur.completed && hrs === 0 ? target : hrs };
            saveState();
            renderRoadmap(weekFilter);
        }));
        document.querySelectorAll(".roadmap-note-btn").forEach((b) => b.addEventListener("click", () => {
            const day = b.dataset.day;
            const cur = getRoadmapState(day, target);
            state.roadmap[String(day)] = {
                ...cur,
                hours: Number(document.querySelector(`.roadmap-hours[data-day="${day}"]`)?.value || 0),
                notes: document.querySelector(`.roadmap-note[data-day="${day}"]`)?.value || "",
            };
            saveState();
            showToast(`Day ${day} notes saved.`, "success");
        }));
    }

    function renderCertifications(statusFilter = "all") {
        const certs = (DATA.certifications || []).filter((c) => statusFilter === "all" || c.status === statusFilter);
        const html = `
            <div class="mb-4"><span class="badge bg-warning-subtle text-warning-emphasis mb-1">VALIDATED 2025-2026 PORTFOLIO</span><h1 class="h3 fw-bold mb-1">Microsoft &amp; Databricks Certification Hub</h1></div>
            <div class="btn-group btn-group-sm mb-4">
                <button type="button" class="btn ${statusFilter === "all" ? "btn-primary" : "btn-outline-secondary"} cert-filter-btn" data-status="all">All Exams</button>
                <button type="button" class="btn ${statusFilter === "active" ? "btn-success" : "btn-outline-secondary"} cert-filter-btn" data-status="active">Active Only</button>
                <button type="button" class="btn ${statusFilter === "retired" ? "btn-secondary" : "btn-outline-secondary"} cert-filter-btn" data-status="retired">Retired / Historical</button>
            </div>
            <div class="row g-3">${certs.map((c) => {
                const skills = c.skills_measured || [];
                const saved = state.certSkills[c.code] || skills.map((s) => !!s.completed);
                const pct = getCertProgress(c);
                return `<div class="col-12"><div class="card academy-card p-4 ${c.status === "retired" ? "opacity-75" : ""}">
                    <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-3">
                        <div>
                            <div class="d-flex flex-wrap gap-2 mb-1">
                                <span class="badge bg-primary">${esc(c.code)}</span>
                                <span class="badge bg-light text-dark border">${esc(c.provider)} &bull; ${esc(c.role_level)}</span>
                                ${c.status === "active" ? '<span class="badge bg-success">ACTIVE</span>' : `<span class="badge bg-danger">RETIRED (${esc(c.retirement_date)})</span>${c.replacement_code ? `<span class="badge bg-warning text-dark">Replaced by &rarr; ${esc(c.replacement_code)}</span>` : ""}`}
                            </div>
                            <h2 class="h5 fw-bold mb-1">${esc(c.name)}</h2>
                            <p class="small text-secondary mb-0">${esc(c.status_note)}</p>
                        </div>
                        <div class="text-end" style="min-width:140px"><div class="h5 fw-bold mb-1">${pct}%</div><div class="progress" style="height:8px"><div class="progress-bar bg-warning" style="width:${pct}%"></div></div></div>
                    </div>
                    <div class="row g-3">
                        <div class="col-lg-6"><div class="p-3 rounded border h-100"><div class="small fw-bold text-primary mb-2">Skills Measured</div>${skills.map((s, si) => `
                            <div class="form-check small mb-1"><input class="form-check-input cert-skill-chk" type="checkbox" data-code="${esc(c.code)}" data-idx="${si}" ${saved[si] ? "checked" : ""}><label class="form-check-label">${esc(s.name)} <span class="badge bg-light text-dark border">${esc(s.weight)}</span></label></div>`).join("")}</div></div>
                        <div class="col-lg-6"><div class="p-3 rounded border h-100 d-flex flex-column gap-2">
                            <div class="d-flex flex-wrap gap-2">
                                <a href="${esc(c.official_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-primary">Official Exam</a>
                                <a href="${esc(c.study_guide_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-dark">Study Guide</a>
                                ${c.practice_assessment_url ? `<a href="${esc(c.practice_assessment_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-warning">Practice Assessment</a>` : ""}
                            </div>
                            ${(c.recommended_playlists || []).map((p) => `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="xsmall text-danger text-decoration-none"><i class="bi bi-youtube me-1"></i>${esc(p.title)} (${esc(p.channel)})</a>`).join("")}
                        </div></div>
                    </div>
                </div></div>`;
            }).join("")}</div>`;
        document.getElementById("appRoot").innerHTML = html;

        document.querySelectorAll(".cert-filter-btn").forEach((b) => b.addEventListener("click", () => renderCertifications(b.dataset.status)));
        document.querySelectorAll(".cert-skill-chk").forEach((chk) => chk.addEventListener("change", () => {
            const code = chk.dataset.code;
            const idx = Number(chk.dataset.idx);
            const cert = (DATA.certifications || []).find((x) => x.code === code);
            const arr = (state.certSkills[code] || (cert.skills_measured || []).map((s) => !!s.completed)).slice();
            arr[idx] = chk.checked;
            state.certSkills[code] = arr;
            saveState();
            renderCertifications(statusFilter);
        }));
    }

    function renderResources() {
        const resources = DATA.resources || [];
        const sources = (DATA.approvedSources || []).concat(state.extraSources || []);
        const html = `
            <div class="mb-4"><h1 class="h3 fw-bold mb-1">Official Learning Resource Discovery</h1><p class="text-secondary mb-0">Verified official documentation across Microsoft Learn, Databricks, Spark, Delta, OpenAI, Hugging Face, MCP &amp; FastAPI.</p></div>
            <div class="row g-3 mb-4">${resources.map((r) => {
                const bm = !!state.resBookmarks[String(r.id)];
                return `<div class="col-md-6"><div class="card academy-card p-3 h-100 d-flex flex-column">
                    <div class="d-flex justify-content-between mb-2"><div><span class="badge ${r.classification === "official" ? "bg-success" : "bg-info-subtle text-info-emphasis"}">${esc(r.classification)}</span> <span class="badge bg-light text-dark border">${esc(r.publisher)}</span></div><button type="button" class="btn btn-xs ${bm ? "btn-warning" : "btn-outline-warning"} res-bm-btn" data-id="${r.id}"><i class="bi bi-bookmark${bm ? "-fill" : ""}"></i></button></div>
                    <h2 class="h6 fw-bold mb-1"><a href="${esc(r.official_url)}" target="_blank" rel="noopener noreferrer" class="text-decoration-none">${esc(r.title)}</a></h2>
                    <p class="small text-secondary mb-2">${esc(r.description)}</p>
                    <div class="mt-auto pt-2 border-top d-flex justify-content-between align-items-center xsmall text-secondary"><span>${esc(r.topic)} &bull; ${esc(r.estimated_duration)}</span><a href="${esc(r.official_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-xs btn-outline-primary">Open</a></div>
                </div></div>`;
            }).join("")}</div>
            <div class="card academy-card p-4">
                <h2 class="h5 fw-bold mb-3">Approved Official Websites Registry (${sources.length})</h2>
                <form id="addSrcForm" class="row g-2 mb-3"><div class="col-md-4"><input id="srcName" class="form-control form-control-sm" placeholder="Source Name" required></div><div class="col-md-5"><input id="srcUrl" type="url" class="form-control form-control-sm" placeholder="https://..." required></div><div class="col-md-3"><button type="submit" class="btn btn-sm btn-success w-100">Add Approved Source</button></div></form>
                <div class="table-responsive"><table class="table table-sm mb-0"><thead><tr><th>Publisher</th><th>Category</th><th>Official URL</th></tr></thead><tbody>${sources.map((s) => `<tr><td class="small fw-semibold">${esc(s.name)}</td><td class="xsmall">${esc(s.category)}</td><td class="xsmall"><a href="${esc(s.base_url)}" target="_blank" rel="noopener noreferrer">${esc(s.base_url)}</a></td></tr>`).join("")}</tbody></table></div>
            </div>`;
        document.getElementById("appRoot").innerHTML = html;
        document.querySelectorAll(".res-bm-btn").forEach((b) => b.addEventListener("click", () => {
            state.resBookmarks[b.dataset.id] = !state.resBookmarks[b.dataset.id];
            saveState();
            renderResources();
        }));
        document.getElementById("addSrcForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            state.extraSources.push({ id: Date.now(), name: document.getElementById("srcName").value, base_url: document.getElementById("srcUrl").value, category: "Custom Official" });
            saveState();
            renderResources();
            showToast("Source added to registry.", "success");
        });
    }

    function renderArchitectureLab() {
        const fdeMods = (DATA.modules || []).filter((m) => m.track_slug === "forward-deployed-engineering" && m.fde_case_study?.business_problem);
        const adviceMap = {
            fabric_vs_dbx: "Choose Microsoft Fabric for unified Microsoft SaaS BI & Power BI Direct Lake. Choose Azure Databricks for heavy PySpark/ML, Photon speed & Unity Catalog. Combine zero-copy via OneLake Shortcuts.",
            rag_vs_finetune: "Use Permission-Aware Hybrid RAG (Azure AI Search BM25 + Vector + Semantic Reranker + Microsoft Foundry) whenever knowledge changes or Entra ACL enforcement is required.",
            agent_framework: "Expose tools once via Model Context Protocol (MCP), then use Semantic Kernel for .NET shops, Foundry Agent Service for managed Azure governance, or LangGraph for stateful HITL workflows.",
        };
        const html = `
            <div class="mb-4"><h1 class="h3 fw-bold mb-1">Enterprise Architecture Selection &amp; FDE Case Studies</h1><p class="text-secondary mb-0">Customer decision frameworks and FDE customer problem &rarr; working technical solution playbooks.</p></div>
            <div class="card academy-card p-4 mb-4">
                <label class="form-label small fw-bold">Interactive Enterprise Decision Selector</label>
                <select id="archSelect" class="form-select mb-3"><option value="fabric_vs_dbx">Microsoft Fabric vs Azure Databricks vs Synapse</option><option value="rag_vs_finetune">Enterprise RAG vs Fine-Tuning</option><option value="agent_framework">Agent Frameworks &amp; MCP Selection</option></select>
                <div id="archOut" class="p-3 rounded border bg-light small">${adviceMap.fabric_vs_dbx}</div>
            </div>
            <div class="row g-3">${fdeMods.map((m) => `<div class="col-lg-6"><div class="card academy-card p-4 h-100 border-success-subtle">
                <div class="d-flex justify-content-between mb-2"><span class="badge bg-success">FDE CASE STUDY</span><a href="#module/${m.slug}" class="btn btn-xs btn-outline-primary">Open Module</a></div>
                <h2 class="h5 fw-bold mb-1">${esc(m.fde_case_study.title)}</h2>
                <div class="xsmall text-primary mb-2">${esc(m.fde_case_study.customer_profile)}</div>
                <p class="small mb-2"><strong>Problem:</strong> ${esc(m.fde_case_study.business_problem)}</p>
                <p class="small mb-2"><strong>Working Solution:</strong> ${esc(m.fde_case_study.working_solution)}</p>
                <div class="alert alert-success py-2 px-3 xsmall mb-0 mt-auto"><strong>Outcome:</strong> ${esc(m.fde_case_study.outcome)}</div>
            </div></div>`).join("")}</div>`;
        document.getElementById("appRoot").innerHTML = html;
        document.getElementById("archSelect")?.addEventListener("change", (e) => {
            document.getElementById("archOut").textContent = adviceMap[e.target.value] || "";
        });
    }

    function renderSettings() {
        const html = `
            <div class="mb-4"><h1 class="h3 fw-bold mb-1">Academy Settings &amp; Progress Backup</h1></div>
            <div class="row g-4">
                <div class="col-lg-7"><div class="card academy-card p-4">
                    <form id="settingsForm" class="d-flex flex-column gap-3">
                        <div><label class="form-label small fw-semibold">Learner Name</label><input id="setLearnerName" class="form-control" value="${esc(state.settings.learnerName)}"></div>
                        <div><label class="form-label small fw-semibold">Daily Target Hours</label><input id="setDailyHours" type="number" step="0.5" min="0.5" max="12" class="form-control" value="${state.settings.dailyHoursTarget}"></div>
                        <div><label class="form-label small fw-semibold">YouTube Data API v3 Key (Optional)</label><input id="setYtKey" type="password" class="form-control" value="${esc(state.settings.youtubeApiKey)}" placeholder="AIza..."></div>
                        <button type="submit" class="btn btn-primary align-self-start">Save Settings</button>
                    </form>
                </div></div>
                <div class="col-lg-5"><div class="card academy-card p-4">
                    <h2 class="h5 fw-bold mb-2">Backup &amp; Reset</h2>
                    <div class="d-flex flex-wrap gap-2">
                        <button type="button" class="btn btn-outline-primary btn-sm" id="exportJsonBtn">Download Progress JSON</button>
                        <button type="button" class="btn btn-outline-danger btn-sm" id="resetProgressBtn">Reset Local Progress</button>
                    </div>
                </div></div>
            </div>`;
        document.getElementById("appRoot").innerHTML = html;
        document.getElementById("settingsForm")?.addEventListener("submit", (e) => {
            e.preventDefault();
            state.settings.learnerName = document.getElementById("setLearnerName").value || "Principal .NET & Azure Architect";
            state.settings.dailyHoursTarget = Number(document.getElementById("setDailyHours").value || 3.0);
            state.settings.youtubeApiKey = document.getElementById("setYtKey").value.trim();
            saveState();
            document.getElementById("headerLearnerName").textContent = state.settings.learnerName;
            showToast("Settings saved to browser storage.", "success");
        });
        document.getElementById("exportJsonBtn")?.addEventListener("click", () => {
            const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = "academy-progress.json";
            a.click();
        });
        document.getElementById("resetProgressBtn")?.addEventListener("click", () => {
            localStorage.removeItem(STORAGE_KEY);
            state = loadState();
            renderSettings();
            showToast("Progress reset.", "info");
        });
    }

    function bindCommonVideoButtons() {
        document.querySelectorAll(".video-complete-btn").forEach((b) => {
            b.addEventListener("click", () => {
                const id = b.dataset.videoId;
                const cur = getVideoState(id);
                const next = !cur.completed;
                window.AcademyStore.setVideoProgress(Number(id), next ? 100 : 0, 0, next);
                b.className = `btn btn-xs ${next ? "btn-success" : "btn-outline-success"} flex-grow-1 video-complete-btn`;
                showToast(next ? "Video marked completed." : "Video unmarked.", "success");
            });
        });
        document.querySelectorAll(".video-bookmark-btn").forEach((b) => {
            b.addEventListener("click", () => {
                const id = String(b.dataset.videoId);
                const cur = getVideoState(id);
                const next = !cur.bookmarked;
                state.videos[id] = { ...cur, bookmarked: next };
                saveState();
                b.className = `btn btn-xs ${next ? "btn-warning" : "btn-outline-warning"} video-bookmark-btn`;
                b.innerHTML = `<i class="bi bi-bookmark${next ? "-fill" : ""}"></i>`;
                showToast(next ? "Video bookmarked!" : "Bookmark removed.", "info");
            });
        });
    }

    function route() {
        const rawHash = (window.location.hash || "#dashboard").replace(/^#/, "");
        const [section, param] = rawHash.split("/");
        document.querySelectorAll("#mainNavPills .nav-link").forEach((el) => {
            el.classList.toggle("active", el.dataset.nav === section || (section === "module" && el.dataset.nav === "tracks"));
        });
        document.getElementById("headerLearnerName").textContent = state.settings.learnerName || "Principal .NET & Azure Architect";

        if (section === "tracks") renderTracks(param || "all");
        else if (section === "module" && param) renderModuleDetail(param);
        else if (section === "academy") renderAcademy();
        else if (section === "roadmap") renderRoadmap(0);
        else if (section === "certifications") renderCertifications("all");
        else if (section === "resources") renderResources();
        else if (section === "architecture-lab") renderArchitectureLab();
        else if (section === "settings") renderSettings();
        else renderDashboard();

        window.scrollTo({ top: 0, behavior: "instant" });
    }

    window.addEventListener("hashchange", route);
    document.addEventListener("DOMContentLoaded", route);
})();
