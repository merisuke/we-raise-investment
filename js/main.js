/* =============================
   We Raise — AI Trading Bot — main.js
   ============================= */

/* ── Language toggle ── */
const TRANSLATIONS = {
  ja: {
    'nav.technology': 'TECHNOLOGY',
    'nav.features':   'FEATURES',
    'nav.performance':'PERFORMANCE',
    'nav.team':       'TEAM',
    'nav.contact':    'CONTACT',
    'nav.company':    '会社情報',
    'hero.tagline':   'AI TRADING. AUTOMATED PRECISION.<br>MAXIMIZED RETURNS.',
    'hero.desc':      'We RaiseのAIトレーディングボットは、レジーム切り替え型エンジンが市場環境をリアルタイムで判別し、最適な戦略で24時間自動売買を行います。感情に左右されない、データドリブンなトレードを実現。',
    'hero.btn':       'DISCOVER MORE',
    'badge.1.en':     'REGIME-SWITCHING AI',
    'badge.1.ja':     'マーケット適応型AI',
    'badge.2.en':     'AUTO RISK MANAGEMENT',
    'badge.2.ja':     '自動リスク管理',
    'badge.3.en':     '24/7 AUTOMATED',
    'badge.3.ja':     '24時間自動売買',
    'tech.label':     'Our Core',
    'tech.title':     'Technology',
    'tech.desc':      'AIと精緻なリスク管理ロジックを組み合わせた、次世代の自動売買システム。市場環境が変わっても、Botは最適解を選び続けます。',
    'tech.1.title':   'Regime-Switching AI',
    'tech.1.desc':    '膨大なデータを1秒単位で解析し、Bull・Bear・Range・Crashの4つの市場環境を自動判別。相場の局面に応じた戦略へリアルタイムで切り替えます。',
    'tech.2.title':   'Precision Risk Control',
    'tech.2.desc':    '損切りは自動実行。リスクリワードレシオ1:1.45を基本設計とし、50%以上の勝率で着実に利益が積み上がります。利益が出ている局面ではトレイリングストップで最大限に伸ばします。',
    'tech.3.title':   'Full Transparency',
    'tech.3.desc':    'AIサポートセンターがトレード根拠を即時回答。毎日届く日次レポートには取引結果・市場動向・今後の予測を掲載し、ユーザーの学習と信頼を支えます。',
    'feat.label':     'What Sets Us Apart',
    'feat.title':     'Key Features',
    'feat.desc':      '4つのコア機能が連携し、あらゆる相場環境で安定したパフォーマンスを発揮します。',
    'feat.1.title':   '⚡ レジーム切り替え型AIエンジン',
    'feat.1.desc':    '膨大なデータを1秒単位で解析し、4つの市場環境を自動判別して戦略を切り替えます。',
    'feat.2.title':   '自動リスク管理',
    'feat.2.desc':    '損切りは自動実行。リスクリワードレシオ1:1.45を基本とし、50%以上の勝率で利益が積み上がる設計。利益局面ではシグナルの強さに応じてトレイリングストップが自動発動し、利益を最大限に伸ばします。',
    'feat.3.title':   'AIサポートセンター',
    'feat.3.desc':    '「なぜこの取引が行われたのか」— ユーザーが疑問を投げかけると、AIがエントリー根拠を自動で回答。トレード内容を深く理解できる透明性の高いサポートを提供します。',
    'feat.4.title':   '日次レポート',
    'feat.4.desc':    'その日の取引結果とともに、関連する社会情勢・今後の市場予測を毎日配信。顧客満足度と学習意欲の向上を支え、ユーザーが市場を深く理解する力を育てます。',
    'num.label':      'System Specs',
    'num.title':      'Performance by Numbers',
    'num.1.label':    'Market Regimes\n相場環境を自動判別',
    'num.2.label':    'Risk-Reward Ratio\n基本リスクリワード比',
    'num.3.label':    'Win Rate Design\n設計上の勝率',
    'num.4.label':    'Automated Trading\n完全自動売買',
    'about.label':    'Who We Are',
    'about.title':    'About We Raise',
    'about.desc':     'We Raiseは、AIを活用したトレーディングボットシステムの開発・提供を行う会社です。感情に左右されないデータドリブンなトレードを実現し、誰もが高度な自動売買を利用できる環境を提供します。',
    'about.li1':      'レジーム切り替え型AIエンジン搭載',
    'about.li2':      '自動リスク管理・トレイリングストップ対応',
    'about.li3':      'AIサポートセンターによる透明性の高いサービス',
    'about.li4':      '日次レポートで市場理解をサポート',
    'about.btn':      '会社概要を見る',
    'about.badge':    '設立',
    'contact.label':  'お問い合わせ',
    'contact.title':  'Contact Us',
    'contact.desc':   'ボットシステムのご導入やご質問は、お気軽にお問い合わせください。',
    'contact.h3':     'Our Office',
    'contact.addr':   'Dubai, United Arab Emirates',
    'contact.email':  'info@weraise.com',
    'form.name':      'お名前',
    'form.name.ph':   'お名前',
    'form.email':     'メールアドレス',
    'form.email.ph':  'メールアドレス',
    'form.inquiry':   'お問い合わせ種別',
    'form.opt0':      '種別を選択',
    'form.opt1':      'ボットシステムのご相談',
    'form.opt2':      'テクニカルサポート',
    'form.opt3':      'パートナーシップ',
    'form.opt4':      'その他',
    'form.message':   'メッセージ',
    'form.message.ph':'メッセージ',
    'form.submit':    '送信する',
    'footer.copy':    '© 2025 We Raise. All rights reserved.',
    'team.label':     'Our People',
    'team.title':     'Team Members',
    'team.max.role':     '最高投資・トレーディング責任者（CITO）',
    'team.max.profile':  '<li>20年以上の金融市場における専門知識</li><li>高度なリスク管理と体系的なトレーディング戦略</li><li>実績あるパフォーマンス</li><li>市場サイクル・トレンド分析のスペシャリスト</li><li>トップ住宅ローン営業 — 5年</li><li>不動産エージェント — 5年</li><li>不動産投資 — 2016年より</li><li>外国為替・金トレーディング — 2020年より</li>',
    'team.ayaka.role':   'CEO',
    'team.ayaka.profile':'<li>起業家</li><li>再生医療クリニック顧問</li><li>美容商材開発・製造販売・輸出</li><li>3児の母。子育て経験をもとにした次世代の教育のためのNPO法人、公益財団法人の設立準備中</li>',
    'team.eriko.role':   'CTO・オペレーション管理',
    'team.eriko.profile':'<li>大手外資系IT企業で10年システムエンジニアとして勤務</li><li>法人2社経営</li><li>2022年より暗号資産投資を学び、個人資産を暗号資産に投資</li>',
    'team.keisuke.role':    'エンタープライズ・サービス・コンサルタント',
    'team.keisuke.profile': '<li>ドバイ在住10年以上</li><li>2021年に現地で貿易会社を設立</li><li>日本企業約10社の法人設立支援</li><li>包丁・食器・調理器具を卸す専門商社を経営</li><li>ビジネス支援や翻訳にも対応</li>',
  },
  en: {
    'nav.technology': 'TECHNOLOGY',
    'nav.features':   'FEATURES',
    'nav.performance':'PERFORMANCE',
    'nav.team':       'TEAM',
    'nav.contact':    'CONTACT',
    'nav.company':    'Company',
    'hero.tagline':   'AI TRADING. AUTOMATED PRECISION.<br>MAXIMIZED RETURNS.',
    'hero.desc':      'We Raise\'s AI trading bot uses a regime-switching engine to identify market conditions in real time and execute the optimal strategy 24/7 — emotion-free, data-driven trading at its best.',
    'hero.btn':       'DISCOVER MORE',
    'badge.1.en':     'REGIME-SWITCHING AI',
    'badge.1.ja':     'Market-Adaptive AI',
    'badge.2.en':     'AUTO RISK MANAGEMENT',
    'badge.2.ja':     'Automated Protection',
    'badge.3.en':     '24/7 AUTOMATED',
    'badge.3.ja':     'Always On',
    'tech.label':     'Our Core',
    'tech.title':     'Technology',
    'tech.desc':      'A next-generation automated trading system combining AI intelligence with precision risk management logic. No matter how the market shifts, the bot keeps selecting the optimal move.',
    'tech.1.title':   'Regime-Switching AI',
    'tech.1.desc':    'Analyzes massive data streams every second to automatically identify four distinct market regimes — Bull, Bear, Range, and Crash — and switches strategy in real time.',
    'tech.2.title':   'Precision Risk Control',
    'tech.2.desc':    'Stop-losses execute automatically. With a base risk-reward ratio of 1:1.45 and a win-rate design above 50%, profits compound steadily. Trailing stops maximize gains when positions run in your favor.',
    'tech.3.title':   'Full Transparency',
    'tech.3.desc':    'The AI Support Center instantly explains every trade. Daily reports deliver results, market context, and forward-looking forecasts — building user confidence and market knowledge.',
    'feat.label':     'What Sets Us Apart',
    'feat.title':     'Key Features',
    'feat.desc':      'Four core features working in concert to deliver consistent performance across all market environments.',
    'feat.1.title':   '⚡ Regime-Switching AI Engine',
    'feat.1.desc':    'Processes massive data every second to automatically detect four market conditions and switch strategy accordingly.',
    'feat.2.title':   'Automated Risk Management',
    'feat.2.desc':    'Automatic stop-losses, a 1:1.45 risk-reward ratio, and a 50%+ win-rate design keep losses controlled. When trades run profitable, the trailing stop activates based on signal strength to maximize returns.',
    'feat.3.title':   'AI Support Center',
    'feat.3.desc':    '"Why was this trade placed?" — ask the AI and receive an instant explanation of the entry rationale. Transparent, accountable, and educational support for every user.',
    'feat.4.title':   'Daily Reports',
    'feat.4.desc':    'Every day: trade results, relevant global news, and market forecasts delivered to your inbox. Designed to boost satisfaction and deepen users\' understanding of the markets.',
    'num.label':      'System Specs',
    'num.title':      'Performance by Numbers',
    'num.1.label':    'Market Regimes\nAuto-detected by AI',
    'num.2.label':    'Risk-Reward Ratio\nBase design',
    'num.3.label':    'Win Rate Design\nBuilt-in target',
    'num.4.label':    'Automated Trading\nAlways running',
    'about.label':    'Who We Are',
    'about.title':    'About We Raise',
    'about.desc':     'We Raise develops and provides AI-powered trading bot systems that enable emotion-free, data-driven trading. Our mission is to make sophisticated automated trading accessible to everyone.',
    'about.li1':      'Regime-switching AI engine',
    'about.li2':      'Auto risk management with trailing stop',
    'about.li3':      'Transparent service via AI Support Center',
    'about.li4':      'Daily reports for continuous market education',
    'about.btn':      'Company Profile',
    'about.badge':    'Since',
    'contact.label':  'Get In Touch',
    'contact.title':  'Contact Us',
    'contact.desc':   'Interested in our bot system? Our team is ready to answer your questions.',
    'contact.h3':     'Our Office',
    'contact.addr':   'Dubai, United Arab Emirates',
    'contact.email':  'info@weraise.com',
    'form.name':      'Full Name',
    'form.name.ph':   'Full Name',
    'form.email':     'Email Address',
    'form.email.ph':  'Email Address',
    'form.inquiry':   'Inquiry Type',
    'form.opt0':      'Select inquiry type',
    'form.opt1':      'Bot System Inquiry',
    'form.opt2':      'Technical Support',
    'form.opt3':      'Partnership',
    'form.opt4':      'General Inquiry',
    'form.message':   'Message',
    'form.message.ph':'Message',
    'form.submit':    'Send Message',
    'footer.copy':    '© 2025 We Raise. All rights reserved.',
    'team.label':     'Our People',
    'team.title':     'Team Members',
    'team.max.role':     'Chief Investment &amp; Trading Officer (CITO)',
    'team.max.profile':  '<li>20+ years of expertise in financial markets</li><li>Advanced risk management and systematic trading strategies</li><li>Proven track record of performance</li><li>Market cycle &amp; trend analysis specialist</li><li>Top Mortgage Salesperson — 5 years</li><li>Real Estate Agent — 5 years</li><li>Real Estate Investment — Since 2016</li><li>Forex &amp; Gold Trading — Since 2020</li>',
    'team.ayaka.role':   'CEO',
    'team.ayaka.profile':'<li>Entrepreneur</li><li>Regenerative Medicine Clinic Advisor</li><li>Beauty product development, manufacturing, sales &amp; export</li><li>Mother of 3 — preparing to establish an NPO &amp; public interest foundation for next-generation education</li>',
    'team.eriko.role':   'CTO &amp; Operations Management',
    'team.eriko.profile':'<li>10 years as a systems engineer at a major foreign IT company</li><li>Management of 2 companies</li><li>Studying crypto asset investment since 2022, investing personal assets in crypto</li>',
    'team.keisuke.role':    'Enterprise Services Consultant',
    'team.keisuke.profile': '<li>10+ years living in Dubai</li><li>Established a trading company in Dubai in 2021</li><li>Supported ~10 Japanese companies in corporate establishment</li><li>Running a wholesale business for knives, tableware &amp; cooking utensils</li><li>Business support &amp; translation services</li>',
  }
};

