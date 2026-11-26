const videos = [
  {
    title: "I built my dream desk setup (2025 tour)",
    channel: "Studio Sessions",
    views: "1.2M views",
    age: "2 days ago",
    duration: "18:42",
    category: "Technology",
    initials: "S",
    color: "#4989a7",
    image: "photo-1498050108023-c5249f4df085",
    description: "A closer look at the little details, tools, and ideas that make this workspace a place I love spending time in."
  },
  {
    title: "The coziest cabin in the middle of nowhere",
    channel: "Wander Often",
    views: "842K views",
    age: "1 week ago",
    duration: "32:16",
    category: "Travel",
    initials: "W",
    color: "#6d8d62",
    image: "photo-1449158743715-0a90ebb6d2d8",
    description: "We packed light, left the city behind, and found a quiet cabin tucked away among the trees."
  },
  {
    title: "Making a beat from sounds around my apartment",
    channel: "Studio Sessions",
    views: "265K views",
    age: "5 days ago",
    duration: "14:08",
    category: "Music",
    initials: "S",
    color: "#4989a7",
    image: "photo-1516280440614-37939bbacd81",
    description: "Can everyday sounds become a full track? This is a little experiment in listening differently."
  },
  {
    title: "JavaScript in 100 seconds",
    channel: "Code with Chris",
    views: "3.4M views",
    age: "3 weeks ago",
    duration: "1:42",
    category: "Technology",
    initials: "C",
    color: "#8764d8",
    image: "photo-1515879218367-8466d910aaa4",
    description: "A quick, beginner-friendly tour of the language that makes the web interactive."
  },
  {
    title: "Why do cats always land on their feet?",
    channel: "MinuteEarth",
    views: "917K views",
    age: "4 days ago",
    duration: "6:31",
    category: "Science",
    initials: "M",
    color: "#d78a42",
    image: "photo-1514888286974-6c03e2ca1dba",
    description: "A curious look at the physics and biology behind one of nature's most famous tricks."
  },
  {
    title: "A slow morning in the Italian countryside",
    channel: "Wander Often",
    views: "1.8M views",
    age: "2 weeks ago",
    duration: "24:55",
    category: "Travel",
    initials: "W",
    color: "#6d8d62",
    image: "photo-1470770841072-f978cf4d019e",
    description: "No plans, no rush. Just a camera, a good coffee, and a day out in the countryside."
  },
  {
    title: "I tried drawing every day for 30 days",
    channel: "Paper & Pencil",
    views: "406K views",
    age: "6 days ago",
    duration: "12:27",
    category: "Art",
    initials: "P",
    color: "#b05f71",
    image: "photo-1513364776144-60967b0f800f",
    description: "Thirty days of tiny sketches, questionable first drafts, and a few happy surprises."
  },
  {
    title: "The ultimate homemade ramen guide",
    channel: "Good Things Cooking",
    views: "2.1M views",
    age: "1 month ago",
    duration: "21:09",
    category: "Cooking",
    initials: "G",
    color: "#a87b45",
    image: "photo-1569718212165-3a8278d5f624",
    description: "Build a bowl of comforting ramen from the broth up with this relaxed, step-by-step guide."
  },
  {
    title: "This tiny camera changed how I take photos",
    channel: "Frame by Frame",
    views: "573K views",
    age: "3 days ago",
    duration: "9:53",
    category: "Technology",
    initials: "F",
    color: "#598c8a",
    image: "photo-1516035069371-29a1b244cc32",
    description: "A week with a pocket-sized camera, and a reminder that the best camera is the one you bring."
  }
];

const categories = ["All", "Music", "Live", "Technology", "Travel", "Cooking", "Science", "Art", "Recently uploaded", "Watched"];
const videoGrid = document.querySelector("#videoGrid");
const categoryBar = document.querySelector("#categoryBar");
const searchInput = document.querySelector("#searchInput");
const emptyState = document.querySelector("#emptyState");
const dialog = document.querySelector("#videoDialog");

function thumbnailUrl(image) {
  return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=720&q=80`;
}

function renderCategories() {
  categoryBar.innerHTML = categories.map((category, index) =>
    `<button class="category-chip${index === 0 ? " selected" : ""}" type="button" data-category="${category}">${category}</button>`
  ).join("");
}

function renderVideos() {
  const query = searchInput.value.trim().toLowerCase();
  const selected = categoryBar.querySelector(".selected")?.dataset.category || "All";
  const filtered = videos.filter(video => {
    const matchesSearch = `${video.title} ${video.channel} ${video.category}`.toLowerCase().includes(query);
    const matchesCategory = selected === "All" || selected === "Recently uploaded" || selected === "Watched" || selected === "Live" || video.category === selected;
    return matchesSearch && matchesCategory;
  });

  videoGrid.innerHTML = filtered.map(video => {
    const index = videos.indexOf(video);
    return `
      <article class="video-card" tabindex="0" role="button" aria-label="Play ${video.title}" data-video="${index}">
        <div class="thumbnail-wrap">
          <img class="thumbnail" src="${thumbnailUrl(video.image)}" alt="" loading="lazy" />
          <span class="duration">${video.duration}</span>
        </div>
        <div class="video-details">
          <span class="channel-picture" style="background:${video.color}">${video.initials}</span>
          <div class="video-copy">
            <h2>${video.title}</h2>
            <p>${video.channel}</p>
            <p>${video.views} · ${video.age}</p>
          </div>
          <button class="more-button" type="button" aria-label="More options">⋮</button>
        </div>
      </article>`;
  }).join("");
  emptyState.hidden = filtered.length !== 0;
  videoGrid.hidden = filtered.length === 0;
}

function openVideo(video) {
  document.querySelector("#dialogTitle").textContent = video.title;
  document.querySelector("#dialogMeta").textContent = `${video.channel} · ${video.views} · ${video.age}`;
  document.querySelector("#dialogDescription").textContent = video.description;
  const player = document.querySelector("#dialogPlayer");
  player.style.backgroundImage = `url("${thumbnailUrl(video.image)}")`;
  player.innerHTML = '<button class="player-play" type="button" aria-label="Play preview"></button>';
  dialog.showModal();
}

renderCategories();
renderVideos();

categoryBar.addEventListener("click", event => {
  const chip = event.target.closest(".category-chip");
  if (!chip) return;
  categoryBar.querySelector(".selected")?.classList.remove("selected");
  chip.classList.add("selected");
  renderVideos();
});

document.querySelector("#searchForm").addEventListener("submit", event => {
  event.preventDefault();
  renderVideos();
});
searchInput.addEventListener("input", renderVideos);

videoGrid.addEventListener("click", event => {
  if (event.target.closest(".more-button")) return;
  const card = event.target.closest(".video-card");
  if (card) openVideo(videos[Number(card.dataset.video)]);
});
videoGrid.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".video-card")) {
    event.preventDefault();
    openVideo(videos[Number(event.target.dataset.video)]);
  }
});

document.querySelector("#menuButton").addEventListener("click", () => {
  document.body.classList.toggle("sidebar-collapsed");
});
document.querySelector("#dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
