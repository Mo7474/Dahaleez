const suspects = [
  { name: "سارة يسري", reason: "الكاميرات تثبت وجودها بالكواليس زمن الواقعة.", guilty: false },
  { name: "أدهم الحربي", reason: "كان مدير المرافق الفني.", guilty: false },
  { name: "ياسر العامري", reason: "هو المنفذ المباشر.", guilty: true },
  { name: "مهند خالد", reason: "المحرض والعقل المدبر.", guilty: true }
];

const choicesDiv = document.getElementById("choices");
suspects.forEach((s, index) => {
  choicesDiv.innerHTML += `
    <label><input type="checkbox" id="suspect${index}"> ${s.name}</label><br>
  `;
});

function checkChoice(){
  const selected = suspects.filter((s, i) => document.getElementById(`suspect${i}`).checked);
  const resultDiv = document.getElementById("result");
  if(selected.length === 0){
    resultDiv.innerHTML = "<div class='result fail'>اختر مشتبه به واحد على الأقل!</div>";
    return;
  }
  const allCorrect = selected.every(s => s.guilty) && selected.length === suspects.filter(s => s.guilty).length;
  if(allCorrect){
    resultDiv.innerHTML = "<div class='result success'>أحسنت! ✅ لقد اكتملت العدالة.</div>";
  } else {
    let reasons = selected.map(s => `- ${s.name}: ${s.reason}`).join("<br>");
    resultDiv.innerHTML = `<div class='result fail'>لو كان للمجني عليه صوت... لقال لك الآن: لقد خذلتني.<br>${reasons}</div>`;
  }
}
