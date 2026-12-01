const ARYA_CONFIG = {
  images: {
    avatar: "assets/avatar.jpg",
    hero: "assets/hero.jpg"
  },
  bio: "Hey Cuties! Catch me playing horror games, story-driven bangers, and top-tier ragebaiting live on YouTube and Kick.",
  roles: [
    "Variety Gamer & Streamer",
    "Live on YouTube & Kick",
    "Home of the Cuties"
  ],
  socials: [
    {
      name: "YouTube",
      handle: "@Aryaa_San",
      url: "https://www.youtube.com/@Aryaa_San",
      badge: "YT",
      styleClass: "social-yt"
    },
    {
      name: "Kick",
      handle: "kick.com/arya-san",
      url: "https://kick.com/arya-san",
      badge: "K",
      styleClass: "social-kick"
    },
    {
      name: "Discord",
      handle: "Join the Cuties Server",
      url: "https://discord.com/invite/WVPDdv8UPg",
      badge: "DC",
      styleClass: "social-discord"
    },
    {
      name: "Instagram",
      handle: "@__aryasan__",
      url: "https://www.instagram.com/__aryasan__?igsh=MW5hNHR0ZGVxdjdncA%3D%3D",
      badge: "IG",
      styleClass: "social-insta"
    }
  ],
  playlists: [
    {
      game: "Batman: Arkham Knight",
      platform: "youtube",
      url: "https://youtube.com/playlist?list=PLShSMYaIwFXI&si=MuRQi9L9txVKJzqq",
      videoId: "60x68LQU_Vo"
    },
    {
      game: "Marvel's Spider-Man Remastered",
      platform: "youtube",
      url: "https://youtube.com/playlist?list=PLVt7WMupfPb0&si=Ee5DiaZxQq_4ytm4",
      videoId: "9w7PN8J2SB0"
    },
    {
      game: "Outlast",
      platform: "youtube",
      url: "https://youtube.com/playlist?list=PLtP4ZvmFIv_VIuPOVKyrXog53Sp0oZnvo&si=Z_DwV6-Q2VOHrnzz",
      videoId: "xlzF3LrrSpE"
    },
    {
      game: "Resident Evil 4",
      platform: "youtube",
      url: "https://youtube.com/playlist?list=PLtP4ZvmFIv_XAyM3LQubeCloMmRRo3TzL&si=GM7QVWgoCeGHnPgs",
      videoId: "U1W4Mrw8kbo"
    },
    {
      game: "Resident Evil 7: Biohazard",
      platform: "youtube",
      url: "https://youtube.com/playlist?list=PLtP4ZvmFIv_UInxY1CL_mWZgwyd6QiOBT&si=DWhmY9SkRSZlCLaj",
      videoId: "XCkDmxsfL7Y"
    },
    {
      game: "Ghost of Yotei",
      platform: "youtube",
      url: "https://youtube.com/playlist?list=PLtP4ZvmFIv_X6yRooGaUkrKz5KT6AZWyM&si=fES529IJVhVsDpSl",
      videoId: "CrhCwDirAmQ"
    },
    {
      game: "Far Cry 3",
      platform: "youtube",
      url: "https://youtube.com/playlist?list=PLtP4ZvmFIv_X38s-4lsNaB6T7zTKlkkNr&si=RuPlTQ5kd6rLu_Ba",
      videoId: "44Yu20LXQHo"
    },
    {
      game: "God of War 3",
      platform: "youtube",
      url: "https://youtube.com/playlist?list=PLtP4ZvmFIv_VDYLR0ifOzVPTsnIbVXwky&si=aTLZEo9wSj3i92hZ",
      videoId: "LfJphEVBQWg"
    },
    {
      game: "GTA 6",
      platform: "kick",
      url: "https://kick.com/arya-san/videos/01a20d0d-01f0-72c5-99f3-16fb27dc5ff3",
      thumb: ""
    }
  ]
};

