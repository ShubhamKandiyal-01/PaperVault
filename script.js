const papers = [
      { id:1,  subject:"DBMS",           fullName:"Database Management Systems",      year:2024, semester:4, branch:"CSE", pdf:"/pdfs/dbms_2024_sem4_cse.pdf" },
      { id:2,  subject:"OS",             fullName:"Operating Systems",                 year:2024, semester:4, branch:"CSE", pdf:"/pdfs/os_2024_sem4_cse.pdf" },
      { id:3,  subject:"CN",             fullName:"Computer Networks",                 year:2024, semester:6, branch:"CSE", pdf:"/pdfs/cn_2024_sem6_cse.pdf" },
      { id:4,  subject:"DS",             fullName:"Data Structures",                   year:2023, semester:3, branch:"CSE", pdf:"/pdfs/ds_2023_sem3_cse.pdf" },
      { id:5,  subject:"Algorithms",     fullName:"Design & Analysis of Algorithms",   year:2023, semester:5, branch:"CSE", pdf:"/pdfs/algo_2023_sem5_cse.pdf" },
      { id:6,  subject:"Maths-III",      fullName:"Engineering Mathematics III",       year:2024, semester:3, branch:"ME",  pdf:"/pdfs/maths3_2024_sem3_me.pdf" },
      { id:7,  subject:"Thermodynamics", fullName:"Engineering Thermodynamics",        year:2024, semester:4, branch:"ME",  pdf:"/pdfs/thermo_2024_sem4_me.pdf" },
      { id:8,  subject:"FOM",            fullName:"Fluid & Oscillation Mechanics",     year:2023, semester:5, branch:"ME",  pdf:"/pdfs/fom_2023_sem5_me.pdf" },
      { id:9,  subject:"Circuits",       fullName:"Electric Circuits & Machines",      year:2024, semester:3, branch:"EE",  pdf:"/pdfs/circuits_2024_sem3_ee.pdf" },
      { id:10, subject:"Power Systems",  fullName:"Power Systems & Grid Engineering",  year:2024, semester:6, branch:"EE",  pdf:"/pdfs/power_2024_sem6_ee.pdf" },
      { id:11, subject:"Signals",        fullName:"Signals & Systems",                 year:2023, semester:4, branch:"EE",  pdf:"/pdfs/signals_2023_sem4_ee.pdf" },
      { id:12, subject:"EMT",            fullName:"Electromagnetic Theory",            year:2023, semester:5, branch:"ECE", pdf:"/pdfs/emt_2023_sem5_ece.pdf" },
      { id:13, subject:"VLSI",           fullName:"VLSI Design & Technology",          year:2024, semester:7, branch:"ECE", pdf:"/pdfs/vlsi_2024_sem7_ece.pdf" },
      { id:14, subject:"DSP",            fullName:"Digital Signal Processing",         year:2024, semester:6, branch:"ECE", pdf:"/pdfs/dsp_2024_sem6_ece.pdf" },
      { id:15, subject:"Microprocessors",fullName:"Microprocessors & Microcontrollers",year:2023, semester:4, branch:"ECE", pdf:"/pdfs/micro_2023_sem4_ece.pdf" },
      { id:16, subject:"SOM",            fullName:"Strength of Materials",             year:2024, semester:4, branch:"CE",  pdf:"/pdfs/som_2024_sem4_ce.pdf" },
      { id:17, subject:"Surveying",      fullName:"Surveying & Levelling",             year:2023, semester:5, branch:"CE",  pdf:"/pdfs/survey_2023_sem5_ce.pdf" },
      { id:18, subject:"Concrete",       fullName:"RCC & Concrete Technology",         year:2024, semester:6, branch:"CE",  pdf:"/pdfs/concrete_2024_sem6_ce.pdf" },
      { id:19, subject:"SE",             fullName:"Software Engineering",              year:2024, semester:5, branch:"CSE", pdf:"/pdfs/se_2024_sem5_cse.pdf" },
      { id:20, subject:"AI",             fullName:"Artificial Intelligence",           year:2024, semester:7, branch:"CSE", pdf:"/pdfs/ai_2024_sem7_cse.pdf" },
      { id:21, subject:"ML",             fullName:"Machine Learning",                  year:2024, semester:7, branch:"CSE", pdf:"/pdfs/ml_2024_sem7_cse.pdf" },
      { id:22, subject:"Web Dev",        fullName:"Web Technologies & Development",    year:2023, semester:6, branch:"CSE", pdf:"/pdfs/webdev_2023_sem6_cse.pdf" },
      { id:23, subject:"COA",            fullName:"Computer Organisation & Architecture",year:2023,semester:4,branch:"CSE", pdf:"/pdfs/coa_2023_sem4_cse.pdf" },
      { id:24, subject:"Manufacturing",  fullName:"Manufacturing Processes",           year:2024, semester:4, branch:"ME",  pdf:"/pdfs/mfg_2024_sem4_me.pdf" },
      { id:25, subject:"Control Sys",    fullName:"Control Systems Engineering",       year:2023, semester:6, branch:"EE",  pdf:"/pdfs/control_2023_sem6_ee.pdf" },
      { id:26, subject:"Maths-I",        fullName:"Engineering Mathematics I",         year:2024, semester:1, branch:"CSE", pdf:"/pdfs/maths1_2024_sem1_cse.pdf" },
      { id:27, subject:"Physics",        fullName:"Engineering Physics",               year:2024, semester:1, branch:"ME",  pdf:"/pdfs/physics_2024_sem1_me.pdf" },
      { id:28, subject:"Chemistry",      fullName:"Engineering Chemistry",             year:2023, semester:2, branch:"CE",  pdf:"/pdfs/chem_2023_sem2_ce.pdf" },
    ];

    /* ─── Color palette for subject icons ── */
    const ICON_COLORS = [
      { bg: '#fdf0ea', text: '#c84b2f' },
      { bg: '#eef4fd', text: '#2563b8' },
      { bg: '#edf7f2', text: '#1d7a52' },
      { bg: '#f5f0fd', text: '#6b35b8' },
      { bg: '#fdf5e0', text: '#b87a12' },
      { bg: '#fdeaef', text: '#b82545' },
    ];

    function iconColor(id) {
      return ICON_COLORS[(id - 1) % ICON_COLORS.length];
    }

    /* ─── State ──────────────────────────── */
    let query   = '';
    let selYear = '';
    let selSem  = '';
    let selBranch = '';
    let activePdf = '';

    /* ─── Init ───────────────────────────── */
    document.addEventListener('DOMContentLoaded', () => {
      populateFilters();
      updateStats();
      render();
    });

    function populateFilters() {
      const years    = [...new Set(papers.map(p => p.year))].sort((a,b) => b-a);
      const sems     = [...new Set(papers.map(p => p.semester))].sort((a,b) => a-b);
      const branches = [...new Set(papers.map(p => p.branch))].sort();

      const fy = document.getElementById('filter-year');
      years.forEach(y => fy.innerHTML += `<option value="${y}">${y}</option>`);

      const fs = document.getElementById('filter-sem');
      sems.forEach(s => fs.innerHTML += `<option value="${s}">Semester ${s}</option>`);

      const fb = document.getElementById('filter-branch');
      branches.forEach(b => fb.innerHTML += `<option value="${b}">${b}</option>`);
    }

    function updateStats() {
      document.getElementById('stat-papers').textContent   = papers.length + '+';
      document.getElementById('stat-subjects').textContent = new Set(papers.map(p => p.subject)).size + '+';
      document.getElementById('stat-branches').textContent = new Set(papers.map(p => p.branch)).size;
      document.getElementById('nav-count').textContent     = papers.length + ' Papers';
    }

    /* ─── Filter Logic ───────────────────── */
    function handleSearch(val) {
      query = val.trim().toLowerCase();
      render();
    }

    function applyFilters() {
      selYear   = document.getElementById('filter-year').value;
      selSem    = document.getElementById('filter-sem').value;
      selBranch = document.getElementById('filter-branch').value;
      render();
    }

    function clearFilters() {
      query = '';
      selYear = '';
      selSem  = '';
      selBranch = '';
      document.getElementById('search-input').value = '';
      document.getElementById('filter-year').value   = '';
      document.getElementById('filter-sem').value    = '';
      document.getElementById('filter-branch').value = '';
      render();
    }

    function filtered() {
      return papers.filter(p => {
        const matchQ  = !query || p.subject.toLowerCase().includes(query) || p.fullName.toLowerCase().includes(query) || p.branch.toLowerCase().includes(query);
        const matchY  = !selYear   || p.year     === parseInt(selYear);
        const matchS  = !selSem    || p.semester  === parseInt(selSem);
        const matchB  = !selBranch || p.branch    === selBranch;
        return matchQ && matchY && matchS && matchB;
      });
    }

    /* ─── Render ─────────────────────────── */
    function render() {
      const list  = filtered();
      const grid  = document.getElementById('cards-grid');
      const count = document.getElementById('result-count');

      count.textContent = list.length === papers.length
        ? `Showing all ${papers.length} papers`
        : `${list.length} of ${papers.length} papers`;

      if (list.length === 0) {
        grid.innerHTML = `
          <div class="empty-state">
            <div class="empty-icon">🔍</div>
            <h3>No papers found</h3>
            <p>Try a different search term or clear the filters.</p>
          </div>`;
        return;
      }

      grid.innerHTML = list.map((p, idx) => {
        const col = iconColor(p.id);
        const initials = p.subject.slice(0, 2).toUpperCase();
        return `
          <article class="paper-card" style="animation-delay:${idx * 0.04}s">
            <div class="card-top">
              <div class="subject-icon" style="background:${col.bg}; color:${col.text};">${initials}</div>
              <span class="card-year-badge">${p.year}</span>
            </div>
            <div>
              <div class="card-subject">${p.subject}</div>
              <div class="card-subject-full">${p.fullName}</div>
            </div>
            <div class="card-meta">
              <span class="meta-pill pill-branch">${p.branch}</span>
              <span class="meta-pill pill-sem">Semester ${p.semester}</span>
            </div>
            <hr class="card-divider" />
            <div class="card-footer">
              <button class="btn-view" onclick="openModal(${p.id})">
                <span>View PDF</span>
                <span>↗</span>
              </button>
              <button class="btn-download" title="Open PDF" onclick="openPdfDirect('${p.pdf}', '${escape(p.subject)} ${p.year}')">
                ⤓
              </button>
            </div>
          </article>`;
      }).join('');
    }

    /* ─── Modal ──────────────────────────── */
    function openModal(id) {
      const p = papers.find(x => x.id === id);
      if (!p) return;
      activePdf = p.pdf;
      document.getElementById('modal-subject-title').textContent = `${p.subject} – ${p.fullName}`;
      document.getElementById('modal-meta').textContent          = `${p.branch} · Semester ${p.semester} · ${p.year}`;
      document.getElementById('modal-pdf-note').innerHTML        =
        `PDF path: <code>${p.pdf}</code><br>Add your PDF file to the project folder and it will render here.`;
      document.getElementById('modal-overlay').classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      document.getElementById('modal-overlay').classList.remove('open');
      document.body.style.overflow = '';
      activePdf = '';
    }

    function closeModalOnOverlay(e) {
      if (e.target === document.getElementById('modal-overlay')) closeModal();
    }

    function openPdfInTab() {
      if (activePdf) window.open(activePdf, '_blank');
    }

    function openPdfDirect(path, name) {
      window.open(path, '_blank');
    }

    /* ─── Keyboard ───────────────────────── */
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeModal();
    });

    /* ─── Scroll Top ─────────────────────── */
    window.addEventListener('scroll', () => {
      document.getElementById('scroll-top').classList.toggle('visible', window.scrollY > 400);
    });

    function scrollToLibrary() {
      document.getElementById('library').scrollIntoView({ behavior: 'smooth' });
    }

    function showAll() {
      clearFilters();
      scrollToLibrary();
    }
  