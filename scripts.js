// File: scripts.js
// Đăng nhập/Đăng ký: báo thành công và chuyển trang
document.getElementById("loginBtn").addEventListener("click", function() {
  alert("Đăng nhập thành công!");
  window.location.href = "home.html";
});
document.getElementById("registerBtn").addEventListener("click", function() {
  alert("Đăng ký thành công!");
  window.location.href = "home.html";
});
// Slider tự động
let slides = document.querySelectorAll('.slider .slide');
let current = 0;
function showSlide(idx) {
  slides.forEach(img => img.classList.remove('active'));
  slides[idx].classList.add('active');
}
showSlide(current);
setInterval(function() {
  current = (current + 1) % slides.length;
  showSlide(current);
}, 3000);
// Bật/tắt chế độ tối
document.querySelectorAll('#themeToggle').forEach(btn => {
  btn.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
  });
});
