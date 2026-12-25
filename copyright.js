const today = new Date();
document.querySelectorAll("[data-copyright-year]").forEach((element) => {
    const year = document.documentElement.lang === "fa"
        ? new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric" }).format(today)
        : today.getFullYear();
    element.textContent = year + ".";
});
