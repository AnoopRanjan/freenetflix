/* Netflix-Inspired Flowable YouTube Streaming Player (Pure JS + YouTube IFrame API + localStorage) */

window.NetflixYT = (function () {
    let ytApiReady = false;
    let modalPlayer = null;
    let modalPollTimer = null;
    let activeModalVideoId = null;
    let heroQueueIdx = 0;
    const inlinePlayers = {};
    const inlinePollers = {};

    window.onYouTubeIframeAPIReady = function () {
        ytApiReady = true;
        attachAllInlinePlayers();
    };

    function buildEmbedUrl(youtubeId, playlistId, autoplay = 0) {
        if (youtubeId) {
            const listPart = playlistId ? `&list=${encodeURIComponent(playlistId)}` : "";
            return `https://www.youtube.com/embed/${encodeURIComponent(youtubeId)}?rel=0&modestbranding=1&enablejsapi=1&autoplay=${autoplay}${listPart}`;
        }
        if (playlistId) {
            return `https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(playlistId)}&rel=0&enablejsapi=1&autoplay=${autoplay}`;
        }
        return "";
    }

    function createIframeHtml(iframeId, src, title, videoDbId = "") {
        return `
            <iframe
                id="${iframeId}"
                class="yt-stream-frame inline-yt-iframe"
                data-video-db-id="${videoDbId}"
                src="${src}"
                title="${(title || "Official YouTube Video").replace(/"/g, "&quot;")}"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
            ></iframe>`;
    }

    function attachSinglePlayer(iframeEl) {
        if (!ytApiReady || typeof YT === "undefined" || !YT.Player || !iframeEl || !iframeEl.id) return;
        const videoDbId = iframeEl.dataset.videoDbId;
        if (!videoDbId || inlinePlayers[iframeEl.id]) return;
        try {
            inlinePlayers[iframeEl.id] = new YT.Player(iframeEl.id, {
                events: {
                    onStateChange: (ev) => {
                        if (ev.data === YT.PlayerState.PLAYING) {
                            clearInterval(inlinePollers[iframeEl.id]);
                            inlinePollers[iframeEl.id] = setInterval(() => {
                                const p = inlinePlayers[iframeEl.id];
                                if (!p || typeof p.getDuration !== "function") return;
                                const dur = p.getDuration();
                                const cur = p.getCurrentTime();
                                if (dur > 0 && window.AcademyStore) {
                                    const pct = Math.min(100, Math.round((cur / dur) * 100));
                                    window.AcademyStore.setVideoProgress(Number(videoDbId), pct, cur);
                                }
                            }, 5000);
                        } else if (ev.data === YT.PlayerState.ENDED) {
                            clearInterval(inlinePollers[iframeEl.id]);
                            if (window.AcademyStore) {
                                window.AcademyStore.setVideoProgress(Number(videoDbId), 100, 0, true);
                            }
                        } else if (ev.data === YT.PlayerState.PAUSED) {
                            clearInterval(inlinePollers[iframeEl.id]);
                        }
                    },
                    onError: () => {
                        const fb = document.getElementById(`inlineFallback-${videoDbId}`);
                        if (fb) fb.classList.remove("d-none");
                    },
                },
            });
        } catch (_) {}
    }

    function attachAllInlinePlayers() {
        document.querySelectorAll(".inline-yt-iframe").forEach(attachSinglePlayer);
    }

    function activateCardStream(stageEl) {
        if (!stageEl) return;
        const videoId = stageEl.dataset.videoId;
        const youtubeId = stageEl.dataset.youtubeId;
        const playlistId = stageEl.dataset.playlistId;
        const title = stageEl.dataset.title || "Official Video";
        const src = buildEmbedUrl(youtubeId, playlistId, 1);
        if (!src) return;
        const iframeId = `ytCardFrame-${videoId}-${Date.now()}`;
        stageEl.innerHTML = createIframeHtml(iframeId, src, title, videoId);
        const iframeEl = document.getElementById(iframeId);
        attachSinglePlayer(iframeEl);
    }

    function loadIntoHero(videoObj) {
        const heroWrapper = document.getElementById("heroStageWrapper");
        const heroTitle = document.getElementById("heroVideoTitle");
        const heroMeta = document.getElementById("heroVideoMeta");
        const heroExt = document.getElementById("heroYtExternalLink");
        const heroChan = document.getElementById("heroVideoChannel");
        if (!heroWrapper || !videoObj) return;

        const src = buildEmbedUrl(videoObj.youtube_id, videoObj.playlist_id, 1);
        heroWrapper.innerHTML = createIframeHtml(`heroStreamIframe-${Date.now()}`, src, videoObj.title, videoObj.id);
        if (heroTitle) heroTitle.textContent = videoObj.title;
        if (heroChan) heroChan.textContent = videoObj.channel_name;
        if (heroMeta) heroMeta.textContent = `${videoObj.topic} • ${videoObj.difficulty}`;
        if (heroExt) heroExt.href = videoObj.youtube_url;
        attachAllInlinePlayers();
        heroWrapper.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    function openTheaterModal(videoObj) {
        const modalEl = document.getElementById("videoPlayerModal");
        if (!modalEl || !videoObj) return;
        const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);

        activeModalVideoId = Number(videoObj.id);
        const prog = window.AcademyStore ? window.AcademyStore.getVideoState(activeModalVideoId) : { progress: 0 };

        document.getElementById("modalVideoTitle").textContent = videoObj.title;
        document.getElementById("modalVideoMeta").textContent = `${videoObj.channel_name} • ${videoObj.duration}`;
        document.getElementById("modalExternalYtBtn").href = videoObj.youtube_url;
        document.getElementById("modalFallbackLink").href = videoObj.youtube_url;
        document.getElementById("modalWatchBar").style.width = `${prog.progress}%`;
        document.getElementById("modalWatchPct").textContent = `${prog.progress}%`;

        const wrapper = document.getElementById("modalPlayerWrapper");
        const fallback = document.getElementById("modalEmbedFallback");
        const src = buildEmbedUrl(videoObj.youtube_id, videoObj.playlist_id, 1);

        if (videoObj.embeddable === false || !src) {
            wrapper.classList.add("d-none");
            fallback.classList.remove("d-none");
        } else {
            fallback.classList.add("d-none");
            wrapper.classList.remove("d-none");
            wrapper.innerHTML = createIframeHtml("modalYtIframe", src, videoObj.title, activeModalVideoId);
        }

        bsModal.show();

        if (ytApiReady && typeof YT !== "undefined" && YT.Player && src) {
            try {
                modalPlayer = new YT.Player("modalYtIframe", {
                    events: {
                        onStateChange: (ev) => {
                            if (ev.data === YT.PlayerState.PLAYING) {
                                clearInterval(modalPollTimer);
                                modalPollTimer = setInterval(() => {
                                    if (!modalPlayer || typeof modalPlayer.getDuration !== "function") return;
                                    const dur = modalPlayer.getDuration();
                                    const cur = modalPlayer.getCurrentTime();
                                    if (dur > 0 && window.AcademyStore) {
                                        const pct = Math.min(100, Math.round((cur / dur) * 100));
                                        document.getElementById("modalWatchBar").style.width = `${pct}%`;
                                        document.getElementById("modalWatchPct").textContent = `${pct}%`;
                                        window.AcademyStore.setVideoProgress(activeModalVideoId, pct, cur);
                                    }
                                }, 5000);
                            } else if (ev.data === YT.PlayerState.ENDED) {
                                clearInterval(modalPollTimer);
                                document.getElementById("modalWatchBar").style.width = "100%";
                                document.getElementById("modalWatchPct").textContent = "100%";
                                if (window.AcademyStore) {
                                    window.AcademyStore.setVideoProgress(activeModalVideoId, 100, 0, true);
                                }
                            }
                        },
                        onError: () => {
                            wrapper.classList.add("d-none");
                            fallback.classList.remove("d-none");
                        },
                    },
                });
            } catch (_) {}
        }
    }

    function bindModalControls() {
        const modalEl = document.getElementById("videoPlayerModal");
        if (!modalEl || modalEl.dataset.bound === "1") return;
        modalEl.dataset.bound = "1";

        document.getElementById("modalMarkCompleteBtn")?.addEventListener("click", () => {
            if (!activeModalVideoId || !window.AcademyStore) return;
            document.getElementById("modalWatchBar").style.width = "100%";
            document.getElementById("modalWatchPct").textContent = "100%";
            window.AcademyStore.setVideoProgress(activeModalVideoId, 100, 0, true);
        });

        document.getElementById("modalNextStreamBtn")?.addEventListener("click", () => {
            const videos = window.AcademyStore ? window.AcademyStore.getAllVideos() : [];
            if (!videos.length) return;
            const idx = videos.findIndex((v) => Number(v.id) === activeModalVideoId);
            const next = videos[(idx + 1) % videos.length];
            openTheaterModal(next);
        });

        modalEl.addEventListener("hidden.bs.modal", () => {
            clearInterval(modalPollTimer);
            const wrapper = document.getElementById("modalPlayerWrapper");
            if (wrapper) wrapper.innerHTML = "";
            modalPlayer = null;
        });
    }

    function bindPageHandlers(videosPool) {
        bindModalControls();
        attachAllInlinePlayers();

        document.querySelectorAll(".row-scroll-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const track = document.getElementById(btn.dataset.target);
                if (!track) return;
                const dir = parseInt(btn.dataset.dir || "1", 10);
                track.scrollBy({ left: dir * 380, behavior: "smooth" });
            });
        });

        document.querySelectorAll(".netflix-play-overlay").forEach((btn) => {
            btn.addEventListener("click", () => {
                const stage = btn.closest(".video-stage-box");
                activateCardStream(stage);
            });
        });

        document.querySelectorAll(".stream-in-hero-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const vidId = Number(btn.dataset.videoId);
                const found = videosPool.find((v) => Number(v.id) === vidId);
                if (found) loadIntoHero(found);
            });
        });

        document.getElementById("heroNextStreamBtn")?.addEventListener("click", () => {
            if (!videosPool.length) return;
            heroQueueIdx = (heroQueueIdx + 1) % videosPool.length;
            loadIntoHero(videosPool[heroQueueIdx]);
        });

        document.querySelectorAll(".open-player-modal-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const vidId = Number(btn.dataset.videoId);
                const found = videosPool.find((v) => Number(v.id) === vidId);
                if (found) openTheaterModal(found);
            });
        });
    }

    return {
        buildEmbedUrl,
        createIframeHtml,
        bindPageHandlers,
        openTheaterModal,
        loadIntoHero,
    };
})();
