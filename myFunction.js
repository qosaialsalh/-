// 🟣 دالة عرض وإخفاء التفاصيل
function toggleDetails(id) {
  const detailsRow = document.getElementById(id);
  if (detailsRow.style.display === "table-row") {
    detailsRow.style.display = "none";
  } else {
    detailsRow.style.display = "table-row";
  }
}

// 🟣 دالة التحقق من النموذج في صفحة إضافة تطبيق
function validateForm() {
  const name = document.getElementById('appName').value.trim();
  const company = document.getElementById('company').value.trim();
  const url = document.getElementById('url').value.trim();
  const free = document.getElementById('free').value;
  const field = document.getElementById('field').value;
  const desc = document.getElementById('desc').value.trim();

  if (!name || !company || !url || !free || !field || !desc) {
    alert("⚠️ الرجاء تعبئة جميع الحقول قبل الإرسال.");
    return false;
  }

  document.getElementById('successMsg').style.display = "block";

  // مؤقتاً فقط – في مشروع فعلي ممكن ترجعين للصفحة الرئيسية
  setTimeout(() => {
    window.location.href = "index.html"; // رجوع للصفحة الأساسية
  }, 1500);

  return false; // منع الإرسال الفعلي (بدون خادم)
}