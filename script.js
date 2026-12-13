
document.addEventListener("DOMContentLoaded", () => {
    const skillLevels = document.querySelectorAll(".skill-level");
    const skillsSection = document.getElementById("skills");

    const animateSkills = () => {
        skillLevels.forEach((bar) => {
            const targetLevel = Number(bar.getAttribute("level"));
            if (!Number.isNaN(targetLevel) && targetLevel >= 0 && targetLevel <= 100) {
                bar.style.transition = "width 1s ease-in-out";
                bar.style.width = `${targetLevel}%`;
            }
        });
    };

    if (skillsSection && "IntersectionObserver" in window) {
        skillLevels.forEach((bar) => (bar.style.width = "0%"));

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animateSkills();
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.3 }
        );
        observer.observe(skillsSection);
    } else {
        animateSkills();
    }

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".navbar ul li a");

    window.addEventListener("scroll", () => {
        let currentSection = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 150;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.style.backgroundColor = "";
            link.style.color = "";
            if (link.getAttribute("href") === `#${currentSection}`) {
                link.style.backgroundColor = "#ebdbd3";
                link.style.color = "#074d26";
            }
        });
    });

    const contactForm = document.getElementById("contact-info");
    if (contactForm) {
        const submitBtn = contactForm.querySelector("button");
        const nameInput = contactForm.querySelector('input[type="text"]');
        const emailInput = contactForm.querySelector('input[type="email"]');
        const messageInput = contactForm.querySelector("textarea");

        const statusMessage = document.createElement("p");
        statusMessage.style.marginTop = "12px";
        statusMessage.style.fontWeight = "600";
        statusMessage.style.textAlign = "center";
        contactForm.appendChild(statusMessage);

        submitBtn.addEventListener("click", (event) => {
            event.preventDefault();

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const message = messageInput.value.trim();

            if (!name || !email || !message) {
                statusMessage.textContent = "Please fill out all fields before submitting.";
                return;
            }

            if (!email.includes("@") || !email.includes(".")) {
                statusMessage.textContent = "Please enter a valid email address.";
                return;
            }

            statusMessage.textContent = `Thank you, ${name}! Your message has been sent.`;
            nameInput.value = "";
            emailInput.value = "";
            messageInput.value = "";
        });
    }
});