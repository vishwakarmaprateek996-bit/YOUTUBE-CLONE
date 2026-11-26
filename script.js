const videos = [
  { title: "I Built a Modern Gaming Setup in 24 Hours", channel: "TechCraft", views: "2.4M views", age: "3 weeks ago", duration: "18:42", category: "Technology", thumb: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=85", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80" },
  { title: "This $10,000 PC Challenge Was Absolutely Worth It", channel: "Linus Tech Tips", views: "1.8M views", age: "5 days ago", duration: "23:17", category: "Technology", thumb: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80" },
  { title: "Lofi Hip Hop Radio - Beats to Relax / Study To", channel: "Lofi Girl", views: "54K watching", age: "LIVE", duration: "LIVE", category: "Live", thumb: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" },
  { title: "The Game Awards 2025 - Official Announcements", channel: "The Game Awards", views: "8.2M views", age: "2 months ago", duration: "1:42:08", category: "Gaming", thumb: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80" },
  { title: "JavaScript in 100 Seconds", channel: "Fireship", views: "1.1M views", age: "1 year ago", duration: "2:36", category: "Programming", thumb: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=85", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" },
  { title: "50 Incredible Places You Need to Visit", channel: "Bucket List Travel", views: "3.7M views", age: "8 months ago", duration: "31:09", category: "Travel", thumb: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80" },
  { title: "Best Songs 2025 - Top Hits Playlist", channel: "Global Music", views: "12M views", age: "4 weeks ago", duration: "1:05:44", category: "Music", thumb: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=900&q=85", avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=100&q=80" },
  { title: "How Supercomputers Changed the World", channel: "Veritasium", views: "5.1M views", age: "6 days ago", duration: "16:28", category: "Technology", thumb: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" },
  { title: "Building a House From Scratch - Start to Finish", channel: "Construction Hub", views: "944K views", age: "2 weeks ago", duration: "42:11", category: "Technology", thumb: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=85", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80" },
  { title: "Morning News Briefing | November 26", channel: "World News", views: "126K views", age: "2 hours ago", duration: "19:03", category: "News", thumb: "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=900&q=85", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80" },
  { title: "Build a Full Stack App with React and Node", channel: "CodeWithMike", views: "782K views", age: "3 months ago", duration: "1:18:32", category: "Programming", thumb: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85", avatar: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&w=100&q=80" },
  { title: "Why You Are Always Tired", channel: "Health Podcast", views: "420K views", age: "10 days ago", duration: "38:54", category: "Podcasts", thumb: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=900&q=85", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80" }
];

const videoIds = [
  "M7lc1UVf-VE", "ysz5S6PUM-U", "jfKfPfyJRdk", "1w8Z0UOXVaY",
  "PkZNo7MFNFg", "Scxs7L0vhZ4", "dQw4w9WgXcQ", "M7lc1UVf-VE",
  "ysz5S6PUM-U", "6Av3r6t7Hps", "Ke90Tje7VS0", "jfKfPfyJRdk"
];
videos.forEach((video, index) => {
  video.videoId = videoIds[index];
});

const grid = document.getElementById("videoGrid");
const chipRow = document.getElementById("chipRow");
const searchForm = document.getElementById("searchForm");
const playerModal = document.getElementById("playerModal");
const videoFrame = document.getElementById("videoFrame");
const playerTitle = document.getElementById("playerTitle");

function renderVideos(items) {
  if (!items.length) {
    grid.innerHTML = '<div class="empty-state"><h2>No videos found</h2><p>Try another search or category.</p></div>';
    return;
  }

  grid.innerHTML = items.map(video => `
    <article class="video-card" role="button" tabindex="0" data-video-id="${video.videoId}" data-title="${video.title.replaceAll('"', "&quot;")}">
      <div class="thumbnail">
        <img src="${video.thumb}" alt="" loading="lazy">
        <span class="play-overlay" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7z"/></svg>
        </span>
        <span class="duration">${video.duration}</span>
      </div>
      <div class="video-info">
        <img class="channel-avatar" src="${video.avatar}" alt="" loading="lazy">
        <div class="video-text">
          <h3 class="video-title">${video.title}</h3>
          <div class="channel-name">${video.channel} <span class="verified">✓</span></div>
          <div class="video-meta">${video.views} · ${video.age}</div>
        </div>
        <button class="menu-dots" aria-label="More actions">⋮</button>
      </div>
    </article>
  `).join("");
}

chipRow.addEventListener("click", event => {
  const chip = event.target.closest(".chip");
  if (!chip) return;
  document.querySelectorAll(".chip").forEach(item => item.classList.remove("active"));
  chip.classList.add("active");
  const category = chip.dataset.category;
  renderVideos(category === "All" ? videos : videos.filter(video => video.category === category));
});

searchForm.addEventListener("submit", event => {
  event.preventDefault();
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  renderVideos(query ? videos.filter(video =>
    `${video.title} ${video.channel} ${video.category}`.toLowerCase().includes(query)
  ) : videos);
});

document.getElementById("menuButton").addEventListener("click", () => {
  document.body.classList.toggle("compact-sidebar");
});

function openPlayer(card) {
  playerTitle.textContent = card.dataset.title;
  videoFrame.src = `https://www.youtube-nocookie.com/embed/${card.dataset.videoId}?autoplay=1&rel=0`;
  playerModal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("playerClose").focus();
}

function closePlayer() {
  playerModal.hidden = true;
  videoFrame.src = "";
  document.body.style.overflow = "";
}

grid.addEventListener("click", event => {
  if (event.target.closest(".menu-dots")) return;
  const card = event.target.closest(".video-card");
  if (card) openPlayer(card);
});
grid.addEventListener("keydown", event => {
  if (event.key !== "Enter" && event.key !== " ") return;
  if (event.target.closest(".menu-dots")) return;
  const card = event.target.closest(".video-card");
  if (card) {
    event.preventDefault();
    openPlayer(card);
  }
});

document.getElementById("playerClose").addEventListener("click", closePlayer);
document.getElementById("playerBackdrop").addEventListener("click", closePlayer);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !playerModal.hidden) closePlayer();
});

renderVideos(videos);