const navAvatarImg = document.getElementById("nav-avatar-img");
const heroPortraitImg = document.getElementById("hero-portrait-img");
const heroBio = document.getElementById("hero-bio");
const ctaYoutube = document.getElementById("cta-youtube");
const ctaKick = document.getElementById("cta-kick");
const moreYtLink = document.getElementById("more-yt-link");
const moreKickLink = document.getElementById("more-kick-link");
const socialsGrid = document.getElementById("socials-grid");
const playlistsGrid = document.getElementById("playlists-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const shareBtn = document.getElementById("nav-share-btn");
const toast = document.getElementById("toast");
const footerYear = document.getElementById("footer-year");
const thumbReport = {};

navAvatarImg.src = ARYA_CONFIG.images.avatar;
heroPortraitImg.src = ARYA_CONFIG.images.hero;
heroBio.textContent = ARYA_CONFIG.bio;
ctaYoutube.href = ARYA_CONFIG.socials[0].url;
ctaKick.href = ARYA_CONFIG.socials[1].url;
moreYtLink.href = ARYA_CONFIG.socials[0].url;
moreKickLink.href = ARYA_CONFIG.socials[1].url;
footerYear.textContent = new Date().getFullYear();

function getThumbUrls(item) {
  if (item.videoId) {
    return {
      primary: `https://i.ytimg.com/vi/${item.videoId}/maxresdefault.jpg`,
      fallback: `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`
    };
  }
  return {
    primary: item.thumb || "",
    fallback: ""
  };
}

function logThumbStatus(game, platform, status) {
  thumbReport[game] = {
    Platform: platform.toUpperCase(),
    Thumbnail: status
  };
}

function handleThumbLoad(img, game, platform, fallbackUrl) {
  if (img.naturalWidth <= 120) {
    if (fallbackUrl && !img.dataset.triedFallback) {
      img.dataset.triedFallback = "1";
      img.src = fallbackUrl;
      return;
    }
    img.style.display = "none";
    logThumbStatus(game, platform, "Shiny Play Placeholder");
    return;
  }
  logThumbStatus(game, platform, "Real Thumbnail Loaded");
}

function handleThumbError(img, game, platform, fallbackUrl) {
  if (fallbackUrl && !img.dataset.triedFallback) {
    img.dataset.triedFallback = "1";
    img.src = fallbackUrl;
    return;
  }
  img.style.display = "none";
  logThumbStatus(game, platform, "Shiny Play Placeholder");
}

function renderSocials() {
  socialsGrid.innerHTML = ARYA_CONFIG.socials.map((item) => `
    <a class="social-card glass ${item.styleClass}" href="${item.url}" target="_blank" rel="noopener noreferrer">
      <div class="social-left">
        <div class="social-icon">${item.badge}</div>
        <div>
          <div class="social-name">${item.name}</div>
          <div class="social-sub">${item.handle}</div>
        </div>
      </div>
      <span class="social-arrow">&rarr;</span>
    </a>
  `).join("");
}

function renderPlaylists(filter) {
  const list = filter === "both"
    ? ARYA_CONFIG.playlists
    : ARYA_CONFIG.playlists.filter((item) => item.platform === filter);

  playlistsGrid.innerHTML = list.map((item) => {
    const isKick = item.platform === "kick";
    const cardTitle = isKick ? item.game : `I Played ${item.game}`;
    const platformClass = isKick ? "platform-kick" : "platform-yt";
    const platformLabel = isKick ? "KICK" : "YOUTUBE";
    const showcaseLabel = isKick ? "Stream Showcase" : "Playlist Showcase";
    const fallbackBadge = isKick ? "WATCH STREAM" : "WATCH PLAYLIST";
    const barClass = isKick ? "kick" : "yt";
    const thumbs = getThumbUrls(item);
    const safeGame = item.game.replace(/"/g, "&quot;");

    if (!thumbs.primary) {
      logThumbStatus(item.game, item.platform, "Shiny Play Placeholder");
    }

    const imgTag = thumbs.primary
      ? `<img src="${thumbs.primary}" alt="${cardTitle}" loading="lazy" onload="handleThumbLoad(this, '${safeGame}', '${item.platform}', '${thumbs.fallback}')" onerror="handleThumbError(this, '${safeGame}', '${item.platform}', '${thumbs.fallback}')">`
      : "";

    return `
      <a class="playlist-card glass" href="${item.url}" target="_blank" rel="noopener noreferrer">
        <div class="thumb-wrap ${platformClass}">
          <div class="thumb-fallback">
            <div class="play-orb">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5.14v14l11-7-11-7z"/>
              </svg>
            </div>
            <span class="fallback-tag">${fallbackBadge}</span>
          </div>
          ${imgTag}
        </div>
        <div class="card-body">
          <div class="card-title">${cardTitle}</div>
          <div class="card-sub">${showcaseLabel}</div>
          <div class="platform-bar ${barClass}">
            <span>${platformLabel}</span>
            <span>Watch &rarr;</span>
          </div>
        </div>
      </a>
    `;
  }).join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderPlaylists(btn.dataset.filter);
  });
});

let roleIndex = 0;
let charIndex = 0;
let deleting = false;
const typingEl = document.getElementById("typing-text");

function typeLoop() {
  const current = ARYA_CONFIG.roles[roleIndex];
  if (!deleting) {
    charIndex++;
    typingEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
  } else {
    charIndex--;
    typingEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % ARYA_CONFIG.roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 45 : 85);
}

shareBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
  } catch (e) {
  }
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
});

window.checkThumbnails = () => {
  console.table(thumbReport);
  return thumbReport;
};

renderSocials();
renderPlaylists("both");
typeLoop();