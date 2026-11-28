function fetchReleases(user, repo, prefix) {
  fetch(`https://api.github.com/repos/${user}/${repo}/releases/latest`)
    .then((res) => res.json())
    .then((data) => {
      if (!data || !data.assets) return;
      console.log(data);
      data.assets.forEach((asset) => {
        const name = asset.name.toLowerCase();
        const url = asset.browser_download_url;
        let ext = "";
        if (name.endsWith(".exe")) ext = "win-exe";
        else if (name.endsWith(".msi")) ext = "win-msi";
        else if (name.endsWith(".apk")) ext = "android-apk";
        else if (name.endsWith(".deb")) ext = "linux-deb";
        else if (name.endsWith(".rpm")) ext = "linux-rpm";
        else if (name.endsWith(".appimage")) ext = "linux-appimage";

        if (ext) {
          const el = document.getElementById(`${prefix}-${ext}`);
          if (el) el.href = url;
        }
      });
    })
    .catch(console.error);
}
