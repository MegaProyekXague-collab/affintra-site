const input = document.querySelector("#snapshot");
const result = document.querySelector("#result");
const videos = document.querySelector("#videos");
input.addEventListener("change", async () => {
  videos.replaceChildren();
  try {
    const data = JSON.parse(await input.files[0].text());
    if (data.profile.username !== "temupintar99" || !Array.isArray(data.videos)) {
      throw new Error("Akun atau format snapshot tidak sesuai.");
    }
    result.textContent = `@${data.profile.username} · ${data.profile.follower_count ?? "—"} pengikut · ${data.videos.length} video pada halaman ini`;
    for (const video of data.videos) {
      const item = document.createElement("li");
      item.textContent = `${video.title || video.id} · ${video.view_count ?? "—"} tayangan · ${video.like_count ?? "—"} suka · ${video.comment_count ?? "—"} komentar · ${video.share_count ?? "—"} bagikan`;
      videos.append(item);
    }
  } catch (error) {
    result.textContent = "Snapshot tidak dapat dibaca.";
    videos.replaceChildren();
  }
});
