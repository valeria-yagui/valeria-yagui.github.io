// Loads a repository's README from GitHub and shows it on the project page.
(function () {
  var box = document.getElementById('readme');
  if (!box) return;
  var repo = box.getAttribute('data-repo');

  function decodeBase64Utf8(b64) {
    var bin = atob(b64.replace(/\s/g, ''));
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8').decode(bytes);
  }

  // Relative links in a README (images, other files) point inside the repo.
  // Rewrite them so they still work on this site.
  function fixLinks(root, rawBase, blobBase) {
    var isRelative = function (u) {
      return u && !/^([a-z]+:|\/\/|#|data:)/i.test(u);
    };
    var join = function (base, u) {
      return base + u.replace(/^\.\//, '').replace(/^\//, '');
    };
    root.querySelectorAll('img[src], source[srcset]').forEach(function (el) {
      var attr = el.tagName === 'SOURCE' ? 'srcset' : 'src';
      var u = el.getAttribute(attr);
      if (isRelative(u)) el.setAttribute(attr, join(rawBase, u));
      el.setAttribute('loading', 'lazy');
    });
    root.querySelectorAll('a[href]').forEach(function (a) {
      var u = a.getAttribute('href');
      if (isRelative(u)) a.setAttribute('href', join(blobBase, u));
      if (!/^#/.test(a.getAttribute('href'))) {
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener');
      }
    });
  }

  function show(markdown, rawBase, blobBase) {
    var html = DOMPurify.sanitize(marked.parse(markdown, { gfm: true }));
    box.innerHTML = html;
    fixLinks(box, rawBase, blobBase);
  }

  function fail() {
    box.innerHTML =
      '<p class="muted">The README couldn\'t be loaded right now. ' +
      'You can read it directly <a href="https://github.com/' + repo +
      '#readme" target="_blank" rel="noopener">on GitHub ↗</a>.</p>';
  }

  // 1st try: GitHub API (finds the README whatever its name or branch).
  fetch('https://api.github.com/repos/' + repo + '/readme', {
    headers: { Accept: 'application/vnd.github+json' }
  })
    .then(function (r) {
      if (r.status === 404) {
        box.innerHTML = '<p class="muted">This repository doesn\'t have a README yet.</p>';
        return null;
      }
      if (!r.ok) throw new Error('api ' + r.status);
      return r.json();
    })
    .then(function (data) {
      if (!data) return;
      var rawBase = data.download_url.replace(/[^/]*$/, '');
      var blobBase = data.html_url.replace(/[^/]*$/, '');
      show(decodeBase64Utf8(data.content), rawBase, blobBase);
    })
    .catch(function () {
      // 2nd try (e.g. API rate limit): the raw file on the default branch.
      var rawBase = 'https://raw.githubusercontent.com/' + repo + '/HEAD/';
      var blobBase = 'https://github.com/' + repo + '/blob/HEAD/';
      fetch(rawBase + 'README.md')
        .then(function (r) { if (!r.ok) throw new Error(); return r.text(); })
        .then(function (md) { show(md, rawBase, blobBase); })
        .catch(fail);
    });
})();
