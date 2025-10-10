document.addEventListener("DOMContentLoaded", () => {
      const signupForm = document.getElementById("signupForm");
      const signinForm = document.getElementById("signinForm");
      const formTitle = document.getElementById("formTitle");
      const formSubtitle = document.getElementById("formSubtitle");

      signupForm.addEventListener("submit", (e) => {
        e.preventDefault(); 
        alert("Account created successfully! Please sign in.");

        signupForm.style.display = "none";
        signinForm.style.display = "block";

        formTitle.textContent = "Sign In";
        formSubtitle.textContent = "Welcome back! Please sign in to continue.";
      });

      signinForm.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Signed in successfully!");
      });
    });