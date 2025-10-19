document.addEventListener("DOMContentLoaded", () => {
  const surpriseButton = document.getElementById("surprise-button");
  const greetingText = document.getElementById("greeting-text");
  const countdownElement = document.getElementById("countdown");
  const sparkleBackground = document.getElementById("sparkle-background");

  // --- HIỆU ỨNG NỀN LẤP LÁNH ---
  function createSparkle() {
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";
    sparkleBackground.appendChild(sparkle);

    const size = Math.random() * 4 + 2; // Kích thước từ 2px đến 6px
    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;
    sparkle.style.left = `${Math.random() * 100}vw`;
    sparkle.style.top = `${Math.random() * 100}vh`;
    sparkle.style.animationDelay = `${Math.random() * 2}s`; // Delay ngẫu nhiên
    sparkle.style.animationDuration = `${Math.random() * 3 + 2}s`; // Duration ngẫu nhiên

    // Xóa sparkle sau khi hoàn thành animation để tránh quá tải DOM
    sparkle.addEventListener("animationend", () => {
      sparkle.remove();
      createSparkle(); // Tạo sparkle mới liên tục
    });
  }

  for (let i = 0; i < 70; i++) {
    // Tạo 70 hạt lấp lánh ban đầu
    createSparkle();
  }

  // --- HIỆU ỨNG BỤNG NỔ TRÁI TIM KHI BẤM NÚT ---
  function createHeartBurst(x, y) {
    const burstContainer = document.createElement("div");
    burstContainer.id = "burst-effect-container";
    document.body.appendChild(burstContainer);

    const numberOfHearts = 60; // Số lượng trái tim bay ra

    for (let i = 0; i < numberOfHearts; i++) {
      const heart = document.createElement("div");
      heart.className = "heart-particle";
      burstContainer.appendChild(heart);

      heart.style.left = `${x}px`;
      heart.style.top = `${y}px`;
      heart.style.opacity = 1;

      const angle = Math.random() * Math.PI * 2; // Góc ngẫu nhiên
      const distance = Math.random() * 120 + 80; // Khoảng cách bay xa
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance;
      const rotateDeg = Math.random() * 360;

      heart.style.setProperty("--dx", `${dx}px`);
      heart.style.setProperty("--dy", `${dy}px`);
      heart.style.setProperty("--deg", `${rotateDeg}deg`);

      heart.style.animation = `burstFly 1.5s ease-out forwards`;
      heart.style.animationDelay = `${Math.random() * 0.3}s`; // Bay ra hơi lệch nhau

      heart.addEventListener("animationend", () => heart.remove());
    }

    setTimeout(() => burstContainer.remove(), 1600); // Xóa container sau khi hiệu ứng kết thúc
  }

  // --- HÀM CHÍNH KHI BẤM NÚT ---
  function showSurpriseMessage() {
    if (surpriseButton.disabled) return;

    // Lấy vị trí nút để trái tim bay ra từ đó
    const rect = surpriseButton.getBoundingClientRect();
    createHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);

    // Thay đổi nội dung lời chúc
    const specialMessage = `
            Mẹ yêu dấu, con chúc Mẹ một ngày 20-10 thật ấm áp và tràn đầy niềm vui! ❤️<br>
            Mẹ không chỉ là người mẹ tuyệt vời nhất mà còn là người phụ nữ mạnh mẽ, truyền cảm hứng cho con mỗi ngày. Con tự hào về Mẹ và luôn biết ơn những gì Mẹ đã hy sinh. <br>
            Mãi yêu Mẹ! 😘
        `;

    greetingText.innerHTML = specialMessage;
    greetingText.style.color = "var(--primary-color)"; // Chữ màu hồng
    greetingText.style.fontSize = "1.7em";
    greetingText.style.fontWeight = "bold";
    greetingText.style.textShadow = "1px 1px 3px rgba(0,0,0,0.3)";
    greetingText.style.animation = "fadeInText 1s ease-out forwards"; // Hiệu ứng hiện dần lại

    // Vô hiệu hóa nút sau khi bấm
    surpriseButton.disabled = true;
    surpriseButton.style.backgroundColor = "var(--secondary-color)";
    surpriseButton.innerHTML = "Mẹ đã nhận được quà rồi nè! 🎉";
  }

  // --- ĐỒNG HỒ ĐẾM NGƯỢC ---
  function startCountdown() {
    // Đặt ngày 20/10 năm hiện tại hoặc năm tới
    const targetDate = new Date("October 20, 2024 00:00:00").getTime();

    const updateCountdown = setInterval(function () {
      const now = new Date().getTime();
      const distance = targetDate - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      if (distance < 0) {
        clearInterval(updateCountdown);
        countdownElement.innerHTML = "🎉 CHÚC MỪNG 20-10 MẸ YÊU! 🎉";
        countdownElement.style.color = "var(--primary-color)";
        countdownElement.style.textShadow = "0 0 10px rgba(255,102,178,0.7)";
      } else {
        countdownElement.innerHTML = `Còn: ${days} ngày ${hours} giờ ${minutes} phút ${seconds} giây`;
      }
    }, 1000);
  }

  // Gắn sự kiện cho nút và khởi động đếm ngược
  surpriseButton.addEventListener("click", showSurpriseMessage);
  startCountdown();
});
