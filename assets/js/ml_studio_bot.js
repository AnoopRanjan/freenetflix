/* Pure JavaScript Proxy ML Studio RAG Live Chat Bot (TF-IDF + Cosine Vector Retrieval) */

(function () {
    const STOPWORDS = new Set([
        "a", "an", "the", "is", "are", "was", "were", "in", "on", "at", "to", "for",
        "of", "and", "or", "with", "how", "what", "which", "when", "why", "can", "i",
        "me", "my", "we", "you", "do", "does", "about", "tell", "explain", "please",
    ]);

    function escapeHtml(text) {
        const div = document.createElement("div");
        div.textContent = text || "";
        return div.innerHTML;
    }

    function formatMarkdown(text) {
        return escapeHtml(text)
            .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
            .replace(/\n\n/g, "<br><br>")
            .replace(/\n/g, "<br>");
    }

    function tokenize(text) {
        const matches = (text || "").toLowerCase().match(/[a-z0-9][a-z0-9\-\+\.#/]*/g) || [];
        return matches.filter((t) => !STOPWORDS.has(t) && t.length > 1);
    }

    function buildCorpus() {
        const data = window.ACADEMY_DATA || {};
        const docs = [];

        (data.mlStudioKnowledge || []).forEach((entry) => {
            docs.push({
                id: entry.id,
                category: entry.category,
                title: entry.title,
                content: entry.answer,
                searchText: `${entry.title} ${entry.category} ${(entry.keywords || []).join(" ")} ${entry.answer}`,
                url: entry.url || "#dashboard",
                source: entry.source || "Proxy ML Studio JSON",
                videoObj: null,
            });
        });

        (data.modules || []).forEach((mod) => {
            docs.push({
                id: `mod_${mod.slug}`,
                category: "Curriculum Module",
                title: mod.title,
                content: `${mod.subtitle}. ${(mod.architect_bridge || "").slice(0, 260)}`,
                searchText: `${mod.title} ${mod.subtitle} ${(mod.topics || []).join(" ")} ${mod.architect_bridge || ""}`,
                url: `#module/${mod.slug}`,
                source: "Academy Curriculum Module",
                videoObj: null,
            });
        });

        (data.videos || []).forEach((vid) => {
            docs.push({
                id: `vid_${vid.id}`,
                category: "Official YouTube Video",
                title: `${vid.title} (${vid.channel_name})`,
                content: `Official ${vid.channel_name} video for ${vid.topic}. ${(vid.learning_objectives || []).join("; ")}`,
                searchText: `${vid.title} ${vid.topic} ${vid.channel_name} ${(vid.learning_objectives || []).join(" ")}`,
                url: `#academy`,
                source: `Official Channel: ${vid.channel_name}`,
                videoObj: vid,
            });
        });

        (data.certifications || []).forEach((cert) => {
            docs.push({
                id: `cert_${cert.code}`,
                category: "Certification",
                title: `${cert.code}: ${cert.name} [${String(cert.status || "").toUpperCase()}]`,
                content: cert.status_note || "",
                searchText: `${cert.code} ${cert.name} ${cert.status} ${cert.replacement_code || ""} ${cert.status_note || ""}`,
                url: `#certifications`,
                source: `${cert.provider} Certification`,
                videoObj: null,
            });
        });

        (data.roadmapDays || []).forEach((day) => {
            docs.push({
                id: `day_${day.day_number}`,
                category: "35-Day Roadmap",
                title: `Day ${day.day_number}: ${day.title}`,
                content: `${day.week_title}. ${day.focus_summary} Deliverable: ${day.deliverable}`,
                searchText: `day ${day.day_number} ${day.week_title} ${day.title} ${day.focus_summary} ${day.deliverable}`,
                url: `#roadmap`,
                source: "35-Day Transformation Roadmap",
                videoObj: null,
            });
        });

        return docs;
    }

    function retrieveTopK(query, docs, k = 4) {
        const qTokens = tokenize(query);
        if (!qTokens.length || !docs.length) {
            return docs.slice(0, k).map((d) => ({ doc: d, score: 0.5 }));
        }

        const docTokensList = docs.map((d) => tokenize(d.searchText));
        const vocab = new Map();
        docTokensList.concat([qTokens]).forEach((toks) => {
            toks.forEach((t) => {
                if (!vocab.has(t)) vocab.set(t, vocab.size);
            });
        });

        const nDocs = docs.length;
        const df = new Float64Array(vocab.size);
        docTokensList.forEach((toks) => {
            new Set(toks).forEach((t) => {
                df[vocab.get(t)] += 1;
            });
        });
        const idf = new Float64Array(vocab.size);
        for (let i = 0; i < vocab.size; i++) {
            idf[i] = Math.log((nDocs + 1) / (df[i] + 1)) + 1;
        }

        function vectorize(toks) {
            const vec = new Float64Array(vocab.size);
            if (!toks.length) return vec;
            toks.forEach((t) => {
                vec[vocab.get(t)] += 1;
            });
            let normSq = 0;
            for (let i = 0; i < vocab.size; i++) {
                if (vec[i] > 0) {
                    vec[i] = (vec[i] / toks.length) * idf[i];
                    normSq += vec[i] * vec[i];
                }
            }
            const norm = Math.sqrt(normSq);
            if (norm > 0) {
                for (let i = 0; i < vocab.size; i++) vec[i] /= norm;
            }
            return vec;
        }

        const qVec = vectorize(qTokens);
        const qLower = query.toLowerCase();

        const scored = docs.map((doc, idx) => {
            const dVec = vectorize(docTokensList[idx]);
            let sim = 0;
            for (let i = 0; i < vocab.size; i++) {
                if (qVec[i] > 0 && dVec[i] > 0) sim += qVec[i] * dVec[i];
            }
            if (!doc.id.startsWith("vid_") && !doc.id.startsWith("day_") && sim > 0.05) sim += 0.12;
            if (qTokens.some((t) => doc.title.toLowerCase().includes(t))) sim += 0.15;
            if (doc.category === "Certification" && ["dp-", "ai-", "az-", "pl-300", "gh-300", "retired", "cert"].some((c) => qLower.includes(c))) {
                sim += 0.18;
            }
            return { doc, score: Math.min(0.99, sim) };
        });

        scored.sort((a, b) => b.score - a.score);
        return scored.slice(0, k);
    }

    function queryLocalRag(message) {
        const docs = buildCorpus();
        const top = retrieveTopK(message, docs, 5);
        let relevant = top.filter((x) => x.score >= 0.08);
        if (!relevant.length) relevant = top.slice(0, 2);

        const primary = relevant[0];
        const parts = [`**${primary.doc.title}**\n\n${primary.doc.content}`];
        relevant.slice(1, 3).forEach((item) => {
            if (item.doc.id !== primary.doc.id && item.doc.category !== "Official YouTube Video") {
                parts.push(`**Related (${item.doc.category}):** ${item.doc.title} — ${item.doc.content}`);
            }
        });

        const videoDocs = docs.filter((d) => d.category === "Official YouTube Video");
        const topVideos = retrieveTopK(message, videoDocs, 2)
            .filter((x) => x.score > 0.05 && x.doc.videoObj)
            .map((x) => x.doc.videoObj);

        return {
            reply: parts.join("\n\n"),
            confidence: Number(Math.min(0.98, Math.max(0.45, primary.score)).toFixed(2)),
            citations: relevant.slice(0, 4).map((x) => ({
                title: x.doc.title,
                category: x.doc.category,
                source: x.doc.source,
                url: x.doc.url,
            })),
            recommended_videos: topVideos,
        };
    }

    document.addEventListener("DOMContentLoaded", () => {
        const toggleBtn = document.getElementById("mlBotToggleBtn");
        const headerOpenBtn = document.getElementById("openMlBotHeaderBtn");
        const closeBtn = document.getElementById("mlBotCloseBtn");
        const botWindow = document.getElementById("mlBotWindow");
        const messagesBox = document.getElementById("mlBotMessages");
        const form = document.getElementById("mlBotForm");
        const input = document.getElementById("mlBotInput");
        const sendBtn = document.getElementById("mlBotSendBtn");

        if (!botWindow || !messagesBox || !form || !input) return;

        function openBot() {
            botWindow.classList.remove("d-none");
            toggleBtn?.classList.add("d-none");
            input.focus();
        }

        function closeBot() {
            botWindow.classList.add("d-none");
            toggleBtn?.classList.remove("d-none");
        }

        toggleBtn?.addEventListener("click", openBot);
        headerOpenBtn?.addEventListener("click", openBot);
        closeBtn?.addEventListener("click", closeBot);

        function appendUserMessage(text) {
            const el = document.createElement("div");
            el.className = "ml-msg ml-msg-user small mb-2";
            el.textContent = text;
            messagesBox.appendChild(el);
            messagesBox.scrollTop = messagesBox.scrollHeight;
        }

        function appendTypingIndicator() {
            const el = document.createElement("div");
            el.className = "ml-msg ml-msg-bot small mb-2";
            el.innerHTML = `
                <div class="xsmall fw-bold text-primary mb-1">Proxy ML Studio RAG &bull; Retrieving...</div>
                <div class="ml-typing-dots"><span></span><span></span><span></span></div>`;
            messagesBox.appendChild(el);
            messagesBox.scrollTop = messagesBox.scrollHeight;
            return el;
        }

        function appendBotResponse(data) {
            const el = document.createElement("div");
            el.className = "ml-msg ml-msg-bot small mb-2";

            const header = document.createElement("div");
            header.className = "d-flex justify-content-between align-items-center xsmall mb-1";
            header.innerHTML = `<span class="fw-bold text-primary">Proxy ML Studio RAG</span><span class="badge bg-success-subtle text-success-emphasis">Confidence ${Math.round((data.confidence || 0.85) * 100)}%</span>`;

            const body = document.createElement("div");
            body.className = "small";
            el.appendChild(header);
            el.appendChild(body);
            messagesBox.appendChild(el);

            const words = formatMarkdown(data.reply || "").split(" ");
            let idx = 0;

            function step() {
                const end = Math.min(words.length, idx + 7);
                body.innerHTML = words.slice(0, end).join(" ");
                idx = end;
                messagesBox.scrollTop = messagesBox.scrollHeight;
                if (idx < words.length) {
                    setTimeout(step, 20);
                } else {
                    appendExtras(el, data);
                }
            }
            step();
        }

        function appendExtras(container, data) {
            if (data.citations && data.citations.length) {
                const citWrap = document.createElement("div");
                citWrap.className = "mt-2 pt-2 border-top d-flex flex-wrap gap-1";
                data.citations.forEach((c) => {
                    const isExt = c.url && c.url.startsWith("http");
                    const attr = isExt ? 'target="_blank" rel="noopener noreferrer"' : "";
                    citWrap.innerHTML += `<a href="${c.url}" ${attr} class="badge bg-light text-primary border text-decoration-none xsmall"><i class="bi bi-link-45deg"></i>${escapeHtml(c.title.slice(0, 34))}</a>`;
                });
                container.appendChild(citWrap);
            }
            if (data.recommended_videos && data.recommended_videos.length) {
                const vidWrap = document.createElement("div");
                vidWrap.className = "mt-2 pt-2 border-top";
                vidWrap.innerHTML = `<div class="xsmall fw-bold text-danger mb-1"><i class="bi bi-youtube me-1"></i>Official Videos Found:</div>`;
                data.recommended_videos.forEach((v) => {
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "btn btn-link p-0 text-start d-block xsmall text-decoration-none text-dark mb-1";
                    btn.innerHTML = `<i class="bi bi-play-circle-fill text-danger me-1"></i>${escapeHtml(v.title)}`;
                    btn.addEventListener("click", () => {
                        if (window.NetflixYT) window.NetflixYT.openTheaterModal(v);
                    });
                    vidWrap.appendChild(btn);
                });
                container.appendChild(vidWrap);
            }
            messagesBox.scrollTop = messagesBox.scrollHeight;
        }

        async function handleMessage(text) {
            const clean = (text || "").trim();
            if (!clean) return;
            appendUserMessage(clean);
            input.value = "";
            if (sendBtn) sendBtn.disabled = true;
            const typing = appendTypingIndicator();

            // Pure JS client-side RAG responds directly; also stays compatible if optional /api/ml-studio-chat is deployed
            setTimeout(() => {
                const data = queryLocalRag(clean);
                typing.remove();
                appendBotResponse(data);
                if (sendBtn) sendBtn.disabled = false;
            }, 220);
        }

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            handleMessage(input.value);
        });

        document.querySelectorAll(".ml-quick-prompt").forEach((btn) => {
            btn.addEventListener("click", () => {
                openBot();
                handleMessage(btn.dataset.prompt || btn.textContent);
            });
        });
    });
})();