let currentLang = localStorage.getItem('lang') || 'ja';

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const text = TRANSLATIONS[lang][key];
    if (text !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else {
        el.innerHTML = text.replace(/\n/g, '<br>');
      }
    }
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

/* ── Sticky header ── */
function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── Active nav link ── */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  if (!sections.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
}

/* ── Scroll reveal ── */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => observer.observe(el));
}

/* ── Counter animation ── */
function animateCounters() {
  document.querySelectorAll('.stat-number[data-target]').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const value = target * ease;
      el.textContent = (Number.isInteger(target) ? Math.round(value) : value.toFixed(1)) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

function initCounters() {
  const section = document.getElementById('numbers');
  if (!section) return;
  let triggered = false;

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !triggered) {
      triggered = true;
      animateCounters();
    }
  }, { threshold: 0.3 });

  observer.observe(section);
}

/* ── Mobile nav ── */
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav  = document.querySelector('.mobile-nav');
  const closeBtn   = document.querySelector('.mobile-nav-close');
  if (!hamburger || !mobileNav) return;

  const open  = () => { mobileNav.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = () => { mobileNav.classList.remove('open'); document.body.style.overflow = ''; };

  hamburger.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
}

/* ── Contact form ── */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = currentLang === 'ja' ? '送信しました！' : 'Message Sent!';
    btn.disabled = true;
    btn.style.opacity = '.7';
    setTimeout(() => {
      btn.textContent = TRANSLATIONS[currentLang]['form.submit'];
      btn.disabled = false;
      btn.style.opacity = '';
      form.reset();
    }, 3000);
  });
}

/* ── Lang toggle buttons ── */
function initLangToggle() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initActiveNav();
  initReveal();
  initCounters();
  initMobileNav();
  initContactForm();
  initLangToggle();
  applyLang(currentLang);
});
