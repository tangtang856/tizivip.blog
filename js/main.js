/* tizivip.blog — 轻量原生脚本（无外部框架依赖，支持 file:// 本地打开） */
(function () {
  'use strict';

  // 1. 移动端导航菜单展开/收起
  var menuBtn = document.getElementById('mobile-menu-toggle');
  var menuPanel = document.getElementById('mobile-nav-panel');
  if (menuBtn && menuPanel) {
    menuBtn.addEventListener('click', function () {
      var open = menuPanel.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? '收起导航菜单' : '展开导航菜单');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuPanel.classList.contains('is-open')) {
        menuPanel.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.focus();
      }
    });
  }

  // 2. 机场排行榜本地多维排序
  var sortBtns = document.querySelectorAll('.filter-btn[data-sort]');
  var tbody = document.querySelector('#ranking-table tbody');
  if (sortBtns.length && tbody) {
    sortBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        sortBtns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        var key = btn.getAttribute('data-sort') || 'rank';
        var rows = Array.from(tbody.querySelectorAll('tr'));
        rows.sort(function (a, b) {
          var av = parseFloat(a.getAttribute('data-' + key) || '0');
          var bv = parseFloat(b.getAttribute('data-' + key) || '0');
          if (key === 'rank' || key === 'price') return av - bv;
          return bv - av;
        });
        rows.forEach(function (row) { tbody.appendChild(row); });
      });
    });
  }

  // 3. 离线本地站内搜索（读取 js/search-data.js，无需 fetch，兼容 file://）
  var searchForm = document.getElementById('search-page-form');
  var searchInput = document.getElementById('search-input');
  var searchStatus = document.getElementById('search-status');
  var resultsEl = document.getElementById('search-results');

  if (searchForm && searchInput && searchStatus && resultsEl) {
    var indexData = Array.isArray(window.TIZIVIP_SEARCH_INDEX)
      ? window.TIZIVIP_SEARCH_INDEX
      : [];
    var basePrefix = searchForm.getAttribute('data-base') || '../';

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function renderResults(query) {
      var q = query.trim().toLowerCase();
      if (!q) {
        searchStatus.textContent = '索引共收录 ' + indexData.length + ' 条内容，请输入关键词开始检索。';
        resultsEl.innerHTML = '';
        return;
      }

      var keywords = q.split(/\s+/).filter(Boolean);
      var hits = indexData.filter(function (item) {
        var haystack = [
          item.title,
          item.description,
          item.category,
          item.section,
          (item.tags || []).join(' ')
        ].join(' ').toLowerCase();
        return keywords.every(function (kw) { return haystack.indexOf(kw) !== -1; });
      });

      searchStatus.textContent = '关键词「' + query.trim() + '」共匹配到 ' + hits.length + ' 条结果。';
      if (!hits.length) {
        resultsEl.innerHTML =
          '<div class="widget">未找到直接匹配的内容，可以尝试缩短关键词（如「专线」「倍率」「教程」），或浏览右侧分类与标签。</div>';
        return;
      }

      resultsEl.innerHTML = hits.map(function (item) {
        var href = basePrefix + item.path;
        return (
          '<article class="search-result-item">' +
            '<div class="card-meta">' +
              '<span class="badge badge-accent">' + escapeHtml(item.section) + '</span>' +
              '<span class="badge badge-neutral">' + escapeHtml(item.category) + '</span>' +
              '<time>' + escapeHtml(item.updated) + '</time>' +
            '</div>' +
            '<h2 class="card-title"><a href="' + escapeHtml(href) + '">' + escapeHtml(item.title) + '</a></h2>' +
            '<p class="card-desc mb-0">' + escapeHtml(item.description) + '</p>' +
          '</article>'
        );
      }).join('');
    }

    var params = new URLSearchParams(window.location.search);
    var initialQ = params.get('q') || '';
    searchInput.value = initialQ;
    renderResults(initialQ);

    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = searchInput.value;
      if (window.history && window.history.replaceState && window.location.protocol !== 'file:') {
        var url = new URL(window.location.href);
        if (q.trim()) url.searchParams.set('q', q.trim());
        else url.searchParams.delete('q');
        window.history.replaceState({}, '', url);
      }
      renderResults(q);
    });

    searchInput.addEventListener('input', function () {
      renderResults(searchInput.value);
    });
  }

  // 4. 机场测评页本地分类筛选
  var filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  var gridCards = document.querySelectorAll('#reviews-grid [data-cat]');
  if (filterBtns.length && gridCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        var filter = btn.getAttribute('data-filter') || 'all';
        gridCards.forEach(function (card) {
          var cat = card.getAttribute('data-cat');
          card.style.display = (filter === 'all' || cat === filter) ? '' : 'none';
        });
      });
    });
  }

  // 5. 阅读进度条
  var progressBar = document.getElementById('reading-progress');
  if (progressBar) {
    window.addEventListener('scroll', function () {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    }, { passive: true });
  }

  // 6. 返回顶部按钮
  var topBtn = document.getElementById('back-to-top');
  if (topBtn) {
    window.addEventListener('scroll', function () {
      topBtn.hidden = window.scrollY < 320;
    }, { passive: true });
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 7. 键盘左右方向键快捷切换上一篇 / 下一篇
  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'ArrowRight') {
      var nextLink = document.querySelector('a.pager-next');
      if (nextLink) window.location.href = nextLink.getAttribute('href');
    } else if (e.key === 'ArrowLeft') {
      var prevLink = document.querySelector('a.pager-prev');
      if (prevLink) window.location.href = prevLink.getAttribute('href');
    }
  });

  // 8. 页眉「联络我们」弹窗开关（支持点击外部与 Esc 关闭）
  var contactBtn = document.getElementById('contact-toggle-btn');
  var contactPop = document.getElementById('contact-popover');
  var contactClose = document.getElementById('contact-pop-close');
  if (contactBtn && contactPop) {
    function setContactOpen(open) {
      contactPop.hidden = !open;
      contactBtn.setAttribute('aria-expanded', String(open));
    }
    contactBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setContactOpen(contactPop.hidden);
    });
    if (contactClose) {
      contactClose.addEventListener('click', function () {
        setContactOpen(false);
        contactBtn.focus();
      });
    }
    document.addEventListener('click', function (e) {
      if (!contactPop.hidden && !contactPop.contains(e.target) && !contactBtn.contains(e.target)) {
        setContactOpen(false);
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !contactPop.hidden) {
        setContactOpen(false);
        contactBtn.focus();
      }
    });
  }

  // 9. 一键复制邮箱 / Telegram（兼容 file:// 降级方案）
  var copyBtns = document.querySelectorAll('.copy-btn[data-copy]');
  copyBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy') || '';
      var orig = btn.textContent;
      function done() {
        btn.textContent = '已复制';
        btn.classList.add('is-copied');
        setTimeout(function () {
          btn.textContent = orig;
          btn.classList.remove('is-copied');
        }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(fallback);
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (err) {}
        document.body.removeChild(ta);
        done();
      }
    });
  });

  // 10. 表格自适应：自动写入 data-label，移动端转为无滚动条卡片视图
  document.querySelectorAll('table').forEach(function (tbl) {
    var headers = Array.from(tbl.querySelectorAll('thead th')).map(function (th) {
      return (th.textContent || '').trim();
    });
    if (!headers.length) return;
    tbl.classList.add('is-responsive');
    tbl.querySelectorAll('tbody tr').forEach(function (tr) {
      Array.from(tr.children).forEach(function (td, i) {
        if (headers[i] && !td.getAttribute('data-label')) {
          td.setAttribute('data-label', headers[i]);
        }
      });
    });
  });
})();
