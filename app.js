const steps = ["eligibility", "education", "housing", "benefits"];
const stepButtons = document.querySelectorAll(".stepper__btn");
const panels = document.querySelectorAll(".panel");
const pagerButtons = document.querySelectorAll(".pager__btn");

const setActiveStep = (targetId) => {
  stepButtons.forEach((button) => {
    const isActive = button.dataset.step === targetId;
    button.classList.toggle("stepper__btn--active", isActive);
  });

  panels.forEach((panel) => {
    const isActive = panel.id === targetId;
    panel.classList.toggle("panel--active", isActive);
  });

  const index = steps.indexOf(targetId);
  pagerButtons.forEach((button) => {
    if (button.dataset.action === "prev") {
      button.disabled = index === 0;
    }
    if (button.dataset.action === "next") {
      button.disabled = index === steps.length - 1;
    }
  });
};

stepButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveStep(button.dataset.step);
  });
});

pagerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const currentStep = document.querySelector(".stepper__btn--active")?.dataset.step;
    const currentIndex = steps.indexOf(currentStep);
    const nextIndex =
      button.dataset.action === "next" ? currentIndex + 1 : currentIndex - 1;

    if (steps[nextIndex]) {
      setActiveStep(steps[nextIndex]);
    }
  });
});

setActiveStep(steps[0]);
