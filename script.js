// ==================== POPUP CART ================
if (
  document.querySelectorAll(".open_cart_popup").length &&
  document.getElementById("popup-cart-container")
) {
  const open_cart_btns = document.querySelectorAll(".open_cart_popup");
  const popup_cart_container = document.getElementById("popup-cart-container");
  open_cart_btns.forEach(function(btn){
    btn.onclick = function () {
      if (true) {
        popup_cart_container.style.display = "flex";
      }
    };
  });
}

// ==================== LOGIN & SIGNUP SECTION =================
if (
  document.getElementById("login-container") &&
  document.getElementById("signup-container")
) {
  const login_container = document.getElementById("login-container");
  const signup_container = document.getElementById("signup-container");
  const open_signup_buttons =
    document.querySelectorAll(".open_signup_container");
  const open_login_buttons =
    document.querySelectorAll(".open_login_container");
  open_signup_buttons.forEach(function(btn){
    btn.onclick = function () {
      if (true) {
        login_container.style.display = "none";
        signup_container.style.display = "block";
      }
    };
  });
  open_login_buttons.forEach(function(btn){
    btn.onclick = function () {
      if (true) {
        signup_container.style.display = "none";
        login_container.style.display = "block";
      }
    };
  });
}