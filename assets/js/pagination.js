/**
 * Client-side pagination for a grid of dataset cards.
 *
 * Usage:
 *   const pager = createPagination({ nav: navElement, pageSize: 12 });
 *   pager.setItems(cards); // the cards to page through, already filtered
 *
 * The current page is kept in the query string (?page=3) so a paged view
 * can be shared or reloaded.
 */

/**
 * Build a small chevron icon for the Previous and Next buttons.
 *
 * @param {string} path SVG path data for the chevron's direction.
 * @returns {string} The icon as an SVG string, hidden from screen readers.
 */
function chevronIcon(path) {
  return (
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" ' +
    'stroke="currentColor" stroke-width="2.5" stroke-linecap="round" ' +
    'stroke-linejoin="round" aria-hidden="true">' +
    '<path d="' + path + '"></path></svg>'
  );
}

/**
 * Work out which page numbers to show, with gaps for long ranges.
 *
 * Always shows the first and last page and the pages either side of the
 * current one, e.g. 1 … 4 5 6 … 10.
 *
 * @param {number} current The page being shown (1-based).
 * @param {number} pageCount Total number of pages.
 * @returns {Array<number|string>} Page numbers in order, with "gap" where
 *   pages are skipped.
 */
function visiblePageNumbers(current, pageCount) {
  // Short ranges: show every page
  if (pageCount <= 7) {
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  }

  // Long ranges: first, last, and a window around the current page
  const wanted = new Set([1, pageCount, current - 1, current, current + 1]);
  const pages = [...wanted]
    .filter(n => n >= 1 && n <= pageCount)
    .sort((a, b) => a - b);

  // Insert a gap marker wherever numbers are skipped
  const result = [];
  pages.forEach((n, i) => {
    if (i > 0 && n - pages[i - 1] > 1) result.push('gap');
    result.push(n);
  });
  return result;
}

/**
 * Build one pagination button.
 *
 * @param {Object} config Button settings.
 * @param {string} config.className CSS class for the button.
 * @param {string} config.html Inner HTML (a number, or an icon and label).
 * @param {string} config.label Accessible name read by screen readers.
 * @param {boolean} [config.disabled=false] Whether the button is disabled.
 * @param {boolean} [config.current=false] Whether this is the current page.
 * @param {function(): void} config.onClick Called when the button is pressed.
 * @returns {HTMLButtonElement} The button, ready to insert.
 */
function createPageButton(config) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = config.className;
  button.innerHTML = config.html;
  button.setAttribute('aria-label', config.label);
  button.disabled = Boolean(config.disabled);

  if (config.current) button.setAttribute('aria-current', 'page');
  button.addEventListener('click', config.onClick);
  return button;
}

/**
 * Write the current page into the query string without adding a history
 * entry. Other query parameters (filters, search) are kept.
 *
 * @param {string} param Query-string key that stores the page.
 * @param {number} page The page to record; page 1 removes the key.
 * @returns {void}
 */
function writePageToUrl(param, page) {
  const params = new URLSearchParams(location.search);
  if (page > 1) {
    params.set(param, page);
  } else {
    params.delete(param);
  }

  const query = params.toString();
  history.replaceState(
    null,
    '',
    location.pathname + (query ? '?' + query : '') + location.hash,
  );
}

/**
 * Scroll an element into view below the sticky site header.
 *
 * @param {HTMLElement} target The element to bring into view.
 * @returns {void}
 */
function scrollBelowHeader(target) {
  const headerOffset = 96;
  const reduceMotion = window
    .matchMedia('(prefers-reduced-motion: reduce)')
    .matches;
  const top =
    target.getBoundingClientRect().top + window.scrollY - headerOffset;

  window.scrollTo({
    top: top,
    behavior: reduceMotion ? 'auto' : 'smooth',
  });
}

/**
 * Create a paginator that shows one page of cards at a time and renders
 * Previous, numbered and Next controls.
 *
 * @param {Object} options Paginator settings.
 * @param {HTMLElement} options.nav Element that receives the page controls.
 * @param {number} [options.pageSize=12] Number of cards per page.
 * @param {string} [options.urlParam="page"] Query-string key for the page.
 * @param {HTMLElement} [options.scrollTarget] Element to scroll to and focus
 *   after the reader changes page (defaults to the nav itself).
 * @param {function(Object): void} [options.onChange] Called after every render
 *   with { page, pageCount, start, end, total } (start and end are 1-based).
 * @returns {{setItems: function(HTMLElement[]): void,
 *   goTo: function(number): void, getPage: function(): number}} Controls
 *   for the paginator.
 */
