const container = document.getElementById("container");
    const register = document.getElementById("register");
    const login = document.getElementById("login");

    register.addEventListener("click", (e) => {
      e.preventDefault();
      container.classList.add("active");
    });

    login.addEventListener("click", (e) => {
      e.preventDefault();
      container.classList.remove("active");
    });
    