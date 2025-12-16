/*
 * TRA CỨU ĐỊNH KHOẢN KẾ TOÁN – TT200
 */

let accounts = [];

// Load data
fetch("all_accounts.json")
  .then(res => res.json())
  .then(json => {
    accounts = json;
    console.log("Loaded " + accounts.length + " accounts");
  })
  .catch(err => console.error("Load error:", err));

// Search handler
document.getElementById("search").addEventListener("input", function () {
  const keyword = this.value.trim().toLowerCase();
  const results = document.getElementById("results");
  results.innerHTML = "";

  if (!keyword) return;

  searchAccounts(accounts, keyword, results);
});

function searchAccounts(accountList, keyword, results, parent = null) {
  accountList.forEach(acc => {
    const match =
      (acc.ma && acc.ma.includes(keyword)) ||
      (acc.ten && acc.ten.toLowerCase().includes(keyword));

    if (match) {
      results.appendChild(renderAccount(acc, parent));
    }

    if (acc.tai_khoan_con && acc.tai_khoan_con.length > 0) {
      searchAccounts(acc.tai_khoan_con, keyword, results, acc);
    }
  });
}

function renderAccount(acc, parent = null) {
  const card = document.createElement("div");
  card.className = parent ? "card sub" : "card";

  let examples = "<li>Chưa có ví dụ</li>";
  if (Array.isArray(acc.vi_du_dinh_khoan) && acc.vi_du_dinh_khoan.length) {
    examples = acc.vi_du_dinh_khoan
      .map(v => `<li><strong>${v.nghiep_vu}:</strong> ${v.dinh_khoan}</li>`)
      .join("");
  }

  let html = `
    <div class="card-ten">
      <span class="card-ma">${acc.ma}</span>
      ${acc.ten}
    </div>
  `;

  if (parent) {
    html += `<p class="small text-muted">Thuộc: <strong>${parent.ma} – ${parent.ten}</strong></p>`;
  }

  if (acc.loai_tai_khoan) {
    html += `<p><strong>Loại:</strong> ${acc.loai_tai_khoan}</p>`;
  }

  if (acc.ban_chat) {
    html += `<p><strong>Bản chất:</strong> ${acc.ban_chat}</p>`;
  }

  if (acc.pham_vi_su_dung) {
    html += `<p><strong>Phạm vi:</strong> ${acc.pham_vi_su_dung}</p>`;
  }

  if (acc.ket_cau) {
    html += `
      <p><strong>Kết cấu:</strong></p>
      <ul class="structure-list">
        <li class="card-diem-dung"><strong>Nợ:</strong> ${acc.ket_cau.no}</li>
        <li class="card-diem-co"><strong>Có:</strong> ${acc.ket_cau.co}</li>
      </ul>
    `;
  }

  if (acc.can_cu) {
    html += `<p><strong>Căn cứ:</strong> ${acc.can_cu}</p>`;
  }

  html += `
    <details>
      <summary>Ví dụ</summary>
      <ul>${examples}</ul>
    </details>
  `;

  card.innerHTML = html;
  return card;
}