function createPagination(options) {
  const nav = options.nav;
  const pageSize = options.pageSize || 12;
  const urlParam = options.urlParam || 'page';
  const scrollTarget = options.scrollTarget || nav;
  const onChange = options.onChange || function() {};

  let items = [];
  let page = 1;

  // Honour ?page= from the URL once, on the first call to setItems
  const urlPage = new URLSearchParams(location.search).get(urlParam);
  let pendingPage = parseInt(urlPage, 10) || null;

  /**
   * Count the pages needed for the current items.
   *
   * @returns {number} Number of pages (at least 1).
   */
  function pageCount() {
    return Math.max(1, Math.ceil(items.length / pageSize));
  }

  /**
   * Show the cards on the current page, hide the rest, and redraw controls.
   *
   * @returns {void}
   */
  function render() {
    const count = pageCount();
    const start = (page - 1) * pageSize;
    const end = Math.min(start + pageSize, items.length);

    // Show only the cards on this page
    items.forEach((item, i) => {
      item.style.display = i >= start && i < end ? '' : 'none';
    });

    // Rebuild the controls (hidden when everything fits on one page)
    nav.innerHTML = '';
    nav.hidden = count <= 1;
    if (count > 1) renderControls(count);

    writePageToUrl(urlParam, page);
    onChange({
      page: page,
      pageCount: count,
      start: items.length ? start + 1 : 0,
      end: end,
      total: items.length,
    });
  }

  /**
   * Draw the Previous, numbered and Next buttons into the nav.
   *
   * @param {number} count Total number of pages.
   * @returns {void}
   */
  function renderControls(count) {
    // Previous
    nav.appendChild(createPageButton({
      className: 'pagination__step',
      html: chevronIcon('M15 18l-6-6 6-6') +
        '<span class="pagination__step-label">Previous</span>',
      label: 'Previous page',
      disabled: page === 1,
      onClick: () => goTo(page - 1),
    }));

    // Numbered pages, with gaps for long ranges
    const list = document.createElement('ul');
    list.className = 'pagination__pages';
    visiblePageNumbers(page, count).forEach(n => {
      const li = document.createElement('li');
      if (n === 'gap') {
        li.innerHTML =
          '<span class="pagination__gap" aria-hidden="true">&hellip;</span>';
      } else {
        li.appendChild(createPageButton({
          className: 'pagination__page',
          html: String(n),
          label: 'Page ' + n + ' of ' + count,
          current: n === page,
          onClick: () => goTo(n),
        }));
      }
      list.appendChild(li);
    });
    nav.appendChild(list);

    // Next
    nav.appendChild(createPageButton({
      className: 'pagination__step',
      html: '<span class="pagination__step-label">Next</span>' +
        chevronIcon('M9 18l6-6-6-6'),
      label: 'Next page',
      disabled: page === count,
      onClick: () => goTo(page + 1),
    }));
  }

  /**
   * Replace the cards being paged and redraw. Returns to page 1, except on
   * the first call, which uses the page from the URL.
   *
   * @param {HTMLElement[]} newItems The cards to page through, in order.
   * @returns {void}
   */
  function setItems(newItems) {
    items = newItems;
    page = pendingPage || 1;
    pendingPage = null;
    page = Math.min(Math.max(page, 1), pageCount());
    render();
  }

  /**
   * Move to a page chosen by the reader, then bring the results into view.
   *
   * @param {number} target The page to show (clamped to the valid range).
   * @returns {void}
   */
  function goTo(target) {
    page = Math.min(Math.max(target, 1), pageCount());
    render();

    // Keep keyboard focus near the results instead of losing it
    if (!scrollTarget.hasAttribute('tabindex')) {
      scrollTarget.setAttribute('tabindex', '-1');
    }
    scrollTarget.focus({ preventScroll: true });
    scrollBelowHeader(scrollTarget);
  }

  return {
    setItems: setItems,
    goTo: goTo,
    getPage: () => page,
  };
}
