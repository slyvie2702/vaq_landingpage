const RECIPIENT_EMAIL = 'anhquan@sonthuyprinting.com';
const ZALO_PHONE = '0903705339';

const MESSAGES = {
  vi: {
    errName: 'Vui lòng nhập họ tên hoặc tên công ty.',
    errContact: 'Vui lòng nhập số điện thoại hoặc email hợp lệ.',
    errProduct: 'Vui lòng chọn sản phẩm cần in.',
    sending: 'Đang gửi yêu cầu...',
    sentTitle: 'Đã gửi yêu cầu báo giá thành công!',
    sentBody: 'Đội ngũ Sơn Thủy sẽ phản hồi bạn trong vòng 30 phút làm việc.',
    fallbackTitle: 'Yêu cầu báo giá của bạn đã sẵn sàng để gửi:',
    fallbackBody:
      'Biểu mẫu trực tuyến chưa kết nối máy chủ gửi tự động. Nhấn nút bên dưới để mở ứng dụng email, sao chép nội dung hoặc gửi qua Zalo ngay:',
    openMail: 'Mở Email gửi ngay',
    copyBtn: 'Sao chép nội dung',
    copiedBtn: 'Đã sao chép!',
    zaloBtn: 'Gửi qua Zalo',
    submitLabel: 'Gửi yêu cầu báo giá',
    subjectPrefix: 'Yêu cầu báo giá in ấn',
  },
  en: {
    errName: 'Please enter your name or company.',
    errContact: 'Please enter a valid phone number or email.',
    errProduct: 'Please select a print product.',
    sending: 'Sending request...',
    sentTitle: 'Quote request sent successfully!',
    sentBody: 'Our team will reply within 30 business minutes.',
    fallbackTitle: 'Your quote request is ready to send:',
    fallbackBody:
      'Direct form endpoint is not configured yet. Use the buttons below to send via your email app, copy the summary, or message us on Zalo:',
    openMail: 'Send via Email App',
    copyBtn: 'Copy Summary',
    copiedBtn: 'Copied!',
    zaloBtn: 'Open Zalo',
    submitLabel: 'Request Quote',
    subjectPrefix: 'Print Quote Request',
  },
};

function buildSummary(data, isEn) {
  if (isEn) {
    return [
      `Name / Company: ${data.name}`,
      `Phone / Zalo: ${data.phone || 'N/A'}`,
      `Email: ${data.email || 'N/A'}`,
      `Product: ${data.product}`,
      `Quantity & Specs: ${data.quantity || 'To be advised'}`,
      `Notes / File Link: ${data.message || 'None'}`,
    ].join('\n');
  }
  return [
    `Họ tên / Công ty: ${data.name}`,
    `SĐT / Zalo: ${data.phone || 'Chưa cung cấp'}`,
    `Email: ${data.email || 'Chưa cung cấp'}`,
    `Sản phẩm: ${data.product}`,
    `Số lượng & Quy cách: ${data.quantity || 'Cần tư vấn'}`,
    `Ghi chú / Link file: ${data.message || 'Không có'}`,
  ].join('\n');
}

export function initQuoteForms() {
  const forms = document.querySelectorAll('form[data-quote-form]');
  if (!forms.length) return;

  const isEn = document.documentElement.lang === 'en';
  const t = isEn ? MESSAGES.en : MESSAGES.vi;

  // Pre-fill product from URL query ?product=...
  const params = new URLSearchParams(window.location.search);
  const preselectedProduct = params.get('product');

  forms.forEach((form) => {
    const productSelect = form.querySelector('[name="product"]');
    if (productSelect && preselectedProduct) {
      const match = Array.from(productSelect.options).find(
        (opt) => opt.value.toLowerCase() === preselectedProduct.toLowerCase()
      );
      if (match) match.selected = true;
    }

    const statusBox = form.querySelector('.form-status');
    const submitBtn = form.querySelector('button[type="submit"]');

    function setFieldError(fieldName, message) {
      const field = form.querySelector(`[name="${fieldName}"]`);
      const errEl = form.querySelector(`[data-error-for="${fieldName}"]`);
      if (field) field.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (errEl) errEl.textContent = message || '';
    }

    function clearErrors() {
      ['name', 'phone', 'email', 'product', 'message'].forEach((f) => setFieldError(f, ''));
    }

    function showFallback(summary, subject) {
      if (!statusBox) return;
      const mailtoHref = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;
      const zaloHref = `https://zalo.me/${ZALO_PHONE}`;

      statusBox.className = 'form-status visible success';
      statusBox.innerHTML = `
        <strong>${t.fallbackTitle}</strong>
        <p style="margin-top:6px;">${t.fallbackBody}</p>
        <div class="fallback-actions">
          <a href="${mailtoHref}" class="btn-primary btn-sm">${t.openMail}</a>
          <button type="button" class="btn-outline-navy btn-sm" data-copy-summary>${t.copyBtn}</button>
          <a href="${zaloHref}" target="_blank" rel="noopener noreferrer" class="btn-navy btn-sm">${t.zaloBtn}</a>
        </div>
      `;

      const copyBtn = statusBox.querySelector('[data-copy-summary]');
      if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(summary);
            copyBtn.textContent = t.copiedBtn;
          } catch {
            // Fallback select
            copyBtn.textContent = summary.slice(0, 24) + '...';
          }
        });
      }
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearErrors();
      if (statusBox) {
        statusBox.className = 'form-status';
        statusBox.textContent = '';
      }

      const formData = new FormData(form);
      const data = {
        name: String(formData.get('name') || '').trim(),
        phone: String(formData.get('phone') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        product: String(formData.get('product') || '').trim(),
        quantity: String(formData.get('quantity') || '').trim(),
        message: String(formData.get('message') || '').trim(),
      };

      let hasError = false;
      if (!data.name) {
        setFieldError('name', t.errName);
        hasError = true;
      }

      const emailValid = !data.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);
      const phoneValid = data.phone.replace(/[^\d]/g, '').length >= 8;
      if ((!data.phone && !data.email) || (!phoneValid && !data.email) || !emailValid) {
        setFieldError(data.email && !emailValid ? 'email' : 'phone', t.errContact);
        hasError = true;
      }

      if (!data.product) {
        setFieldError('product', t.errProduct);
        hasError = true;
      }

      if (hasError) return;

      const summary = buildSummary(data, isEn);
      const subject = `${t.subjectPrefix}: ${data.product} — ${data.name}`;

      // Optional endpoint: configure VITE_FORM_ENDPOINT (Formspree / Web3Forms) or data-endpoint on <form>
      const endpoint = form.dataset.endpoint || import.meta.env.VITE_FORM_ENDPOINT || '';

      if (!endpoint) {
        showFallback(summary, subject);
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t.sending;
      }

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...data,
            _subject: subject,
          }),
        });

        if (res.ok) {
          if (statusBox) {
            statusBox.className = 'form-status visible success';
            statusBox.innerHTML = `<strong>${t.sentTitle}</strong><p style="margin-top:4px;">${t.sentBody}</p>`;
          }
          form.reset();
        } else {
          showFallback(summary, subject);
        }
      } catch {
        showFallback(summary, subject);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = t.submitLabel;
        }
      }
    });
  });
}
