let appCardTemplate = document.createElement("template");
appCardTemplate.innerHTML = `
<article>
            <h3 id="title"></h3>
            <p id="description">
              
            </p>
                        <div>
              <div style="font-size: 0.85rem; opacity: 0.8; margin-bottom: 0.5rem;" id="release-info"></div>
              <h4>Platforms available for download</h4>
              <details>
                <summary>Windows</summary>
                <ul>
                  <li><a id="win-exe" href="#">Download .exe</a></li>
                  <li><a id="win-msi" href="#">Download .msi</a></li>
                </ul>
              </details>
              <details>
                <summary>Android</summary>
                <ul>
                  <li><a id="android-apk" href="#">Download .apk</a></li>
                </ul>
              </details>
              <details>
                <summary>Linux</summary>
                <ul>
                  <li><a id="linux-deb" href="#">Download .deb</a></li>
                  <li><a id="linux-rpm" href="#">Download .rpm</a></li>
                  <li>
                    <a id="linux-appimage" href="#">Download .appimage</a>
                  </li>
                </ul>
              </details>
            </div>
        </article>

`;

let marqueeTemplate = document.createElement("template");
marqueeTemplate.innerHTML = `
<div class="marquee">
              <div class="marquee_header">Some previews</div>
              <div class="marquee__inner">
                
              </div>
            </div>

`;

class BaseElement extends HTMLElement {
  #initialized = false;

  constructor() {
    super();

    const attrs = this.constructor.observedAttributes;
    if (Array.isArray(attrs)) {
      for (const attr of attrs) {
        if (attr in this) continue;

        Object.defineProperty(this, attr, {
          enumerable: true,
          get() {
            return this.getAttribute(attr);
          },
          set(value) {
            if (value === false || value === null || value === undefined) {
              this.removeAttribute(attr);
            } else if (value === true) {
              this.setAttribute(attr, "");
            } else {
              this.setAttribute(attr, String(value));
            }
          },
        });
      }
    }
  }

  connectedCallback() {
    if (!this.#initialized) {
      this.#initialized = true;
      this.mount?.();
    }
    this.sync?.();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;
    if (this.#initialized) {
      this.sync?.();
    }
  }
}

class AppCard extends BaseElement {
  static observedAttributes = ["name", "description", "user", "repo"];
  #previews = [];

  get previews() {
    return this.#previews;
  }

  set previews(value) {
    this.#previews = Array.isArray(value) ? value : [];
    if (this.isConnected) {
      this.renderMarquee();
    }
  }

  mount() {
    this.appendChild(appCardTemplate.content.cloneNode(true));
    appCardFetchRelease(
      this.getAttribute("user"),
      this.getAttribute("repo"),
      this,
    );
  }

  sync() {
    let title = this.querySelector("#title");
    let description = this.querySelector("#description");

    if (title) {
      title.textContent = this.getAttribute("name");
    }

    if (description) {
      description.textContent = this.getAttribute("description");
    }
  }

  renderMarquee() {
    const articleEl = this.querySelector("article");
    if (!articleEl) return;

    let marquee = this.querySelector(".marquee");

    if (!this.#previews.length) {
      marquee?.remove();
      return;
    }

    if (!marquee) {
      articleEl.appendChild(marqueeTemplate.content.cloneNode(true));
      marquee = this.querySelector(".marquee");
    }

    const innerMark = marquee?.querySelector(".marquee__inner");
    if (!innerMark) return;

    const marqueeGroupElem = document.createElement("div");
    marqueeGroupElem.classList.add("marquee__group");

    for (const src of this.#previews) {
      const image = document.createElement("img");
      image.src = src;
      image.alt = "";
      marqueeGroupElem.appendChild(image);
    }

    innerMark.replaceChildren(
      marqueeGroupElem,
      marqueeGroupElem.cloneNode(true),
    );
  }
}

customElements.define("app-card", AppCard);

function appCardFetchRelease(user, repo, elem) {
  fetch(`https://api.github.com/repos/${user}/${repo}/releases/latest`)
    .then((res) => res.json())
    .then((data) => {
      if (!data) return;
      console.log(data);
      if (data.tag_name && data.published_at) {
        const date = new Date(data.published_at);
        const monthYear = date.toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        });
        const infoEl = elem.querySelector("#release-info");
        if (infoEl)
          infoEl.textContent = `${data.tag_name} · updated ${monthYear}`;
      }
      if (!data.assets) return;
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
          const el = elem.querySelector(`#${ext}`);
          if (el) el.href = url;
        }
      });
    })
    .catch(console.error);
}
