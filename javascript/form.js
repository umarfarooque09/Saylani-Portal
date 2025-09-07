 function showForm(formId, btn) {
      // Hide both forms
      document.getElementById("form1").style.display = "none";
      document.getElementById("form2").style.display = "none";

      // Show selected form
      document.getElementById(formId).style.display = "block";

      // Reset button states
      document.querySelectorAll("button").forEach(button => {
        button.classList.remove("active");
      });

      // Set disable button
      btn.classList.add("active");

      document.querySelectorAll("button").forEach(button => {
        button.classList.add("disable");
      });

      // Set disable button
      btn.classList.remove("disable");
    }

     function togglePassword() {
      const pwd = document.getElementById("Onepassword");
      if (pwd.type === "password") {
        pwd.type = "text";
      } else {
        pwd.type = "password";
      }
    }

    // Set disable button
      btn.classList.remove("disable");
    

     function togglePassword() {
      const pwd = document.getElementById("create-password");
      if (pwd.type === "password") {
        pwd.type = "text";
      } else {
        pwd.type = "password";
      }
    }