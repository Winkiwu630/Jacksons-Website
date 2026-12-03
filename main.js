/*  ==============================
     Quote Banner
    ============================== */
const quotes = [
      { text: "Every little detail you can smuggle into your fiction makes the world more real for your reader.", cite: "- Redacted" },
      { text: "We are the cosmos made conscious, and life is a means by which the universe understands itself.", cite: "- Professor Brian Cox" },
      { text: "Fairy tales are more than true - not because they tell us that dragons exist, but because they tell us that dragons can be defeated.", cite: "- G.K. Chesterton" }
    ];
    let qi = 0;
    const bq = document.querySelector('.quote-banner blockquote');
    // Lock banner to height of tallest quote at current viewport
    (function() {
      var banner = document.querySelector('.quote-banner');
      var maxH = 0;
      quotes.forEach(function(q) {
        bq.querySelector('.quote-text').textContent = '“' + q.text + '”';
        bq.querySelector('.quote-cite').textContent = q.cite;
        maxH = Math.max(maxH, banner.scrollHeight);
      });
      banner.style.minHeight = maxH + 'px';
      bq.querySelector('.quote-text').textContent = '“' + quotes[0].text + '”';
      bq.querySelector('.quote-cite').textContent = quotes[0].cite;
    })();
    setInterval(() => {
      bq.style.opacity = '0';
      setTimeout(() => {
        qi = (qi + 1) % quotes.length;
        bq.querySelector('.quote-text').textContent = '"' + quotes[qi].text + '"';
        bq.querySelector('.quote-cite').textContent = quotes[qi].cite;
        bq.style.opacity = '1';
      }, 600);
    }, 10000);


/*  ==============================
     Nav Bar Dropdown
    ============================== */
    document.querySelectorAll('.nav-dropdown-btn').forEach(btn => {
      btn.addEventListener('click', function(e) {
        if (window.matchMedia('(hover: none)').matches) {
          e.preventDefault();
          this.closest('.nav-dropdown').classList.toggle('open');
        }
      });
    });
    document.addEventListener('click', function(e) {
      if (!e.target.closest('.nav-dropdown')) {
        document.querySelectorAll('.nav-dropdown').forEach(d => d.classList.remove('open'));
      }
    });