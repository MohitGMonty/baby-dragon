const analyzeBtn = document.getElementById("analyzeBtn");
const fillSampleBtn = document.getElementById("fillSampleBtn");
const scrollToPrototypeBtn = document.getElementById("scrollToPrototypeBtn");

const chips = document.querySelectorAll(".chip");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const value = chip.getAttribute("data-fill");
    document.getElementById("facts").value = value;
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal-on-scroll").forEach((el) => {
  observer.observe(el);
});


if (scrollToPrototypeBtn) {
  scrollToPrototypeBtn.addEventListener("click", () => {
    document.getElementById("prototype").scrollIntoView({ behavior: "smooth" });
  });
}

if (fillSampleBtn) {
  fillSampleBtn.addEventListener("click", () => {
    document.getElementById("forum").value = "National Commission";
    document.getElementById("orderType").value = "Appellate order";
    document.getElementById("relief").value = "Challenge the order";
    document.getElementById("statute").value = "Consumer Protection Act, 2019";
    document.getElementById("facts").value =
      "National Commission dismissed appeal arising from State Commission order. User wants to know whether Article 227 petition before the High Court is maintainable.";
  });
}

if (analyzeBtn) {
  analyzeBtn.addEventListener("click", async () => {
    const payload = {
      forum: document.getElementById("forum").value,
      orderType: document.getElementById("orderType").value,
      relief: document.getElementById("relief").value,
      statute: document.getElementById("statute").value,
      facts: document.getElementById("facts").value
    };
    
    analyzeBtn.classList.add("is-loading");

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      analyzeBtn.classList.remove("is-loading");

      if (!result.success) {
        alert(result.error || "Something went wrong.");
        return;
      }

      document.getElementById("issueText").textContent = result.issue || "Issue not identified.";
      document.getElementById("plainText").textContent = result.plain || "No explanation returned.";
      document.getElementById("nextStepText").textContent = result.next_step || "No next step returned.";

      const lawsList = document.getElementById("lawsList");
      lawsList.innerHTML = "";

      (result.laws || []).forEach((law) => {
        const li = document.createElement("li");
        li.textContent = law;
        lawsList.appendChild(li);
      });

         document.querySelectorAll(".result-block").forEach((block, index) => {
           block.classList.remove("show");
           block.classList.add("result-animate");

           setTimeout(() => {
            block.classList.add("show");
          }, index * 120);
        });

    } catch (error) {
      analyzeBtn.classList.remove("is-loading");  
      console.error(error);
      document.getElementById("issueText").textContent = "Something went wrong while connecting to the backend.";
      document.getElementById("plainText").textContent = "Please check whether Flask is running correctly.";
      document.getElementById("nextStepText").textContent = "Restart the app and try again.";
      document.getElementById("lawsList").innerHTML = "<li>Connection error.</li>";
    }
  });
}
