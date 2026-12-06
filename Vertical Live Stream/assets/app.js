(() => {
  const $ = (id) => document.getElementById(id);
  const video = $("preview");
  let objectUrl = null;
  let loopActive = false;
  let loopEnd = 30;

  $("videoFile").addEventListener("change", (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = URL.createObjectURL(file);
    video.src = objectUrl;
    video.load();
    $("videoStatus").textContent = file.name + " · " + (file.size / 1024 / 1024).toFixed(1) + " MB · Local preview only";
  });

  $("loopLength").addEventListener("change", () => {
    loopEnd = Number($("loopLength").value);
  });

  $("previewLoop").addEventListener("click", async () => {
    if (!video.src) {
      $("videoStatus").textContent = "Please choose a video first.";
      return;
    }
    loopEnd = Number($("loopLength").value);
    loopActive = true;
    try {
      video.currentTime = 0;
      await video.play();
    } catch (error) {
      $("videoStatus").textContent = "Tap the video play control to allow playback.";
    }
  });

  $("stopPreview").addEventListener("click", () => {
    loopActive = false;
    video.pause();
    video.currentTime = 0;
  });

  video.addEventListener("timeupdate", () => {
    if (loopActive && video.currentTime >= loopEnd) video.currentTime = 0;
  });

  function makeSeo(topic) {
    const clean = topic.trim();
    if (!clean) return {title:"",description:"",tags:"",hashtags:"",keywords:""};
    const title = clean.length > 82 ? clean.slice(0, 79).trim() + "..." : clean;
    const words = clean.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean);
    const unique = [...new Set([...words, "telugu", "live", "cinema", "entertainment", "cinevaulttelugu"])];
    const tags = unique.slice(0, 20).join(", ");
    const hashtags = [...new Set(["#TeluguLive", "#CineVaultTelugu", ...words.slice(0, 3).map(w => "#" + w)])].join(" ");
    const description = clean + "\n\nWatch this Telugu live stream on CineVaultTelugu. Subscribe for more Telugu entertainment updates.\n\n" + hashtags;
    return {title,description,tags,hashtags,keywords:unique.slice(0, 15).join(", ")};
  }

  $("topic").addEventListener("input", () => {
    const seo = makeSeo($("topic").value);
    $("seoTitle").value = seo.title;
    $("seoDescription").value = seo.description;
    $("seoTags").value = seo.tags;
    $("seoHashtags").value = seo.hashtags;
    $("seoKeywords").value = seo.keywords;
  });

  $("copySeo").addEventListener("click", async () => {
    const text = ["TITLE", $("seoTitle").value, "", "DESCRIPTION", $("seoDescription").value, "", "TAGS", $("seoTags").value, "", "HASHTAGS", $("seoHashtags").value, "", "KEYWORDS", $("seoKeywords").value].join("\n");
    if (!text.trim()) return;
    try {
      await navigator.clipboard.writeText(text);
      $("copySeo").textContent = "Copied!";
      setTimeout(() => $("copySeo").textContent = "Copy SEO details", 1800);
    } catch (error) {
      $("copySeo").textContent = "Copy not available in this browser";
    }
  });

  window.addEventListener("beforeunload", () => {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  });
})();