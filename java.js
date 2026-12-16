/**
 * Resume & Portfolio Interactive Script
 * เจ้าของเรซูเม่: นายธนภัทร แสงอินทร์
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. ระบบสลับโหมดมืด / โหมดสว่าง (Theme Toggle)
  // ==========================================
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');
  const themeLabel = document.getElementById('themeLabel');

  const applyTheme = (theme) => {
    if (theme === 'dark') {
      htmlEl.classList.add('dark');
      themeIcon.textContent = '☀️';
      themeLabel.textContent = 'โหมดสว่าง';
    } else {
      htmlEl.classList.remove('dark');
      themeIcon.textContent = '🌙';
      themeLabel.textContent = 'โหมดมืด';
    }
    localStorage.setItem('thanaphat_theme', theme);
  };

  // โหลดธีมที่เคยบันทึกไว้ หรืออิงตามค่าของระบบ
  const savedTheme = localStorage.getItem('thanaphat_theme');
  if (savedTheme) {
    applyTheme(savedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  } else {
    applyTheme('light');
  }

  themeToggleBtn.addEventListener('click', () => {
    const isDark = htmlEl.classList.contains('dark');
    applyTheme(isDark ? 'light' : 'dark');
  });

  // ==========================================
  // 2. ระบบแจ้งเตือน Toast Notification
  // ==========================================
  const toastEl = document.getElementById('toastNotification');
  const toastIcon = document.getElementById('toastIcon');
  const toastText = document.getElementById('toastText');
  let toastTimer = null;

  const showToast = (message, icon = '✅') => {
    toastIcon.textContent = icon;
    toastText.textContent = message;
    toastEl.classList.remove('translate-y-16', 'opacity-0');
    toastEl.classList.add('translate-y-0', 'opacity-100');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('translate-y-0', 'opacity-100');
      toastEl.classList.add('translate-y-16', 'opacity-0');
    }, 2800);
  };

  // ==========================================
  // 3. ระบบคลิกเพื่อคัดลอกข้อมูลติดต่อ (Copy to Clipboard)
  // ==========================================
  const copyButtons = document.querySelectorAll('.copy-item');
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const textToCopy = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(textToCopy);
        showToast(`คัดลอก "${textToCopy}" เรียบร้อยแล้ว`, '📋');
      } catch (err) {
        // Fallback กรณีเบราว์เซอร์ไม่อนุญาต Clipboard API
        const tempInput = document.createElement('input');
        tempInput.value = textToCopy;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showToast(`คัดลอก "${textToCopy}" เรียบร้อยแล้ว`, '📋');
      }
    });
  });

  // ==========================================
  // 4. อนิเมชันหลอดทักษะ (Skill Bars - 50%)
  // ==========================================
  const skillFills = document.querySelectorAll('.skill-fill');

  const animateSkills = () => {
    skillFills.forEach((bar) => {
      bar.style.width = '0%';
      const targetWidth = bar.getAttribute('data-width') || '50%';
      requestAnimationFrame(() => {
        setTimeout(() => {
          bar.style.width = targetWidth;
        }, 80);
      });
    });
  };

  // ==========================================
  // 5. ระบบสลับแท็บเลือกหน้าต่างๆ (Tab Navigation)
  // ==========================================
  const tabButtons = document.querySelectorAll('.tab-btn');
  const sections = document.querySelectorAll('[data-section]');
  const gotoTabTriggers = document.querySelectorAll('[data-goto-tab]');

  const switchTab = (selectedTab) => {
    // อัปเดตสถานะปุ่ม Tab
    tabButtons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-tab') === selectedTab;
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');

      if (isMatch) {
        btn.classList.add('bg-emerald-600', 'text-white', 'shadow-sm');
        btn.classList.remove('text-slate-600', 'dark:text-slate-300', 'hover:bg-emerald-50', 'dark:hover:bg-slate-800');
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      } else {
        btn.classList.remove('bg-emerald-600', 'text-white', 'shadow-sm');
        btn.classList.add('text-slate-600', 'dark:text-slate-300', 'hover:bg-emerald-50', 'dark:hover:bg-slate-800');
      }
    });

    // แสดง/ซ่อนส่วนเนื้อหาตามแท็บที่เลือก
    sections.forEach((sec) => {
      const sectionName = sec.getAttribute('data-section');
      if (selectedTab === 'all' || sectionName === selectedTab) {
        sec.classList.remove('hidden');
        // รีเซ็ตคลาสอนิเมชันให้เล่นใหม่ทุกครั้งที่สลับหน้า
        sec.classList.remove('tab-panel');
        void sec.offsetWidth;
        sec.classList.add('tab-panel');
      } else {
        sec.classList.add('hidden');
      }
    });

    // รีเพลย์หลอดทักษะเมื่อเข้าหน้า "ทั้งหมด" หรือ "ทักษะ"
    if (selectedTab === 'all' || selectedTab === 'skills') {
      animateSkills();
    }
  };

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      switchTab(targetTab);
    });
  });

  // ปุ่มลัดด้านบนขวา (ติดต่อผม)
  gotoTabTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetTab = trigger.getAttribute('data-goto-tab');
      switchTab(targetTab);
      const contactSection = document.querySelector('[data-section="contact"]');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // เริ่มต้นอนิเมชันหลอดทักษะตอนโหลดหน้าเว็บ
  animateSkills();

  // ==========================================
  // 6. ระบบแบบฟอร์มส่งข้อความ & บันทึกประวัติใน LocalStorage
  // ==========================================
  const STORAGE_KEY = 'thanaphat_contact_messages';
  const contactForm = document.getElementById('contactForm');
  const senderNameInput = document.getElementById('senderName');
  const senderEmailInput = document.getElementById('senderEmail');
  const messageSubjectInput = document.getElementById('messageSubject');
  const messageBodyInput = document.getElementById('messageBody');
  const formFeedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('submitBtn');
  const submitBtnText = document.getElementById('submitBtnText');
  const mailtoBtn = document.getElementById('mailtoBtn');
  const sentMessagesList = document.getElementById('sentMessagesList');
  const messageCountEl = document.getElementById('messageCount');
  const clearHistoryBtn = document.getElementById('clearHistoryBtn');

  const escapeHTML = (str) =>
    str.replace(/[&<>"']/g, (tag) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[tag]));

  const getSavedMessages = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  };

  const renderMessages = () => {
    const messages = getSavedMessages();
    messageCountEl.textContent = messages.length;

    if (messages.length === 0) {
      clearHistoryBtn.classList.add('hidden');
      sentMessagesList.innerHTML =
        '<p class="text-xs text-slate-400 dark:text-slate-500">ยังไม่มีประวัติข้อความที่ส่งในเบราว์เซอร์นี้</p>';
      return;
    }

    clearHistoryBtn.classList.remove('hidden');
    sentMessagesList.innerHTML = messages
      .map(
        (msg) => `
        <div class="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-slate-800/80 border border-emerald-100 dark:border-slate-700">
          <div class="flex flex-wrap items-center justify-between gap-1 mb-1">
            <span class="font-heading font-semibold text-xs text-emerald-800 dark:text-emerald-300">
              ${escapeHTML(msg.name)} (${escapeHTML(msg.email)})
            </span>
            <span class="text-[11px] text-slate-400">${escapeHTML(msg.timestamp)}</span>
          </div>
          <p class="text-xs font-medium text-slate-700 dark:text-slate-200 mb-0.5">
            หัวข้อ: ${escapeHTML(msg.subject || 'ไม่ได้ระบุหัวข้อ')}
          </p>
          <p class="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line">${escapeHTML(msg.body)}</p>
        </div>
      `
      )
      .join('');
  };

  const showFormFeedback = (type, text) => {
    formFeedback.classList.remove(
      'hidden',
      'bg-rose-50',
      'text-rose-700',
      'border-rose-200',
      'bg-emerald-50',
      'text-emerald-800',
      'border-emerald-200'
    );

    if (type === 'error') {
      formFeedback.classList.add('bg-rose-50', 'text-rose-700', 'border', 'border-rose-200');
    } else {
      formFeedback.classList.add('bg-emerald-50', 'text-emerald-800', 'border', 'border-emerald-200');
    }
    formFeedback.textContent = text;
  };

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = senderNameInput.value.trim();
    const email = senderEmailInput.value.trim();
    const subject = messageSubjectInput.value.trim();
    const body = messageBodyInput.value.trim();

    if (!name || !email || !body) {
      showFormFeedback('error', 'กรุณากรอกชื่อ อีเมล และข้อความให้ครบถ้วน');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showFormFeedback('error', 'กรุณากรอกรูปแบบอีเมลให้ถูกต้อง');
      return;
    }

    // จำลองสถานะกำลังส่งข้อมูล
    submitBtn.disabled = true;
    submitBtnText.textContent = 'กำลังส่งข้อความ...';

    setTimeout(() => {
      const now = new Date();
      const timestamp = now.toLocaleString('th-TH', {
        dateStyle: 'medium',
        timeStyle: 'short',
      });

      try {
        const currentMessages = getSavedMessages();
        currentMessages.unshift({ name, email, subject, body, timestamp });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(currentMessages));

        renderMessages();
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtnText.textContent = 'ส่งข้อความ';

        showFormFeedback('success', 'บันทึกข้อความไว้ในประวัติบนเบราว์เซอร์นี้แล้ว');
        showToast('บันทึกข้อความเรียบร้อยแล้ว', '✉️');
      } catch (err) {
        submitBtn.disabled = false;
        submitBtnText.textContent = 'ส่งข้อความ';
        showFormFeedback('error', 'ไม่สามารถบันทึกข้อความได้ กรุณาลองใหม่อีกครั้ง');
      }
    }, 500);
  });

  // ปุ่มเปิดแอปอีเมล (mailto:)
  mailtoBtn.addEventListener('click', () => {
    const name = senderNameInput.value.trim();
    const subject = messageSubjectInput.value.trim() || 'ติดต่อจากหน้าเว็บพอร์ตโฟลิโอ';
    const body = messageBodyInput.value.trim();
    const fullBody = name ? `จาก: ${name}\n\n${body}` : body;

    const mailtoUrl = `mailto:koreak000444@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;
    window.location.href = mailtoUrl;
  });

  // ปุ่มล้างประวัติข้อความ
  clearHistoryBtn.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    renderMessages();
    showToast('ล้างประวัติข้อความแล้ว', '🗑️');
  });

  // โหลดประวัติข้อความตอนเปิดหน้าเว็บ
  renderMessages();
});